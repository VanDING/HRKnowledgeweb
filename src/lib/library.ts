import { getCollection, type CollectionEntry } from "astro:content";
import { CARD_TYPE_MAP, VIEW_TYPE_MAP, domainSlugs, DOMAIN_BY_SLUG, domainIntro } from "./domains";
import { safePlainStrings, safeStrings, isCardEntry } from "./content";
import { guideDomainSlug, hasHan, titlePair } from "./labels";
import { english, localChinese } from "./translations";
import summaries from "../data/summary-zh.json";
import translatedFindings from "../data/findings-zh.json";
import guideSummaries from "../data/guides-en.json";
const summaryZh: Record<string, string> = summaries;
const summaryEn: Record<string, string> = guideSummaries;
const findingZh: Record<string, string> = translatedFindings;

type Entry = CollectionEntry<"wiki"> | CollectionEntry<"views">;
const cn = new Intl.Collator("zh-CN", { numeric: true });

export function cleanText(value: string) {
  return value
    .replace(/<!--[\s\S]*?-->|```[\s\S]*?```/g, " ")
    .replace(
      /\[\[([^\]|]+?)(?:\\?\|([^\]]+))?\]\]/g,
      (_, id, label) => label || id.split("/").pop().replace(/\.md$/, "").replace(/-/g, " "),
    )
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/<[^>]*>/g, " ")
    .replace(/[*#`|>]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function summarize(entry: Entry) {
  const data = entry.data as Record<string, any>;
  const entryId = entry.id.replace(/\.md$/, "");
  const view = entry.collection === "views";
  const type: string = view ? data.view_type : data.type;
  const info = view ? VIEW_TYPE_MAP[type] : CARD_TYPE_MAP[type];
  const dir = view ? "explore" : CARD_TYPE_MAP[type].dir;
  const slug = view ? entryId : entryId.split("/").pop()!;
  const url = `/${dir}/${slug}/`;
  const names = titlePair(data, entryId);
  const id = view ? "view/" + slug : dir + "/" + slug;
  const originals = safeStrings(data.key_findings);
  // This source has an unquoted "#1" after a YAML list marker. Its body repeats the omitted finding.
  if (
    id === "evidence/pagegroup-2026-talent-trends" &&
    Array.isArray(data.key_findings) &&
    data.key_findings.includes(null)
  ) {
    const line = entry.body?.match(/#1挑战从[^。\n]+/u)?.[0];
    if (line) originals.push(line);
  }
  const findings = originals.map((f) => findingZh[f] || f);
  const findingsEn = originals.map(english);
  const sources = [
    ...new Set(
      [data.sources, data.source, data.book_source, data.source_pdf, data.source_kb]
        .flatMap(safePlainStrings)
        .map((s) => s.replace(/^raw\/.*\//, "").replace(/\.(md|pdf)$/i, "")),
    ),
  ];
  const text = (entry.body || "")
    .replace(/^\s*# [^\n]+/, "")
    .replace(/<!--[\s\S]*?-->/g, "")
    .trim();
  const pending = !text || /^## 骨架占位/.test(text);
  const description: string = data.description || originals[0] || data.topic_narrative || "";
  const excerpt = text
    .split("\n")
    .map((l) => l.trim())
    .find((l) => hasHan(l) && !/^(?:[-*#|>`]|!\[|.*\[\[)/.test(l) && l.length > 18);
  const summary =
    data.description_zh ||
    (hasHan(description)
      ? description
      : summaryZh[id] ||
        findings[0] ||
        (excerpt && !pending ? cleanText(excerpt).split(/(?<=。)/u)[0] : description));
  const guideSlug = guideDomainSlug(data, entryId);
  const domains = domainSlugs(view ? (guideSlug && DOMAIN_BY_SLUG.has(guideSlug) ? guideSlug : data.domain_slug) : data.domains);
  if (!domains.length && view) {
    if (
      data.view_type === "path" &&
      (slug === "domains/talent" || slug === "paths/talent-management-path")
    )
      domains.push("talent");
    const linked = Object.keys(data.views_related || {})
      .filter((path) => path.startsWith("views/domains/"))
      .map((path) => path.split("/").pop()!.replace(/\.md$/, ""));
    for (const label of domainSlugs(linked)) if (!domains.includes(label)) domains.push(label);
  }
  if (!domains.length && !view) {
    // Explicit editorial placement of previously untagged cards.
    if (dir === "cases" && slug.startsWith("northouse-")) domains.push("leadership");
    if (dir === "concepts") {
      if (
        [
          "information-processing-middle-childhood",
          "reactance",
          "spotlight-effect",
          "negativity-dominance",
          "ikea-effect",
        ].includes(slug)
      )
        domains.push("psychology-foundation");
      else if (
        [
          "regression-to-mean",
          "multiple-comparisons",
          "short-series-reliability",
          "bogus-quantification",
        ].includes(slug)
      )
        domains.push("hr-analytics");
      else if (
        /^(availability-heuristic|average-man-fallacy|bandwagon-effect|barbell-strategy|base-rate-fallacy|clustering-illusion|curse-of-knowledge|danger-of-normality|i-dont-know|iatrogenics|little-bets|mediocristan-extremistan|outside-view|planning-fallacy|prosecutors-fallacy|prospect-theory|risk-vs-uncertainty|skill-outcome-detachment|skin-in-the-game|status-quo-bias|turkey-problem)$/.test(
          slug,
        )
      )
        domains.push("decision-making");
    }
  }
  const guideDomain = view && type === "domain" && DOMAIN_BY_SLUG.get(domains[0]);
  return {
    id,
    dir,
    slug,
    url,
    type,
    typeLabel: info.label,
    title: names.zh,
    en: names.en,
    original: data.title as string,
    description: localChinese((summary as string) || ""),
    descriptionEn: (data.description_en ||
      (guideDomain && domainIntro(guideDomain)) ||
      summaryEn[id] ||
      (!hasHan(description) && description) || english(summary || "")) as string,
    sources,
    domains,
    aliases: safeStrings(data.aliases),
    tags: safeStrings(data.tags),
    status: (data.status as string) || "",
    pending,
    findings: findings.map(localChinese),
    findingsEn,
    methodology: (data.methodology as string) || "",
    year: data.year || "",
    credibility: (data.credibility_level as string) || "",
    entry,
  };
}
export type Item = ReturnType<typeof summarize>;

async function collect() {
  const [wiki, views] = await Promise.all([getCollection("wiki"), getCollection("views")]);
  const cards = wiki.filter(isCardEntry).map(summarize);
  const guides = views.filter((v) => v.data.view_type).map(summarize);
  const all = [...cards, ...guides];
  const byUrl = new Map(all.map((item) => [item.url, item]));
  const byId = new Map(all.map((item) => [item.id, item]));
  // Use the primary domain of explicitly linked concepts when the source has no label.
  for (const item of all) {
    if (item.domains.length) continue;
    const data = item.entry.data;
    const links = [data.supported_concepts, data.related_concepts, data.wiki_related].flatMap(safeStrings);
    if (!links.length) links.push(...safeStrings(data.related_frameworks).map((v) => v.includes("/") ? v : "frameworks/" + v));
    const labels = new Set<string>();
    for (const s of links) {
      const path = s
        .replace(/^\[\[/, "")
        .split(/[|\]#]/)[0]
        .replace(/\.md$/, "")
        .replace(/^wiki\//, "");
      const other = byId.get(path.includes("/") ? path : "concepts/" + path);
      const first = other?.domains[0];
      if (first && DOMAIN_BY_SLUG.has(first)) labels.add(first);
    }
    item.domains.push(...labels);
  }
  cards.sort((a, b) => cn.compare(a.title, b.title));
  return { cards, guides, all: [...cards, ...guides], byUrl, byId };
}
let cache: ReturnType<typeof collect> | undefined;
export function library() {
  // Astro dev reloads Markdown independently of page modules.
  if (import.meta.env.DEV) return collect();
  return (cache ??= collect());
}
export function searchUrl(domain = "", type = "", q = "") {
  const params = new URLSearchParams();
  if (domain) params.set("domain", domain);
  if (type) params.set("type", type);
  if (q) params.set("q", q);
  return "/search/" + (params.size ? "?" + params : "");
}
