/**
 * Content Processing Library
 *
 * Handles: YAML frontmatter parsing, Obsidian wikilink → HTML conversion,
 * card type classification, and slug resolution.
 */

import { posix } from "node:path";
import citations from "../../scripts/link-check-allowlist.json";
import { guideDomainSlug, titlePair } from "./labels";
import { CARD_TYPES, TYPE_TO_DIR, VIEW_TYPES } from "./domains";

/** Return true for wiki entries that have a public card route. */
export function isCardEntry(entry: any): boolean {
  const type = entry?.data?.type;
  return typeof type === "string" && Boolean(TYPE_TO_DIR[type]);
}

// ── Safe Array Filter ──

/**
 * Filter a YAML array field to only string values.
 * Non-string values (numbers, booleans, null) are silently dropped.
 * If the value is not an array, it's wrapped in one.
 */
export function safeStrings(val: any): string[] {
  if (!val) return [];
  const arr = Array.isArray(val) ? val : [val];
  return arr.filter((item: any) => typeof item === "string");
}

/**
 * Filter a YAML array field to only plain text (non-wikilink) strings.
 * Wikilinks like [[wiki/concepts/xxx.md]] are filtered out — they belong
 * in related card fields, not in sources/metadata.
 */
export function safePlainStrings(val: any): string[] {
  if (!val) return [];
  const arr = Array.isArray(val) ? val : [val];
  return arr.filter(
    (item: any) => typeof item === "string" && !item.includes("[[")
  );
}

// ── Types (kept as string for backward compat) ──

export type CardType = string;
export type ViewType = string;

// Re-export shared constants
export { CARD_TYPES, VIEW_TYPES };

export interface WikiCardMeta {
  slug: string;
  type: CardType;
  title: string;
  aliases?: string[];
  description?: string;
  domains?: string[];
  tags?: string[];
  sources?: string[];
  status?: string;
  created?: string;
  updated?: string;
  has_misconceptions?: boolean;
  has_evidence?: boolean;
  related_concepts?: string[];
  related_frameworks?: string[];
  related_playbooks?: string[];
  related_metrics?: string[];
  related_templates?: string[];
  related_cases?: string[];
  related_evidence?: string[];
}

export interface ViewMeta {
  slug: string;
  view_type: ViewType;
  title: string;
  description?: string;
  tags?: string[];
  views_related?: Record<string, string>;
  wiki_related?: string[];
  status?: string;
  // Domain-specific
  domain_slug?: string;
  // Path-specific
  path_level?: string;
  path_estimated_time?: string;
  path_target_role?: string;
  // Decision-specific
  decision_context?: string;
  decision_target?: string;
  // Action-specific
  action_owner?: string;
  action_duration?: string;
  action_output?: string;
}

type Citation = { zh: string; en: string; related?: string };
export function missingCitation(url: string): Citation | undefined {
  return (citations as Record<string, Citation>)[url];
}

export interface ResolvedWikilink {
  raw: string;
  path: string;
  label: string;
  type: CardType | "view" | "external";
  slug: string;
  url: string;
}

export interface ContentLinkTarget {
  url: string;
  title: string;
}

export type ContentLinkResolver = (path: string, from?: string) => ContentLinkTarget | null;

// Historical source paths kept as a Web compatibility layer. The destination
// is always an existing canonical content file; unresolved ontology gaps stay
// visible to the built-link audit.
const CONTENT_PATH_ALIASES: Record<string, string> = {
  "wiki/metrics/healthcare-cost-per-capita.md": "wiki/metrics/employee-healthcare-cost-per-capita.md",
  "wiki/frameworks/job-demands-resources.md": "wiki/frameworks/job-demands-resources-model.md",
  "wiki/concepts/anchoring.md": "wiki/concepts/anchoring-bias.md",
  "wiki/concepts/representativeness-heuristic.md": "wiki/concepts/representativeness.md",
  "wiki/concepts/retention.md": "wiki/concepts/employee-retention.md",
  "wiki/concepts/team-decision-making.md": "wiki/concepts/group-decision-making.md",
  "wiki/frameworks/team-effectiveness-framework.md": "wiki/frameworks/team-effectiveness.md",
  "wiki/playbooks/meeting-facilitation-guide.md": "wiki/frameworks/facilitation.md",
  "wiki/concepts/status-hierarchy.md": "wiki/frameworks/evolutionary-status-hierarchy.md",
  "wiki/concepts/strategic-workforce-planning.md": "wiki/concepts/workforce-planning.md",
  "wiki/concepts/training-effectiveness.md": "wiki/concepts/training-evaluation.md",
  "wiki/concepts/training-motivation.md": "wiki/concepts/learning-motivation.md",
  "wiki/concepts/team-development.md": "wiki/concepts/team-building-od.md",
  "wiki/concepts/digital-hrm.md": "wiki/concepts/hris-technology.md",
  "wiki/concepts/job-performance.md": "wiki/concepts/performance.md",
  "wiki/frameworks/systems-theory.md": "wiki/frameworks/systems-thinking.md",
  "views/decisions/od-intervention-choice.md": "views/decisions/change-strategy.md",
  "wiki/concepts/learning-development.md": "wiki/concepts/training-development.md",
  "views/domains/learning-development.md": "views/domains/training-development.md",
  "views/domains/psychology.md": "views/domains/psychology-foundation.md",
  "views/domains/global-hr.md": "views/domains/strategic-hrm.md",
  "views/topics/ob-psychology.md": "views/domains/organizational-behavior.md",
  "views/paths/talent-management.md": "views/paths/talent-management-path.md",
  "views/actions/performance-review-process.md": "views/actions/performance-review-meeting-action.md",
  "views/actions/annual-salary-review.md": "views/actions/annual-salary-review-action.md",
  "views/actions/annual-salary-adjustment.md": "views/actions/annual-salary-review-action.md",
  "views/actions/culture-transformation-plan.md": "views/topics/culture-transformation.md",
};

// Preserve inbound bookmarks only when the previous entry has actually moved.
export const MOVED_CARDS: Record<string, string> = {
  "concepts/cmap-职业映射数据库": "concepts/cmap-occupation-mapping-database",
};
export const MOVED_GUIDES: Record<string, string> = {
  "domains/performance-compensation": "topics/compensation-linkage",
  "domains/talent-acquisition": "domains/talent",
};


// ── Wikilink Parsing ──

/**
 * Keep Obsidian alias separators from being interpreted as Markdown table
 * delimiters. Fenced code blocks are left untouched.
 */
export function protectWikilinkPipes(markdown: string): string {
  let fence: string | null = null;
  return markdown
    .split("\n")
    .map((line) => {
      const fenceMatch = line.match(/^\s*(`{3,}|~{3,})/);
      if (fenceMatch) {
        const marker = fenceMatch[1][0];
        fence = fence === marker ? null : fence || marker;
        return line;
      }
      if (fence) return line;
      return line.replace(
        /\[\[([^\]\n|]+?)(?<!\\)\|([^\]\n]+?)\]\]/g,
        "[[$1\\|$2]]"
      );
    })
    .join("\n");
}

/**
 * Parse an Obsidian wikilink like [[wiki/concepts/xxx.md|Label]]
 * Returns structured data with resolved URLs.
 */
export function parseWikilink(raw: string): ResolvedWikilink | null {
  // Normalize escaped pipe (\|) used as alias separator in some Obsidian exports
  const normalized = raw.replace(/\\\|/g, "|");
  const match = normalized.match(/^\[\[(.+?)(?:\|(.+?))?\]\]$/);
  if (!match) return null;

  const [, path, label] = match;
  const cleanPath = path.replace(/\.md$/, "");
  const parts = cleanPath.split("/");

  let type: ResolvedWikilink["type"] = "external";
  let slug = cleanPath;
  let url = "#";

  // wiki/ cards
  if (parts[0] === "wiki" && parts.length >= 3) {
    const cardType = parts[1];
    if (
      [
        "concepts",
        "frameworks",
        "playbooks",
        "metrics",
        "templates",
        "cases",
        "evidence",
        "references",
      ].includes(cardType)
    ) {
      type = cardType.replace(/s$/, "") as CardType; // "concepts" → "concept"
      slug = parts.slice(2).join("/");
      url = `/wiki/${cardType}/${slug}/`;
    }
  }

  // views/ files
  if (parts[0] === "views") {
    type = "view";
    slug = parts.slice(1).join("/");
    url = `/explore/${slug}`;
  }

  // raw/ files (external references)
  if (parts[0] === "raw") {
    type = "external";
    url = `#raw-${slug}`;
  }

  return {
    raw,
    path: cleanPath,
    label: label || parts[parts.length - 1],
    type,
    slug,
    url,
  };
}

/**
 * Convert all Obsidian wikilinks in an HTML/markdown string to HTML <a> tags.
 * Handles formats:
 *   [[wiki/concepts/slug.md|Label]]
 *   [[wiki/concepts/slug.md#section|Label]]
 *   [[views/domains/slug.md|Label]]
 */
export function createContentLinkResolver(
  wikiEntries: any[],
  viewEntries: any[] = []
): ContentLinkResolver {
  const exact = new Map<string, ContentLinkTarget>();
  const wikiBySlug = new Map<string, ContentLinkTarget | null>();
  const viewBySlug = new Map<string, ContentLinkTarget | null>();
  const addSlug = (index: typeof wikiBySlug, slug: string, link: ContentLinkTarget) => {
    // A bare filename shared by a concept and a template has no unique destination.
    index.set(slug, index.has(slug) ? null : link);
  };

  for (const entry of wikiEntries) {
    const entryPath = (((entry as any).slug || (entry as any).id || "") as string).replace(/\.md$/, "");
    const type = entry?.data?.type as string | undefined;
    const dir = type ? TYPE_TO_DIR[type] : undefined;
    if (!entryPath || !dir) continue;
    const slug = entryPath.split("/").pop() || entryPath;
    const target = {
      url: `/${dir}/${slug}/`,
      title: titlePair(entry.data,entryPath).zh,
    };
    exact.set(`wiki/${entryPath}.md`, target);
    addSlug(wikiBySlug, slug, target);
  }

  for (const entry of viewEntries) {
    const entryPath = (((entry as any).slug || (entry as any).id || "") as string).replace(/\.md$/, "");
    if (!entryPath || !entry?.data?.view_type) continue;
    const target = {
      url: `/explore/${entryPath}/`,
      title: titlePair(entry.data,entryPath).zh,
    };
    exact.set(`views/${entryPath}.md`, target);
    const slug = entryPath.split("/").pop() || entryPath;
    addSlug(viewBySlug, slug, target);
  }

  function alias(from: string, to: string) {
    const target = exact.get(to);
    if (target && !exact.has(from)) exact.set(from, target);
  }
  for (const [old, current] of Object.entries(MOVED_CARDS)) {
    alias("wiki/" + old + ".md", "wiki/" + current + ".md");
  }
  for (const [old, current] of Object.entries(MOVED_GUIDES)) {
    const entry = viewEntries.find(v => v.id === current);
    if (current === "domains/talent" && (!entry || guideDomainSlug(entry.data, current) !== "talent-acquisition")) continue;
    alias("views/" + old + ".md", "views/" + current + ".md");
  }
  for (const [from, to] of Object.entries(CONTENT_PATH_ALIASES)) alias(from, to);

  return (path: string, from?: string) => {
    const normalized = path
      .trim()
      .replace(/^['"]+|['"]+$/g, "")
      .replace(/#.*$/, "")
      .replace(/^(?:\.\.\/|\.\/)+/, "")
      .replace(/^\//, "");
    const withExtension = normalized.endsWith(".md") ? normalized : `${normalized}.md`;
    if (from && !/^(?:\/|wiki\/|views\/|raw\/)/.test(path)) {
      const relative = posix.join(posix.dirname(from), path.replace(/#.*$/, "").replace(/\.md$/, "") + ".md");
      const local = exact.get(relative) || exact.get(relative.toLowerCase());
      if (local) return local;
    }
    const direct = exact.get(withExtension) || exact.get(withExtension.toLowerCase());
    if (direct) return direct;
    if (normalized.startsWith("raw/")) return null;
    const slug = normalized.split("/").pop()?.replace(/\.md$/, "") || "";
    if(normalized.startsWith("views/")) return viewBySlug.get(slug) || null;
    return wikiBySlug.get(slug) || (normalized.startsWith("wiki/") ? null : viewBySlug.get(slug)) || null;
  };
}

export function escapeMarkup(text:string){
  return text.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
}

export function transformWikilinks(markdown: string, resolver?: ContentLinkResolver, from?: string): string {
  const transformed = markdown.replace(
    /\[\[([^\]|]+?)(?:(?:\\\||\|)([^\]]+?))?\]\]/g,
    (_, path: string, label: string | undefined) => {
      // Handle escaped pipe (\|) as alias separator
      const normalizedPath = path.replace(/\\\|/g, "|");
      let finalLabel = label;
      const pipeIdx = normalizedPath.lastIndexOf("|");
      if (pipeIdx > -1) {
        finalLabel = normalizedPath.slice(pipeIdx + 1);
        path = normalizedPath.slice(0, pipeIdx);
      }
      // Strip .md and any #anchor suffix
      const cleanPath = path.replace(/\.md(#.*)?$/, "$1").replace(/#.*$/, "");
      const anchor = path.match(/#(.+)$/)?.[1] || "";
      const parts = cleanPath.split("/");
      let url = "#";
      let displayLabel = finalLabel || parts[parts.length - 1];
      const resolved = resolver?.(path.replace(/#.*$/, ""), from);

      if (resolved) {
        url = `${resolved.url}${anchor ? `#${anchor}` : ""}`;
        if (!finalLabel) displayLabel = escapeMarkup(resolved.title);
      }

      if (!resolved && parts[0] === "wiki" && parts.length >= 3) {
        const cardType = parts[1];
        const slug = parts.slice(2).join("/");
        // Strip .md from slug if present
        const cleanSlug = slug.replace(/\.md$/, "");
        url = `/${cardType}/${cleanSlug}/${anchor ? `#${anchor}` : ""}`;
      } else if (!resolved && parts[0] === "views") {
        url = `/explore/${parts.slice(1).join("/").replace(/\.md$/, "")}${anchor ? `#${anchor}` : ""}`;
      }

      if (url === "#") return `<span class="source-ref">${displayLabel}</span>`;
      if (resolver && !resolved) {
        const name = !finalLabel && missingCitation(url);
        const attrs = name ? ` data-zh="${escapeMarkup(name.zh)}" data-en="${escapeMarkup(name.en)}"` : "";
        return `<span class="source-ref" data-unavailable="${escapeMarkup(url)}"${attrs}>${name ? escapeMarkup(name.zh) : displayLabel}</span>`;
      }
      return `<a href="${escapeMarkup(url)}" class="wikilink">${displayLabel}</a>`;
    }
  );

  return transformed.replace(
    /href=(["'])((?:(?:\.\.\/|\.\/)+)?\/?[^"'#?:]+?\.md)(#[^"']*)?\1/g,
    (match, quote: string, rawPath: string, anchor: string | undefined) => {
      const normalized = rawPath
        .replace(/^(?:\.\.\/|\.\/)+/, "")
        .replace(/^\//, "");
      const resolved = resolver?.(rawPath, from);
      if (resolved) return `href=${quote}${resolved.url}${anchor || ""}${quote}`;

      const cleanPath = normalized.replace(/\.md$/, "");
      const parts = cleanPath.split("/");
      if (parts[0] === "wiki" && parts.length >= 3) {
        return `href=${quote}/${parts[1]}/${parts.slice(2).join("/")}/${anchor || ""}${quote}`;
      }
      if (parts[0] === "views" && parts.length >= 3) {
        return `href=${quote}/explore/${parts.slice(1).join("/")}/${anchor || ""}${quote}`;
      }
      return match;
    }
  );
}

// ── Slug Utilities ──

/**
 * Extract card slug from a file path.
 * e.g. "wiki/concepts/performance-management.md" → "performance-management"
 */
export function slugFromPath(filePath: string): string {
  return filePath.split("/").pop()?.replace(/\.md$/, "") ?? "";
}

/**
 * Get the human-readable card type from the directory name.
 * e.g. "concepts" → "概念"
 */
export function cardTypeLabel(dirName: string): string {
  const map: Record<string, string> = {
    concepts: "概念",
    frameworks: "框架",
    playbooks: "操作手册",
    metrics: "指标",
    templates: "模板",
    cases: "案例",
    evidence: "证据",
    references: "参考实现",
  };
  return map[dirName] || dirName;
}

/**
 * Get the CSS class suffix for a card type.
 */
export function cardTypeClass(dirName: string): string {
  return dirName.replace(/s$/, ""); // "concepts" → "concept"
}

// ── Status Utilities ──

export function statusLabel(status: string): string {
  const map: Record<string, string> = {
    draft: "草稿",
    review: "待审核",
    stable: "稳定",
    extracted: "已提取",
  };
  return map[status] || status;
}

export function statusColor(status: string): string {
  const map: Record<string, string> = {
    draft: "bg-amber-100 text-amber-800",
    review: "bg-blue-100 text-blue-800",
    stable: "bg-emerald-100 text-emerald-800",
    extracted: "bg-purple-100 text-purple-800",
  };
  return map[status] || "bg-gray-100 text-gray-600";
}
