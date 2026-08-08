/**
 * Content Processing Library
 *
 * Handles: YAML frontmatter parsing, Obsidian wikilink → HTML conversion,
 * card type classification, and slug resolution.
 */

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

export interface ResolvedWikilink {
  raw: string;
  path: string;
  label: string;
  type: CardType | "view" | "external";
  slug: string;
  url: string;
}

// ── Constants ──



// ── Wikilink Parsing ──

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
export function transformWikilinks(markdown: string): string {
  return markdown.replace(
    /\[\[([^\]]+?)(?:\\\|([^\]]+?))?\]\]/g,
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
      const displayLabel = finalLabel || parts[parts.length - 1];

      if (parts[0] === "wiki" && parts.length >= 3) {
        const cardType = parts[1];
        const slug = parts.slice(2).join("/");
        // Strip .md from slug if present
        const cleanSlug = slug.replace(/\.md$/, "");
        url = `/${cardType}/${cleanSlug}/${anchor ? `#${anchor}` : ""}`;
      } else if (parts[0] === "views") {
        url = `/explore/${parts.slice(1).join("/").replace(/\.md$/, "")}${anchor ? `#${anchor}` : ""}`;
      }

      return `<a href="${url}" class="wikilink">${displayLabel}</a>`;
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
