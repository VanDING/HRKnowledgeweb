import { Marked } from "marked";
import {
  escapeMarkup,
  missingCitation,
  protectWikilinkPipes,
  transformWikilinks,
  type ContentLinkResolver,
} from "./content";

const renderer = new Marked({ gfm: true });
renderer.use({
  renderer: {
    code({ text, lang }) {
      if (lang === "mermaid") return `<pre class="mermaid">${escapeMarkup(text)}</pre>`;
      return false;
    },
  },
});

export function article(body: string, resolve: ContentLinkResolver, from?: string) {
  const citations: string[] = [];
  // Several imports put quoted evidence links before the definition instead of in frontmatter.
  const markdown = body.replace(
    /^[ \t]*(?:-[ \t]*"\[\[wiki\/evidence\/[^\]\n]+\]\]"[ \t]*)+\r?$/gm,
    (line) => {
      for (const match of line.matchAll(/\[\[(wiki\/evidence\/[^\]]+)\]\]/g)) citations.push(match[1]);
      return "";
    },
  );
  const reviewed = markdown.replace(
    /(\[\[(wiki\/[^\]|\n]+)(?:\\?\|[^\]\n]+)?\]\][ \t]*(?:—[ \t]*[^（\n]{1,24})?)（待建卡）/g,
    (line, ref, path) => resolve(path) ? ref : line,
  );
  const parsed = renderer.parse(protectWikilinkPipes(reviewed), { async: false }) as string;
  const toc: { id: string; name: string }[] = [];
  const html = transformWikilinks(parsed, resolve, from)
    .replace(/^\s*<h1>.*?<\/h1>\s*/i, "")
    .replaceAll("<h1>", "<h2>")
    .replaceAll("</h1>", "</h2>")
    .replace(/<h2>([\s\S]*?)<\/h2>/g, (_, text: string) => {
      const name = text
        .replace(/<[^>]*>/g, "")
        .replace(/&amp;/g, "&")
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'");
      const id = "section-" + (toc.length + 1);
      toc.push({ id, name });
      return `<h2 id="${id}">${text}</h2>`;
    })
    .replace(/<table>/g, '<div class="table-scroll" tabindex="0"><table>')
    .replace(/<\/table>/g, "</table></div>");
  return { html, toc, citations };
}

export function relatedTarget(raw: string, dir: string, resolve: ContentLinkResolver) {
  const clean = raw
    .trim()
    .replace(/^['"]+|['"]+$/g, "")
    .replace(/^\[\[|\]\]$/g, "")
    .replace(/\\\|/g, "|");
  const [path, label] = clean.split("|");
  const lookup = path.includes("/") ? path : "wiki/" + dir + "/" + path;
  const match = resolve(lookup);
  const slug = path.replace(/\.md$/, "").split("/").pop()!;
  const fallback = path.startsWith("views/")
    ? "/explore/" + path.slice(6).replace(/\.md$/, "")
    : "/" + dir + "/" + slug + "/";
  const gap = !match ? missingCitation(fallback) : undefined;
  return {
    name: match?.title || label || gap?.zh || slug.replace(/-/g, " "),
    en: gap?.en,
    related: gap?.related,
    url: match?.url,
    missing: match ? undefined : fallback,
  };
}
export const dateOnly = (value: unknown) =>
  value instanceof Date ? value.toISOString().slice(0, 10) : String(value || "").slice(0, 10);
