import englishTitles from "../data/title-en.json";
import translations from "../data/title-zh.json";
import { DOMAIN_BY_SLUG, TYPE_TO_DIR } from "./domains";

const englishViews: Record<string, string> = {
  "annual-salary-review-action": "Annual pay review",
  "career-conversation-guide": "Career conversations",
  "change-communication-plan": "Communicating change",
  "engagement-survey": "Employee engagement survey",
  "new-hire-onboarding": "Onboarding new hires",
  "pay-equity-audit": "Pay equity audit",
  "performance-review-meeting-action": "Performance review conversations",
  "talent-review-succession-action": "Talent reviews and succession planning",
  "tna-cycle-action": "Training needs and annual planning",
  "change-strategy": "Choosing a change strategy",
  "engagement-intervention": "Choosing an engagement intervention",
  "okr-vs-kpi": "Choosing and combining OKRs and KPIs",
  "org-structure-selection": "Choosing an organizational structure",
  "pay-structure": "Choosing a pay structure",
  "performance-framework": "Choosing a performance management framework",
  "selection-method": "Choosing a selection method",
  "sourcing-strategy": "Choosing recruitment channels",
  "training-method-selection": "Choosing a training method",
  "ai-hr-transformation-path": "AI and HR transformation",
  "compensation-benefits": "Compensation and benefits",
  "culture-change-path": "Culture and change",
  "employee-relations-path": "Employee relations",
  "hr-analytics-path": "HR analytics",
  "hr-foundation": "HR foundations",
  "hrbp-growth": "HR business partnering",
  "labor-relations-legal-path": "Labor relations and employment law",
  "leadership-development": "Leadership development",
  "learning-development-path": "Learning and development",
  "od-practice": "Organization development in practice",
  "performance-management-path": "Performance management",
  "talent-management-path": "Talent management",
};
export const hasHan = (value: string) => /[\u3400-\u9fff]/u.test(value);
// A newer export reuses the old talent management path for the recruiting guide.
export function guideDomainSlug(data: Record<string, unknown>, id: string) {
  if (data.view_type !== "domain") return undefined;
  if (id === "domains/talent" && /人才获取与配置|Talent Acquisition/i.test(String(data.title))) {
    return "talent-acquisition";
  }
  return id.split("/").pop();
}

export function titlePair(data: any, id: string) {
  const key = id.split("/").pop()!;
  const raw = String(data.title || key).trim();
  const domain = DOMAIN_BY_SLUG.get(guideDomainSlug(data, id) || "");
  if (domain) return { zh: domain.zh, en: domain.en };
  const suffix = raw.match(/^([\u3400-\u9fff]+) ([A-Z][a-z]+(?: [A-Za-z]+)*)$/u);
  const pair = raw.match(/^(.+?)\s*[（(]([^()（）]+)[）)]$/u);
  let chinese = raw,
    english = "";
  if (!hasHan(raw)) {
    // Astro uses frontmatter slug as the entry ID for some imported reports.
    const routeId = TYPE_TO_DIR[data.type] + "/" + key;
    chinese = (translations as Record<string, string>)[routeId] || raw;
    english = raw;
  } else if (suffix) {
    [, chinese, english] = suffix;
  } else if (
    pair &&
    hasHan(pair[1]) &&
    !hasHan(pair[2]) &&
    /[a-z]{2}/i.test(pair[2]) &&
    !/\d{4}/.test(pair[2])
  ) {
    chinese = pair[1].trim();
    english = pair[2].trim();
  } else if (pair && !hasHan(pair[1]) && hasHan(pair[2]) && /[a-z]/i.test(pair[1])) {
    chinese = pair[2].trim();
    english = pair[1].trim();
  }
  if (chinese === "「我不知道「是合法答案") chinese = "「我不知道」是合法答案";
  chinese = chinese.replace(/^360 ?度/, "360 度");
  if (chinese === "人力资源管理风险管理") chinese = "人力资源风险管理";
  chinese = data.title_zh || chinese;
  const routeId = TYPE_TO_DIR[data.type] + "/" + key;
  english = data.title_en || (data.view_type && englishViews[key]) ||
    (englishTitles as Record<string, string>)[routeId] || english;
  return { zh: chinese, en: english === chinese ? "" : english };
}

export function sourceLanguage(body: string, explicit?: string) {
  if (explicit) return explicit;
  const text = body.replace(/\[\[[^\]]*\]\]|https?:\/\/\S+|<!--[\s\S]*?-->/g, "");
  const prose = text.replace(/^\s*#+ .+$/gm, "").replace(/```[\s\S]*?```/g,"");
  const han = prose.match(/\p{Script=Han}/gu)?.length || 0;
  const words = prose.match(/\b[a-z]{2,}\b/gi)?.length || 0;
  return words > han ? "en" : "zh-CN";
}
