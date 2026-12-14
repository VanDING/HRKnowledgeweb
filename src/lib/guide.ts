// Editorial English for the roles, outputs and time estimates shown in guide listings.
const roles: Record<string, string> = {
  "domains/talent": "HR business partners and talent development specialists",
  "paths/ai-hr-transformation-path": "HR technology leads, transformation teams and product managers",
  "paths/compensation-benefits": "Compensation and benefits specialists and analysts",
  "paths/culture-change-path": "OD practitioners, CHROs and culture leads",
  "paths/employee-relations-path": "Employee relations specialists and managers",
  "paths/hr-analytics-path": "HR data analysts and people analytics leads",
  "paths/hr-foundation": "New HR professionals and career changers",
  "paths/hrbp-growth": "HR specialists moving into business partnering",
  "paths/labor-relations-legal-path":
    "Employee relations specialists, labor counsel and compliance leads",
  "paths/leadership-development": "Middle managers and team leaders",
  "paths/learning-development-path":
    "Learning specialists, training managers and talent development leads",
  "paths/od-practice": "Organization development practitioners and specialists",
  "paths/performance-management-path":
    "Performance specialists, HR business partners and performance leads",
  "paths/talent-management-path": "Recruiters, HR generalists and talent management leads",
  "decisions/change-strategy": "OD leads, CHROs and change managers",
  "decisions/engagement-intervention": "HR business partners, engagement and employee experience leads",
  "decisions/okr-vs-kpi": "HR executives, compensation and business leaders",
  "decisions/org-structure-selection": "HR directors, CHROs, OD leads and CEOs",
  "decisions/pay-structure": "Compensation leads, HR directors and CFOs",
  "decisions/performance-framework": "HR executives and compensation leads",
  "decisions/selection-method": "Talent acquisition leads, HR business partners and hiring managers",
  "decisions/sourcing-strategy": "Recruiting managers and HR directors",
  "decisions/training-method-selection": "Learning managers, training leads and instructional designers",
};
const actions: Record<string, [string, string, string]> = {
  "actions/annual-salary-review-action": [
    "Compensation specialists and managers",
    "6–8 weeks",
    "Pay plan with a budget, adjustment matrix and individual changes",
  ],
  "actions/career-conversation-guide": [
    "HR business partners and line managers",
    "Quarterly, with 4–6 weeks for setup",
    "Career record with skill assessment, goals and action plan",
  ],
  "actions/change-communication-plan": [
    "OD, HR, internal communications and change sponsors",
    "2–6 weeks, depending on scale and urgency",
    "Communication plan, timeline, FAQs and feedback channels",
  ],
  "actions/engagement-survey": [
    "HR business partners and analytics teams",
    "4–8 weeks from planning to follow-up",
    "Survey report, departmental action plans and progress tracker",
  ],
  "actions/new-hire-onboarding": [
    "Recruiters, HR business partners and hiring managers",
    "2–4 weeks of preparation and 90 days of onboarding",
    "Training records, tools, performance goals and a 90-day review",
  ],
  "actions/pay-equity-audit": [
    "Compensation, compliance and analytics teams",
    "4–8 weeks, depending on organization and data",
    "Pay gaps, causes, recommendations and compliance notes",
  ],
  "actions/performance-review-meeting-action": [
    "Line managers with HR support",
    "2–3 weeks",
    "Review notes and improvement or development goals",
  ],
  "actions/talent-review-succession-action": [
    "HR business partners, talent leads and OD teams",
    "8–12 weeks",
    "Talent review and succession plans for critical roles",
  ],
  "actions/tna-cycle-action": [
    "Learning specialists and training managers",
    "4–6 weeks per year",
    "Annual plan, needs assessment, budget and course roadmap",
  ],
};
export function guideMeta(slug: string, time: string) {
  const action = actions[slug];
  return {
    role: roles[slug] || action?.[0],
    output: action?.[2],
    duration: action?.[1] || time.replace(/\s*个月/, " months").replace(/(\d)-(\d)/g, "$1–$2"),
  };
}
