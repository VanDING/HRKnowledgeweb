// Static audit of both renderings, independent of the active browser preference.
// Run after building. Optional --report=<file> records untranslated source fragments.
import assert from "node:assert/strict";
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { parseFragment } from "parse5";

const read = path => readFileSync(new URL("../dist/" + path, import.meta.url), "utf8");
const items = JSON.parse(read("search/index.json"));
const blogs = readdirSync(new URL("../dist/blog/", import.meta.url), {withFileTypes:true})
  .filter(d => d.isDirectory()).map(d => "blog/" + d.name + "/");
const han = /\p{Script=Han}/u;
const urls = items.filter(i=>!i.pending).map(i=>i.url.slice(1)).concat(blogs);
const ignored = new Set(["pre","code","kbd","samp","math","svg","script","style","textarea"]);
const attribute = (n,key) => n.attrs?.find(a=>a.name===key)?.value;
const text = n => n.nodeName==="#text" ? n.value : (n.childNodes||[]).map(text).join("");
const clean = s => s.replace(/\s+/g," ").trim();
let bilingual=0, sections=0, segments=0;
const gaps=[];
for (const item of items) {
  assert.ok(item.en && !han.test(item.en),"Check English title: "+item.id);
  if (!item.pending) assert.ok(item.descriptionEn && !han.test(item.descriptionEn),"Check English summary: "+item.id);
  assert.equal(item.findings.length,item.findingsEn.length,"Missing finding: "+item.id);
  for(const finding of item.findingsEn) assert.ok(finding && !han.test(finding),"Check finding: "+item.id);
}
for (const url of urls) {
  const html = read(url+"index.html");
  const marker = 'id="reader-body"';
  assert.ok(html.includes('id="reader-original"') && html.includes(marker), "No comparison on "+url);
  const body = html.split(marker)[1].split("</article>")[0]
    .split('<section class="source-list"')[0].split('<div class="starter-links')[0]
    .replace(/^[^>]*>/,"");
  const root = parseFragment(body);
  let bibliography=false, localized=0;
  function visit(node, tag) {
    if (node.tagName==="h2") {
      sections++;
      bibliography=/^(参考文献|参考书目|参考资料|主要参考文献|参考来源|References|Bibliography)$/i.test(clean(text(node)));
    }
    if (bibliography || ignored.has(node.tagName) || attribute(node,"translate")==="no") return;
    const translation=attribute(node,"data-reading-en") ?? attribute(node,"data-en");
    if (translation!=null || node.nodeName==="#text") {
      const zh=clean(text(node));
      const en=clean(translation ?? zh);
      if (!zh) return;
      if (translation!=null) {
        localized++;
        segments++;
        assert.ok(en.length && !/�|<unk>|▁/.test(translation + zh), "Bad translation on "+url+" "+en.slice(0,55));
      }
      if (han.test(en)) gaps.push({url,lang:"en",tag,source:zh});
      // A full English sentence can also be embedded in an otherwise Chinese paragraph.
      if (han.test(zh) && /(?:\b[A-Za-z]{2,}[ ,]){8,}/.test(zh))
        gaps.push({url,lang:"zh",tag,source:zh});
      // Foreign names, acronyms and reference lines are intentionally kept.
      if (!han.test(zh) && (zh.match(/[A-Za-z]{2,}/g)||[]).length>=7 &&
          !/^(?:[–—:：]|https?:|doi:)|\b(?:Ch\.?\s*\d+|pp?\.\s*\d+|ISBN\b)/i.test(zh))
        gaps.push({url,lang:"zh",tag,source:zh});
      return;
    }
    node.childNodes?.forEach(child=>visit(child,node.tagName));
  }
  root.childNodes.forEach(node=>visit(node,"body"));
  if (localized) bilingual++;
}
const report=process.argv.slice(2).find(s=>s.startsWith("--report="));
if(report)writeFileSync(report.slice(9),JSON.stringify(gaps,null,2)+"\n");
console.log("Reading audit:", {items:items.length, blogs:blogs.length, articles:urls.length, bilingual, sections, segments, gaps:gaps.length});
if (gaps.length) {
  console.log(gaps.slice(0,4).map(g=>[g.url,g.lang,g.source.slice(0,90)]));
  process.exitCode=1;
}
