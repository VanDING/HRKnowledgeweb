/**
 * Internationalization Dictionary — UI Layer
 *
 * All user-facing UI strings in one place.
 * Content (card body text) is intentionally excluded — it is bilingual by design.
 *
 * Usage:
 *   import { t, T } from "@lib/i18n";
 *   <span data-i18n="nav.domain">{T.en["nav.domain"]}</span>
 *
 * Client-side toggle (in BaseLayout inline script):
 *   Reads `data-lang` from <html>, then swaps textContent of [data-i18n] elements
 *   using the dictionary inlined as window.__i18n.
 */

export type Lang = "zh" | "en";

// ── Dictionary ──

export const DICT: Record<string, { zh: string; en: string }> = {
  // ── Navigation ──
  "nav.domain":    { zh: "领域",     en: "Domain" },
  "nav.learning":  { zh: "学习路径", en: "Learning" },
  "nav.topics":    { zh: "专题",     en: "Topics" },
  "nav.types":     { zh: "类型",     en: "Types" },
  "nav.graph":     { zh: "图谱",     en: "Graph" },
  "nav.search":    { zh: "搜索",     en: "Search" },
  "nav.lang":      { zh: "EN",       en: "中" },   // toggle label (switches to opposite)

  // ── Breadcrumbs ──
  "crumb.home":    { zh: "首页",     en: "Home" },
  "crumb.domains": { zh: "领域",     en: "Domains" },
  "crumb.paths":   { zh: "路径",     en: "Paths" },
  "crumb.explore": { zh: "探索",     en: "Explore" },
  "crumb.types":   { zh: "类型",     en: "Types" },

  // ── Stats ──
  "stats.cards":      { zh: "卡片",      en: "Cards" },
  "stats.domains":    { zh: "领域",      en: "Domains" },
  "stats.card-types": { zh: "卡片类型",  en: "Card Types" },
  "stats.works":      { zh: "作品",      en: "Works" },
  "stats.knowledge-cards": { zh: "知识卡片", en: "Knowledge Cards" },
  "stats.cards-across":   { zh: "张卡片，涵盖", en: "cards across" },
  "stats.types":          { zh: "种类型",     en: "types" },

  // ── Home Page ──
  "home.ways-to-enter":   { zh: "入口",         en: "Ways to Enter" },
  "home.browse-knowledge": { zh: "浏览知识库",   en: "Browse the Knowledge" },
  "home.hero-desc": {
    zh: "从管理原典与教材出发，提炼两千余张知识卡片，生长出的专业知识库。",
    en: "A professional knowledge base distilled from classic management texts — 2,000+ knowledge cards across 22 domains.",
  },

  // ── Domain Page ──
  "domain.page-title":  { zh: "知识领域",     en: "Domains of Knowledge" },
  "domain.cards-total": { zh: "张卡片以不同类型分布其中。", en: "cards distributed across card types." },

  // ── Explore Page ──
  "explore.title": { zh: "路径与指南", en: "Paths & Guides" },
  "explore.desc":  {
    zh: "学习路径、决策指南、专题分析与行动手册 — 四种方式进入知识系统。",
    en: "Learning paths, decision guides, topic analyses, and action playbooks — four ways into the knowledge system.",
  },
  "explore.desc-path": {
    zh: "按路径系统学习一个领域——从基础到专精的进阶路线。",
    en: "Follow a structured path to master a domain — from foundation to advanced.",
  },
  "explore.desc-decision": {
    zh: "面对 HR 关键抉择时的框架化分析——该选哪个？凭什么？",
    en: "Framed analysis for critical HR decisions — which option, and why?",
  },
  "explore.desc-topic": {
    zh: "跨领域的全景式主题分析——连接多个领域的深层议题。",
    en: "Cross-domain panoramic analysis — connecting deep issues across fields.",
  },
  "explore.desc-action": {
    zh: "可执行的步骤式操作指南——遇到问题，按此执行。",
    en: "Executable step-by-step guides — run this when you face the situation.",
  },

  // ── Topics Page ──
  "topics.title": { zh: "专题", en: "Topics" },
  "topics.desc":  {
    zh: "跨领域的全景式专题分析。每个专题连接多个领域的深层议题，提供系统性视角。",
    en: "Cross-domain panoramic analysis. Each topic connects deep issues across multiple fields, providing a systemic perspective.",
  },

  // ── Paths Page ──
  "paths.title": { zh: "学习路径", en: "Learning Paths" },
  "paths.desc":  {
    zh: "为不同角色设计的系统性学习路线。每条路径包含多个阶段，从入门到进阶，混合概念、框架、操作手册与案例。",
    en: "Systematic learning routes designed for different roles. Each path progresses from beginner to advanced.",
  },

  // ── Types Page ──
  "types.title":           { zh: "知识类型",     en: "Knowledge Types" },
  "types.wiki-cards":      { zh: "知识卡片",     en: "Wiki Cards" },
  "types.structured-guides": { zh: "结构化指南", en: "Structured Guides" },
  "types.decision-guides": { zh: "决策指南",     en: "Decision Guides" },
  "types.action-playbooks":{ zh: "行动手册",     en: "Action Playbooks" },

  // ── Metadata ──
  "meta.created":  { zh: "创建于", en: "Created" },
  "meta.updated":  { zh: "更新于", en: "Updated" },

  // ── Sidebar ──
  "sidebar.related-cards": { zh: "关联卡片",     en: "Related Cards" },
  "sidebar.related-wiki":  { zh: "相关卡片",     en: "Related Cards" },
  "sidebar.no-related":    { zh: "无关联卡片",   en: "No Related Cards" },
  "sidebar.related":       { zh: "相关",         en: "Related" },

  // ── Empty States ──
  "empty.wip":       { zh: "此卡片正在撰写中",           en: "This card is a work in progress." },
  "empty.coming":    { zh: "详情即将上线",               en: "Details coming soon." },
  "empty.extracting":{ zh: "内容正在从源材料中提取。",   en: "Content is being extracted from source materials." },

  // ── 404 ──
  "404.title": { zh: "未找到页面", en: "Page Not Found" },
  "404.desc":  { zh: "这个页面不存在，或对应卡片尚未从源材料中提取。", en: "This page does not exist, or the card hasn't been extracted yet." },

  // ── Search ──
  "search.placeholder": { zh: "搜索知识库...", en: "Search knowledge..." },
  "search.filter-all":  { zh: "全部",         en: "All" },
  "search.no-results":  { zh: "无匹配结果",   en: "No results" },

  // ── Filters ──
  "filter.by-type": { zh: "按类型筛选", en: "Filter by type" },
  "filter.status":  { zh: "状态",       en: "Status" },

  // ── Card Types (used in sidebar groups and badges) ──
  "cardtype.concept":    { zh: "概念",     en: "Concept" },
  "cardtype.framework": { zh: "框架",     en: "Framework" },
  "cardtype.playbook":  { zh: "操作手册", en: "Playbook" },
  "cardtype.metric":    { zh: "指标",     en: "Metric" },
  "cardtype.template":  { zh: "模板",     en: "Template" },
  "cardtype.case":      { zh: "案例",     en: "Case" },
  "cardtype.evidence":  { zh: "证据",     en: "Evidence" },

  // ── View Types ──
  "viewtype.path":     { zh: "学习路径", en: "Learning Path" },
  "viewtype.decision": { zh: "决策指南", en: "Decision Guide" },
  "viewtype.topic":    { zh: "专题",     en: "Topic" },
  "viewtype.action":   { zh: "行动手册", en: "Action Playbook" },

  // ── Insights ──
  "insights.title":    { zh: "研究洞见", en: "Insights" },
  "insights.credit-a": { zh: "可信度 高", en: "High" },
  "insights.credit-b": { zh: "可信度 中", en: "Medium" },
  "insights.credit-c": { zh: "可信度 低", en: "Low" },
  "insights.view-all": { zh: "查看全部证据 →", en: "View all evidence →" },

  // ── Graph ──
  "graph.title": { zh: "知识图谱",     en: "Knowledge Graph" },
  "graph.desc":  {
    zh: "可视化探索 22 个领域之间的引用关系网络。",
    en: "Explore the citation network across 22 domains visualized.",
  },
  "graph.node-size": { zh: "节点大小 = 卡片数量", en: "Node size = card count" },
  "graph.line-weight": { zh: "线条粗细 = 共享卡片数", en: "Line weight = shared cards" },
  "graph.domains": { zh: "个领域", en: "domains" },
  "graph.connections": { zh: "条连接", en: "connections" },
};

// ── Lookup ──

export function t(key: string, lang: Lang): string {
  const entry = DICT[key];
  if (!entry) return key;
  return entry[lang] || entry.zh || key;
}

/** Return a template string with {{var}} interpolation */
export function tpl(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{\{(\w+)\}\}/g, (_, key) => String(vars[key] ?? `{{${key}}}`));
}

/** Generate inline JS string for client-side dictionary (to embed in <script>) */
export function inlineDictJS(): string {
  const entries = Object.entries(DICT).map(
    ([k, v]) => `"${k}":{zh:${JSON.stringify(v.zh)},en:${JSON.stringify(v.en)}}`
  );
  return `window.__i18n={${entries.join(",")}}`;
}
