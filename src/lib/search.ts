import MiniSearch from "minisearch";
import { CARD_TYPE_MAP, DOMAIN_BY_SLUG, VIEW_TYPE_MAP } from "./domains.ts";
import type { Item } from "./library";
export type Document = Omit<Item, "entry" | "original"> & { headings: string };
export const PAGE_SIZE = 30;
const fold = (s: string) => s.normalize("NFKC").toLocaleLowerCase().replace(/\s+/g, " ").trim();
export function makeSearch(items: Document[]) {
  const docs = items.map((item) => {
    const info = CARD_TYPE_MAP[item.type] || VIEW_TYPE_MAP[item.type];
    const domains = item.domains
      .map((d) => DOMAIN_BY_SLUG.get(d))
      .flatMap((d) => [d?.zh, d?.en, d?.slug]);
    const title = fold(item.title),
      en = fold(item.en);
    const aliases = item.aliases.map(fold);
    const extra = [
      item.description,
      item.descriptionEn,
      ...item.findings,
      ...item.findingsEn,
      item.methodology,
      item.headings,
      ...item.sources,
      ...item.tags,
      info.label,
      info.labelZh,
      ...domains,
    ].filter((v): v is string => Boolean(v));
    const searchable = fold([title, en, ...aliases, ...extra].join("\n"));
    return { item, title, en, aliases, extra, searchable };
  });
  // Build the local fuzzy index only for Latin queries. Chinese substrings use the literal path.
  let latin: MiniSearch | undefined;
  return (query: string, domain: string, type: string, bodies: Record<string, string> = {}) => {
    const q = fold(query);
    const words = q.split(" ").filter(Boolean);
    const fuzzy = new Map<string, number>();
    if (/^[a-z][a-z -]{2,}$/.test(q)) {
      if (!latin) {
        latin = new MiniSearch({
          fields: ["title", "en", "aliases"],
          tokenize: (text) => text.toLowerCase().match(/[a-z]+/g) || [],
        });
        latin.addAll(
          docs.map((d) => ({ id: d.item.id, title: d.title, en: d.en, aliases: d.aliases.join(" ") })),
        );
      }
      for (const result of latin.search(q, { prefix: true, fuzzy: 0.16, combineWith: "AND" }))
        fuzzy.set(result.id, result.score);
    }
    const hits: { item: Document; score: number; excerpt: string }[] = [];
    for (const { item, title, en, aliases, extra, searchable } of docs) {
      if (domain && !item.domains.includes(domain)) continue;
      if (type && (type === "wiki" ? item.dir === "explore" : item.type !== type)) continue;
      let score = 0,
        excerpt = "";
      if (q) {
        if (title === q || en === q) score = 1000;
        else if (aliases.includes(q)) score = 950;
        else if (title.startsWith(q) || en.startsWith(q)) score = 900;
        else if (title.includes(q) || en.includes(q)) score = 850;
        else if (aliases.some((a) => a.includes(q))) score = 800;
        else if (searchable.includes(q)) score = 500;
        else if (words.every((word) => searchable.includes(word))) score = 400;
        else if (fuzzy.has(item.id)) score = Math.min(300, fuzzy.get(item.id)!);
        else if (bodies[item.id]) {
          const text = fold(bodies[item.id]);
          if (!words.every((word) => text.includes(word))) continue;
          score = 100;
        } else continue;
        if (score < 850 || score === 950) {
          const field =
            score === 100
              ? bodies[item.id]
              : [...item.aliases, ...extra].find((v) => fold(v).includes(q));
          if (field) {
            // Don't let an excerpt cross from an original paragraph into its translation.
            const passage = score===100 ? field.split("\n").find(s=>fold(s).includes(q)) || "" : field;
            if (!passage) {
              hits.push({item,score,excerpt});
              continue;
            }
            const offset = Math.max(0, fold(passage).indexOf(q) - 30);
            excerpt =
              (offset ? "…" : "") +
              passage.slice(offset, offset + 155) +
              (offset + 155 < passage.length ? "…" : "");
          }
        }
      }
      hits.push({ item, score, excerpt });
    }
    return hits.sort((a, b) => b.score - a.score);
  };
}
