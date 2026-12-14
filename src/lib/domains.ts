/**
 * Shared Domain & Card Type Definitions
 *
 * Single source of truth for domain metadata, card type mappings,
 * and view type definitions. All pages import from here.
 */

// ── Types ──

export interface DomainMeta {
  slug: string;
  en: string;
  zh: string;
  desc: string;
  keywords: string[];
}

export interface CardTypeInfo {
  type: string;
  dir: string;
  label: string;
  labelZh: string;
  symbol: string;
}

export interface ViewTypeInfo {
  type: string;
  label: string;
  labelZh: string;
  symbol: string;
}

// ── All 26 Domains ──
// A canonical slug takes precedence over any historical keyword.

export const DOMAINS: DomainMeta[] = [
  { slug: "strategic-hrm", en: "Strategic Human Resource Management", zh: "战略人力资源管理", desc: "HR 与组织战略对齐、国际化与跨文化管理", keywords: ["strategic-hrm", "strategic-hr", "hr-strategy", "strategy", "global-hr"] },
  { slug: "strategy", en: "Strategy & Business Thinking", zh: "战略与商业思维", desc: "竞争战略、产业分析、组织能力与战略执行", keywords: ["strategy", "strategic", "business-strategy", "competitive-strategy", "corporate-strategy"] },
  { slug: "hrm-foundation", en: "HRM Foundation", zh: "HRM 基础", desc: "HR 的学科定位、核心职能框架与历史演进", keywords: ["hrm-foundation", "hrm", "hr-management", "hr", "management", "entrepreneurship", "planning", "finance", "public-administration"] },
  { slug: "organizational-behavior", en: "Organizational Behavior", zh: "组织行为学", desc: "个体、群体和组织三个层面的行为规律", keywords: ["organizational-behavior", "organizational-behaviour", "ob", "group-behavior", "work-behavior"] },
  { slug: "performance-management", en: "Performance Management", zh: "绩效管理", desc: "目标设定、评估反馈与持续绩效改进", keywords: ["performance-management", "performance", "performance-compensation"] },
  { slug: "compensation", en: "Compensation & Benefits", zh: "薪酬与福利", desc: "全面薪酬设计、激励与福利管理", keywords: ["compensation", "compensation-benefits", "total-rewards", "benefits"] },
  { slug: "talent-acquisition", en: "Talent Acquisition & Staffing", zh: "人才获取与配置", desc: "招聘渠道、选拔方法与人岗匹配体系", keywords: ["talent-acquisition", "recruitment", "staffing", "selection", "assessment"] },
  { slug: "training-development", en: "Training & Development", zh: "培训与发展", desc: "能力建模、学习体系设计与职业发展路径", keywords: ["training-development", "training", "learning-development", "learning", "job-design"] },
  { slug: "learning", en: "Learning & Cognition", zh: "学习与认知", desc: "学习理论、认知科学与组织学习", keywords: ["learning", "learning-science", "cognition", "knowledge-management", "organizational-learning"] },
  { slug: "organization-development", en: "Organization Development", zh: "组织发展", desc: "组织诊断、变革干预与系统改进方法论", keywords: ["organization-development", "od", "organization-dev", "organizational-development"] },
  { slug: "leadership", en: "Leadership & Teams", zh: "领导力与团队", desc: "领导理论、团队动力学与高管发展实践", keywords: ["leadership", "leadership-teams", "leadership-and-management", "team-dynamics", "team-management", "conflict", "cross-cultural"] },
  { slug: "hr-analytics", en: "HR Analytics", zh: "HR 分析学", desc: "数据驱动的 HR 决策、预测模型与人力资本分析", keywords: ["hr-analytics", "people-analytics", "hr-metrics", "hranalytics", "research-methods", "research-methodology"] },
  { slug: "organizational-culture", en: "Organizational Culture", zh: "组织文化", desc: "文化诊断、价值观管理与文化变革方法论", keywords: ["organizational-culture", "culture", "culture-change"] },
  { slug: "legal-ethics", en: "Legal & Ethics", zh: "法律与伦理", desc: "劳动法体系、就业法与 HR 伦理决策框架", keywords: ["legal-ethics", "legal", "legal-ethics-compliance", "employment-law", "hr-compliance", "ethics", "ethics-values", "policy", "risk-management"] },
  { slug: "hr-compliance", en: "HR Compliance", zh: "人力资源合规", desc: "合规框架、监管应对与 HR 风险控制", keywords: ["hr-compliance", "compliance", "risk-management", "data-privacy", "occupational-safety"] },
  { slug: "change-management", en: "Change Management", zh: "变革管理", desc: "组织变革的诊断、规划与系统实施方法", keywords: ["change-management", "change"] },
  { slug: "employee-relations", en: "Employee Relations", zh: "员工关系", desc: "劳资关系、员工参与与心理契约管理", keywords: ["employee-relations", "labor-relations", "employee-engagement"] },
  { slug: "deib", en: "DEIB", zh: "多元、公平、包容与归属", desc: "系统化建设与实践", keywords: ["deib", "diversity-inclusion", "diversity", "inclusion"] },
  { slug: "wellbeing", en: "Wellbeing & Welfare", zh: "员工健康与福祉", desc: "身心健康、EAP 与工作生活平衡", keywords: ["wellbeing", "employee-wellbeing", "wellness", "occupational-health", "work-life", "health", "stress-management"] },
  { slug: "psychology-foundation", en: "Psychology Foundation", zh: "心理学基础", desc: "OB 与 IO 心理学的核心理论根基", keywords: ["psychology-foundation", "psychology", "ob", "organizational-behavior", "organizational-justice", "work-design", "developmental-psychology", "cognitive-psychology", "social-psychology", "evolutionary-psychology", "positive-psychology"] },
  { slug: "decision-making", en: "Decision Making", zh: "决策与问题解决", desc: "管理决策模型与结构化问题解决方法", keywords: ["decision-making", "decision", "behavioral-economics"] },
  { slug: "communication", en: "Communication & Collaboration", zh: "沟通与协作", desc: "组织沟通、反馈文化与跨团队协作机制", keywords: ["communication", "communication-and-collaboration"] },
  { slug: "technology-management", en: "Technology Management", zh: "技术管理", desc: "HRIS、AI in HR 与数字化成熟度", keywords: ["technology-management", "technology", "hr-tech", "technology-hr", "hris", "ai-hr", "project-management"] },
  { slug: "csr-esg", en: "CSR & ESG", zh: "企业社会责任与可持续发展", desc: "HR 维度与实施框架", keywords: ["csr-esg", "csr", "esg", "governance"] },
  { slug: "motivation", en: "Motivation", zh: "激励", desc: "激励理论、内在与外在驱动因素", keywords: ["motivation"] },
  { slug: "talent", en: "Talent Management", zh: "人才管理", desc: "人才识别、发展与保留体系", keywords: ["talent", "talent-management", "talent-development", "talent-lifecycle", "retention"] },
];

// ── Card Type Mappings ──

export const TYPE_TO_DIR: Record<string, string> = {
  concept: "concepts",
  framework: "frameworks",
  playbook: "playbooks",
  metric: "metrics",
  template: "templates",
  case: "cases",
  evidence: "evidence",
  reference: "references",
};

export const DIR_TO_TYPE: Record<string, string> = {
  concepts: "concept",
  frameworks: "framework",
  playbooks: "playbook",
  metrics: "metric",
  templates: "template",
  cases: "case",
  evidence: "evidence",
  references: "reference",
};

export const CARD_TYPES: CardTypeInfo[] = [
  { type: "concept",   dir: "concepts",   label: "Concept",   labelZh: "概念",     symbol: "◈" },
  { type: "framework", dir: "frameworks", label: "Framework", labelZh: "框架",     symbol: "◆" },
  { type: "playbook",  dir: "playbooks",  label: "Playbook",  labelZh: "操作手册", symbol: "▶" },
  { type: "metric",    dir: "metrics",    label: "Metric",    labelZh: "指标",     symbol: "◇" },
  { type: "template",  dir: "templates",  label: "Template",  labelZh: "模板",     symbol: "□" },
  { type: "case",      dir: "cases",      label: "Case",      labelZh: "案例",     symbol: "○" },
  { type: "evidence",  dir: "evidence",   label: "Evidence",  labelZh: "证据",     symbol: "△" },
  { type: "reference", dir: "references", label: "Reference", labelZh: "参考实现", symbol: "✺" },
];

export const CARD_TYPE_MAP: Record<string, CardTypeInfo> = Object.fromEntries(
  CARD_TYPES.map((c) => [c.type, c])
);

export const CARD_TYPE_DIR_MAP: Record<string, CardTypeInfo> = Object.fromEntries(
  CARD_TYPES.map((c) => [c.dir, c])
);

// ── View Type Mappings ──

export const VIEW_TYPES: ViewTypeInfo[] = [
  { type: "path",     label: "Learning Path",   labelZh: "学习路径", symbol: "▶" },
  { type: "decision", label: "Decision Guide",  labelZh: "决策指南", symbol: "◇" },
  { type: "topic",    label: "Topic",           labelZh: "专题",     symbol: "◈" },
  { type: "action",   label: "Action Playbook", labelZh: "行动手册", symbol: "▷" },
  { type: "domain", label: "Domain Guide", labelZh: "领域导读", symbol: "◉" },
];

export const VIEW_TYPE_MAP: Record<string, ViewTypeInfo> = Object.fromEntries(
  VIEW_TYPES.map((v) => [v.type, v])
);

// ── Helpers ──


export const DOMAIN_BY_SLUG = new Map(DOMAINS.map(d => [d.slug, d]));
const aliases = new Map<string, string>();
const normalize = (value: string) => value.trim().toLowerCase().replace(/[\s_-]+/g, "-");
for (const domain of DOMAINS) {
  for (const key of [...domain.keywords, domain.en, domain.zh]) {
    const normalized = normalize(key);
    if (!aliases.has(normalized)) aliases.set(normalized, domain.slug);
  }
}

// Whole labels only. Never split hr-analytics into "hr" and "analytics".
const additional: Record<string,string[]> = {
  "technology-management": ["hr-technology","ai","project-theory","software-engineering","software-architecture"],
  "strategic-hrm": ["global","international-hrm","global-management"],
  "hrm-foundation": ["hr-operations","hr-function"],
  "organization-development": ["organizational-design","organization-design","organizational-structure","quality","quality-management"],
  "change-management": ["organizational-change"],
  "talent-acquisition": ["recruiting"],
  talent: ["competency-management"],
  "decision-making": ["problem-solving","judgment"],
  "hr-analytics": ["survey-methodology","analytics"],
  "psychology-foundation": ["neuroscience","clinical-psychology","personality","emotions","emotion"],
  "employee-relations": ["employee-experience","attendance","engagement"],
  compensation: ["benefits-administration","reward"],
  wellbeing: ["well-being","safety-health","health-safety","stress"],
  "hr-compliance": ["safety","legal-compliance"],
  "performance-management": ["goal-setting"],
  "csr-esg": ["corporate-social-responsibility","sustainability"],
  leadership: ["team-effectiveness","team-building","teamwork","teams"],
  deib: ["dei"],
  "training-development": ["l&d","hr-development"],
};
for (const [slug, labels] of Object.entries(additional)) {
  for (const label of labels) aliases.set(label,slug);
}
export function resolveDomain(value: unknown): string | undefined {
  if (typeof value !== "string") return;
  const key = normalize(value);
  return DOMAIN_BY_SLUG.has(key) ? key : aliases.get(key);
}
export function domainSlugs(values: unknown): string[] {
  return [...new Set((Array.isArray(values) ? values : [values])
    .map(resolveDomain).filter((s): s is string => Boolean(s)))];
}

const descriptions: Record<string, string> = {
  "strategic-hrm":"HR strategy, international management and cross-cultural work",
  strategy:"Competition, industry analysis and strategy execution",
  "hrm-foundation":"The history, purpose and core functions of HR",
  "organizational-behavior":"Individual, group and organizational behavior",
  "performance-management":"Goals, evaluation, feedback and continuous improvement",
  compensation:"Total rewards, incentive design and employee benefits",
  "talent-acquisition":"Sourcing, selection and person–job fit",
  "training-development":"Competencies, training and career development",
  learning:"Learning theories, cognition and organizational learning",
  "organization-development":"Organizational diagnosis, interventions and improvement",
  leadership:"Leadership, team dynamics and executive development",
  "hr-analytics":"People data, predictive models and workforce decisions",
  "organizational-culture":"Culture assessment, values and change",
  "legal-ethics":"Employment law and ethical decisions in HR",
  "hr-compliance":"Compliance frameworks, regulations and risk management",
  "change-management":"Diagnosing, planning and implementing change",
  "employee-relations":"Labor relations, participation and psychological contracts",
  deib:"Practices for diversity, equity, inclusion and belonging",
  wellbeing:"Health, employee assistance and work–life balance",
  "psychology-foundation":"Foundations of organizational and work psychology",
  "decision-making":"Management decisions and structured problem solving",
  communication:"Organizational communication, feedback and teamwork",
  "technology-management":"HR systems, AI and digital maturity",
  "csr-esg":"The role of HR in corporate responsibility and sustainability",
  motivation:"Motivation theories, intrinsic and extrinsic drivers",
  talent:"Identifying, developing and retaining talent",
};
export const domainIntro = (d: DomainMeta) => descriptions[d.slug] || d.en;
