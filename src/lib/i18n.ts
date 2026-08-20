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
  "nav.search":    { zh: "搜索",     en: "Search" },
  "nav.blog":      { zh: "博客",     en: "Blog" },
  "nav.sources":   { zh: "资料库",   en: "Sources" },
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
    zh: "从管理原典、法规、研究与案例出发，提炼两千六百余张知识卡片，生长出的专业知识库。",
    en: "A professional knowledge base distilled from classic texts, laws, research, and cases — 2,600+ knowledge cards across 26 domains.",
  },

  // ── Domain Page ──
  "domain.page-title":  { zh: "知识领域",     en: "Domains of Knowledge" },
  "domain.desc": {
    zh: "按人力资源职能组织的知识领域，知识卡片以不同类型分布其中。",
    en: "Domains of knowledge organized by HR function, with cards distributed across card types.",
  },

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

  // ── Blog Page ──
  "blog.title": { zh: "博客", en: "Blog" },
  "blog.desc":  { zh: "个人文章与见解 — VanDING 的博客", en: "Personal articles & insights — VanDING's Blog" },
  "stats.posts": { zh: "篇", en: "posts" },
  "blog.back":     { zh: "← 返回博客", en: "← Back to Blog" },
  "blog.empty":    { zh: "内容为空",  en: "No content" },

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
  "sidebar.related-views": { zh: "相关视图",     en: "Related Views" },
  "sidebar.no-related":    { zh: "无关联卡片",   en: "No Related Cards" },
  "sidebar.related":       { zh: "相关",         en: "Related" },

  // ── Empty States ──
  "empty.wip":       { zh: "此卡片正在撰写中",           en: "This card is a work in progress." },
  "empty.coming":    { zh: "详情即将上线",               en: "Details coming soon." },
  "empty.extracting":{ zh: "内容正在从源材料中提取。",   en: "Content is being extracted from source materials." },

  // ── 404 ──
  "404.title": { zh: "未找到页面", en: "Page Not Found" },
  "404.desc":  { zh: "这个页面不存在，或对应卡片尚未从源材料中提取。", en: "This page does not exist, or the card hasn't been extracted yet." },
  "404.back":  { zh: "返回", en: "Go Back" },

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
  "cardtype.reference": { zh: "参考实现", en: "Reference" },

  // ── View Types ──
  "viewtype.path":     { zh: "学习路径", en: "Learning Path" },
  "viewtype.decision": { zh: "决策指南", en: "Decision Guide" },
  "viewtype.topic":    { zh: "专题",     en: "Topic" },
  "viewtype.action":   { zh: "行动手册", en: "Action Playbook" },
  "viewtype.domain":   { zh: "领域视图", en: "Domain View" },

  // ── Insights ──
  "insights.label":   { zh: "研究",    en: "Research" },
  "insights.title":   { zh: "洞见",    en: "Insights" },
  "insights.view-all":{ zh: "查看全部证据 →", en: "View all evidence →" },

  // ── Sources Page ──
  "sources.hero-desc": {
    zh: "支撑整个知识库的原始资料总清单——书籍、法规、报告、研究与工具。",
    en: "The complete inventory of source materials behind this knowledge base — books, legal texts, reports, studies, and tools.",
  },
  "sources.stat-books":   { zh: "部书籍",           en: "Books" },
  "sources.stat-legal":   { zh: "部法规",           en: "Legal" },
  "sources.stat-reports": { zh: "份报告",           en: "Reports" },
  "sources.stat-tools":   { zh: "工具与理论",       en: "Tools & Theories" },
  "sources.ack-title":    { zh: "Acknowledgments — 致谢", en: "Acknowledgments" },
  "sources.ack-desc": {
    zh: "这个知识库建立在前人的研究与创作之上，向以下机构与个人致以诚挚的感谢：",
    en: "This knowledge base stands on the research and work of many others. We thank the following institutions and individuals:",
  },
  "sources.ack-copyright": {
    zh: "所有原始资料仅用于学习与研究，版权归原作者与机构所有。",
    en: "All source materials are used for learning and research only; copyrights belong to the original authors and institutions.",
  },
  "sources.ack.0": {
    zh: "剑桥大学制造研究院（Cambridge Institute for Manufacturing, IfM）—— 66 个管理工具方法论",
    en: "Cambridge Institute for Manufacturing (IfM) — 66 management tool methodologies",
  },
  "sources.ack.1": {
    zh: "learning-theories.com —— 113 个学习理论条目",
    en: "learning-theories.com — 113 learning theory entries",
  },
  "sources.ack.2": {
    zh: "世界经济论坛 WEF、麦肯锡、德勤、高德纳、盖洛普等研究机构 —— 公开行业研究报告",
    en: "WEF, McKinsey, Deloitte, Gartner, Gallup and other research institutions — public industry reports",
  },
  "sources.ack.3": {
    zh: "全国人大、国务院、人力资源和社会保障部、最高人民法院 —— 法律法规与指导案例（官方发布）",
    en: "NPC, State Council, MOHRSS and SPC — statutes, regulations and guiding cases (official releases)",
  },
  "sources.ack.4": {
    zh: "各学术期刊与作者 —— 元分析与实证研究（JAP、Personnel Psychology、AMJ、Psychological Bulletin 等）",
    en: "Academic journals and authors — meta-analyses and empirical studies (JAP, Personnel Psychology, AMJ, Psychological Bulletin, etc.)",
  },
  "sources.books-title": { zh: "Books — 书籍", en: "Books" },
  "sources.books-desc": {
    zh: "经典教材、学术专著与组织实践——含 1911 年至今的管理原典，按出版年份排序。",
    en: "Textbooks, scholarly monographs, and organizational practice — including management classics from 1911 to today, sorted by year.",
  },
  "sources.col-title":    { zh: "书名",   en: "Title" },
  "sources.col-author":   { zh: "作者",   en: "Author(s)" },
  "sources.col-year":     { zh: "年份",   en: "Year" },
  "sources.col-publisher":{ zh: "出版社", en: "Publisher" },
  "sources.legal-title":  { zh: "Legal — 法律法规", en: "Legal" },
  "sources.legal-desc": {
    zh: "法律法规均来自中国官方发布（全国人大/国务院/人社部/最高法的官方网页与数据库），非商业出版物。",
    en: "All legal texts come from official Chinese government releases (NPC, State Council, MOHRSS, SPC websites and databases), not commercial publications.",
  },
  "sources.legal-hk-title": { zh: "Hong Kong Legal — 香港法例", en: "Hong Kong Ordinances" },
  "sources.legal-hk-desc": {
    zh: "香港特别行政区与人力资源管理相关的 25 部官方合并版法例，保留繁体原文、Cap 编号与合并版日期。",
    en: "25 official consolidated Hong Kong ordinances relevant to HR management, with Cap numbers and consolidation dates.",
  },
  "sources.col-cap": { zh: "Cap 编号", en: "Cap" },
  "sources.col-date": { zh: "合并版日期", en: "Consolidated" },
  "sources.col-sections": { zh: "条数", en: "Sections" },
  "sources.legal-statutes":   { zh: "法律 (Statutes)",   en: "Statutes" },
  "sources.legal-regulations":{ zh: "行政法规 (Regulations)", en: "Regulations" },
  "sources.legal-rules":      { zh: "部门规章 (Rules)", en: "Rules" },
  "sources.legal-judicial":   { zh: "司法解释 (Judicial)", en: "Judicial Interpretations" },
  "sources.legal-cases-label": { zh: "案例库：", en: "Case library: " },
  "sources.legal-cases-unit":  { zh: "例",     en: "cases" },
  "sources.legal-cases-detail": {
    zh: "——最高人民法院指导性案例及典型劳动争议案例，来源：中国裁判文书网/国家案例库",
    en: "— SPC guiding cases and typical labor dispute cases, sourced from China Judgments Online / national case databases.",
  },
  "sources.reports-title": { zh: "Reports — 研究报告", en: "Reports" },
  "sources.reports-desc": {
    zh: "国际知名咨询与研究机构的公开行业报告。",
    en: "Public industry reports from leading consulting and research institutions.",
  },
  "sources.col-org":    { zh: "机构", en: "Institution" },
  "sources.col-report": { zh: "报告", en: "Report(s)" },
  "sources.studies-title": { zh: "Studies — 实证研究", en: "Studies" },
  "sources.studies-desc": {
    zh: "发表于主流学术期刊的元分析与实证研究（JAP / AMJ / Psychological Bulletin 等）。",
    en: "Meta-analyses and empirical studies published in leading academic journals (JAP / AMJ / Psychological Bulletin, etc.).",
  },
  "sources.col-theme":  { zh: "主题", en: "Theme" },
  "sources.col-studies":{ zh: "研究", en: "Studies" },
  "sources.study.0":  { zh: "选拔与配置", en: "Selection & Staffing" },
  "sources.study.1":  { zh: "绩效与激励", en: "Performance & Motivation" },
  "sources.study.2":  { zh: "培训与发展", en: "Training & Development" },
  "sources.study.3":  { zh: "敬业与态度", en: "Engagement & Attitudes" },
  "sources.study.4":  { zh: "领导力",   en: "Leadership" },
  "sources.study.5":  { zh: "团队",     en: "Teams" },
  "sources.study.6":  { zh: "文化与变革", en: "Culture & Change" },
  "sources.study.7":  { zh: "公正与信任", en: "Justice & Trust" },
  "sources.study.8":  { zh: "多样性",   en: "Diversity" },
  "sources.study.9":  { zh: "离职与健康", en: "Turnover & Wellbeing" },
  "sources.tools-title":{ zh: "Tools & Theories — 工具与理论", en: "Tools & Theories" },
  "sources.tools-desc": { zh: "方法论工具箱与学习科学资源。", en: "A methodology toolbox and learning-science resources." },
  "sources.tools-source":{ zh: "来源：", en: "Source: " },
  "sources.tools-unit": { zh: "个管理工具", en: "management tools" },
  "sources.tools-items": {
    zh: "Balanced Scorecard、Benchmarking、Brainstorming、AHP、Affinity Charting、2x2 Matrix 等",
    en: "Balanced Scorecard, Benchmarking, Brainstorming, AHP, Affinity Charting, 2x2 Matrix, and more",
  },
  "sources.learning-unit": { zh: "个学习理论", en: "learning theories" },
  "sources.learning-items": {
    zh: "ADDIE、ARCS、Andragogy、Achievement Goal Theory、360-Degree Feedback 等",
    en: "ADDIE, ARCS, Andragogy, Achievement Goal Theory, 360-Degree Feedback, and more",
  },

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
