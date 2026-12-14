import { parseFragment, type DefaultTreeAdapterMap } from "parse5";
import { escapeMarkup } from "./content";
import { editedTranslation, localChinese, normalize, translate } from "./translations";
import { hasHan } from "./labels";
import type { Item } from "./library";

type Node = DefaultTreeAdapterMap["node"];
type Page = Pick<Item, "title" | "en">;
type Pair = { zh: string; en: string };
type Copy = Pair & { raw: string };
const keep = new Set(["code","pre","kbd","samp","math","svg","style","script","textarea","template"]);
const sources = /^(?:参考文献|参考资料|参考书目|主要参考文献|参考来源|References|Bibliography)$/i;
const punctuation: Record<string,string> = { "：":":", "。":".", "，":",", "、":",", "；":";", "？":"?", "！":"!", "（":"(", "）":")", "《":"“", "》":"”" };
const skip = /^(?:https?:\/\/|www\.|doi:|—\s|–\s|©|10\.\d{4}\/)/i;

// Prefer the published terminology over machine translations, including in cross-references.
const glossary = new WeakMap<Map<string, Page>, Map<string,Pair>>();
function termsFor(pages: Map<string, Page>) {
  let terms = glossary.get(pages);
  if (terms) return terms;
  terms = new Map();
  for (const {title: zh, en} of pages.values()) {
    if (!zh || !en) continue;
    if (!terms.has(zh)) terms.set(zh, {zh,en});
    if (!terms.has(en.toLowerCase())) terms.set(en.toLowerCase(), {zh,en});
  }
  glossary.set(pages,terms);
  return terms;
}

const paired = /([\p{Script=Han}]+)\s*[（(]([A-Za-z][A-Za-z ,&'’./-]{2,70})[)）]/gu;
// Strip redundant parenthetical glosses only when the translations actually match.
// Acronyms, author names, year references and information not in the glossary survive.
function chineseReading(text:string, terms:Map<string,Pair>) {
  const reverse = /^([A-Za-z][A-Za-z '-]{2,64})\s*[（(]([\p{Script=Han}]{1,18})[)）]$/u.exec(text);
  if (reverse && (terms.get(reverse[1].toLowerCase())?.zh === reverse[2] ||
      translate(reverse[1], "zh") === reverse[2])) return reverse[2];
  return localChinese(text).replace(paired, (match, left: string, gloss: string) => {
    const label = terms.get(gloss.toLowerCase())?.zh || translate(gloss,"zh");
    return label && left.endsWith(label) ? left : match;
  });
}

function reading(raw:string, terms:Map<string,Pair>, link?:Page): Pair {
  if (raw && !/[\p{L}\p{N}]/u.test(raw)) {
    return {zh:raw,en:raw.replace(/[：。，、；？！（）《》]/gu, c=>punctuation[c])};
  }
  if (!raw || (!hasHan(raw) && skip.test(raw))) return {zh:raw, en:raw};
  if (link && (raw===link.title || raw.toLowerCase()===link.en?.toLowerCase()))
    return {zh:link.title, en:link.en || raw};
  const edited = editedTranslation(raw);
  if (edited) return hasHan(raw) ? {zh:chineseReading(raw,terms), en:edited} : {zh:edited, en:raw};
  const known = terms.get(raw.toLowerCase());
  if (known) return known;
  if (hasHan(raw)) return {zh:chineseReading(raw, terms), en:translate(raw,"en") || raw};
  if (!/[a-z]{2}/.test(raw) || /^(?:[–—:：-]+\s*)?[A-Za-z][^?!。.]{1,100}(?:\(\d{4}\)|\bCh\.?\s?\d+|\bp\.\s?\d+|et al\.)[.,]?$/.test(raw) && raw.length<95) return {zh:raw,en:raw};
  return {zh:translate(raw,"zh") || raw, en:raw};
}

const labelTags = new Set(["h2", "h3", "h4", "h5", "h6", "strong", "th"]);
const labelPrefixes: Record<string, string> = {
  step:"步", stage:"阶段", phase:"阶段", level:"层", chapter:"章", part:"部分", section:"节",
};
// Short bilingual labels often supply a better English term than a general translation.
// Keep citations, initials, acronyms and qualifiers that are not alternate labels.
function localizedLabel(raw: string, pair: Pair): Pair {
  if (!hasHan(raw)) return pair;
  let zh = pair.zh
    .replace(/^(Step|Stage|Phase|Level|Chapter|Part|Section)\s*(\d+)\b\s*([:：])?\s*/i,
      (_, key: string, n: string, colon: string) => "第 " + n + " " + labelPrefixes[key.toLowerCase()] + (colon ? "：" : ""))
    .replace(/（Figure\s+([\d.-]+)）/gi, "（图 $1）")
    .replace(/（Week\s+([\d.+-]+)）/gi, "（第 $1 周）");
  let en = pair.en;
  const label = /^((?:\d+[.)、]\s*|[A-Z]\d+\s*[:：]\s*|(?:Step|Stage|Phase|Level|Part)\s*\d+\s*[:：]\s*)?)([\p{Script=Han}]{1,25})\s*[（(]([A-Za-z][A-Za-z &/'’.-]{1,76})[)）]$/iu.exec(raw);
  if (label && /[a-z]{2}/.test(label[3]) &&
      !/^(?:Spector|Berk|Edwards|Maslow|Herzberg|Weick|Wikipedia|Dessler|Armstrong|Robbins)$|\bet al\b|\b[A-Z][a-z]+ & [A-Z][a-z]+$/i.test(label[3]) &&
      !/(?:视角|作者|来源|代表人物|出处|贡献|提出者)$/.test(label[2])) {
    zh = zh.replace(/\s*[（(][A-Za-z][A-Za-z &/'’.-]{1,76}[)）]$/u, "");
    en = label[1].replace(/：\s*/g, ": ").replace(/、\s*/g, ". ") + label[3];
  }
  return {zh, en};
}

function plain(n:Node):string {
  if (n.nodeName === "#text" && "value" in n) return n.value;
  return "childNodes" in n ? n.childNodes.map(plain).join("") : "";
}

// Apply changes only to text ranges. Do not reserialize links, split Markdown again,
// alter markup inside literal examples, or give translations control over HTML.
export function localizeArticle(html:string, pages: Map<string,Page>) {
  const root = parseFragment(html, {sourceCodeLocationInfo:true});
  const terms = termsFor(pages);
  const edits: {start:number; end:number; value:string}[] = [];
  const headings = new Map<string,Copy>();
  let references=false;
  let previousEnd=0, previousEnglish="";
  const translatedText:string[]=[];
  function visit(n:Node, link?:Page, label = false):Pair {
    if ("tagName" in n) {
      if (n.tagName==="h2") references=sources.test(normalize(plain(n)));
      const attr = (name:string)=>n.attrs.find(a=>a.name===name)?.value;
      if ((references && n.tagName!=="h2") || keep.has(n.tagName) || attr("translate")==="no") {
        const raw=plain(n);
        return {zh:raw,en:raw};
      }
      if (n.tagName==="a") link=pages.get((attr("href")||"").split(/[?#]/)[0]);
      // Missing citations already have safe, localized text from the link resolver.
      if (attr("data-zh") && attr("data-en")) return {zh:attr("data-zh")!,en:attr("data-en")!};
      const children = n.childNodes.map(child=>visit(child,link,labelTags.has(n.tagName)));
      const zh=children.map(c=>c.zh).join(""), en=children.map(c=>c.en).join("");
      if (n.tagName==="h2" && attr("id")) {
        headings.set(attr("id")!,{zh:normalize(zh), en:normalize(en), raw:normalize(plain(n))});
      }
      return {zh,en};
    }
    if (n.nodeName!=="#text" || !("value" in n) || !n.sourceCodeLocation) return {zh:"",en:""};
    const raw=normalize(n.value);
    if (!raw) return {zh:n.value, en:n.value};
    const base=reading(raw,terms,link);
    const pair=label && !link ? localizedLabel(raw,base) : base;
    const lead=n.value.match(/^\s*/)?.[0] || "", tail=n.value.match(/\s*$/)?.[0] || "";
    const {startOffset:start,endOffset:end}=n.sourceCodeLocation;
    // English needs spaces across emphasis and links, even when the source is unspaced Chinese.
    const join = html.slice(previousEnd,start);
    const needsSpace = !lead && /[\p{L}\d.,!?:;%)”]$/u.test(previousEnglish)
      && /^[\p{L}\d(“]/u.test(pair.en)
      && /^(?:<\/?(?:a|b|i|strong|em|s|del|span|mark|u)\b[^>]*>)+$/i.test(join);
    const en = (needsSpace ? " " : "") + pair.en;
    previousEnd=end;
    previousEnglish=en+tail;
    if (pair.zh===raw && en===raw) return {zh:n.value,en:n.value};
    if (pair.en!==raw) translatedText.push(pair.en);
    if (pair.zh!==raw) translatedText.push(pair.zh);
    const original = pair.zh===raw ? "" : en===raw ? ' data-origin="en"' :
      ' data-origin="'+escapeMarkup(raw)+'"';
    const value = lead+'<span data-reading-en="'+escapeMarkup(en)+'"'+original+'>'+
      escapeMarkup(pair.zh)+'</span>'+tail;
    edits.push({start,end,value});
    return {zh:lead+pair.zh+tail,en:lead+en+tail};
  }
  root.childNodes.forEach(n=>visit(n));
  let out="",offset=0;
  for (const edit of edits.sort((a,b)=>a.start-b.start)) {
    if (edit.start<offset) throw new Error("Overlapping localized article text");
    out+=html.slice(offset,edit.start)+edit.value;
    offset=edit.end;
  }
  return {html:out+html.slice(offset),headings,translatedText};
}
