---
type: view
view_type: action
id: pay-equity-audit
title: "薪酬公平审计"
description: "系统性检查组织内部薪酬是否存在基于性别、年龄、民族等非绩效因素的差异——确保薪酬体系的公平性、合规性和透明度"
action_owner: "C&B 负责人 / 法务合规 / HR 分析团队"
action_duration: "4-8 周（视组织规模和数据结构复杂性）"
action_output: "薪酬公平审计报告（含差异分析、归因、建议调整方案、合规说明）"
views_related:
  "views/domains/performance-compensation.md": "核心域——薪酬公平是 C&B 体系的底线要求"
  "views/domains/legal-ethics.md": "反歧视与薪酬公平的法律框架"
  "views/domains/hr-compliance.md": "薪酬合规操作参考"
  "views/domains/hr-analytics.md": "统计分析方法是薪酬公平审计的技术基础"
  "views/domains/employee-relations.md": "薪酬公平直接影响员工对组织的信任"
  "views/domains/strategic-hrm.md": "薪酬公平的 CSR/ESG 维度"
  "views/paths/compensation-benefits.md": "C&B 路径——薪酬公平审计是高级实践"
  "views/decisions/pay-structure.md": "薪酬结构设计直接决定公平性格局"
  "views/topics/employee-experience.md": "薪酬公平感是 EX 的核心维度"
wiki_related:
  - "wiki/concepts/pay-equity.md"
  - "wiki/concepts/adverse-impact.md"
  - "wiki/concepts/disparate-treatment-vs-impact.md"
  - "wiki/concepts/discrimination-law.md"
  - "wiki/concepts/equal-pay.md"
  - "wiki/concepts/comparable-worth.md"
  - "wiki/frameworks/pay-model.md"
  - "wiki/playbooks/pay-equity-analysis-process.md"
  - "wiki/playbooks/salary-survey-process.md"
  - "wiki/templates/pay-equity-analysis.md"
  - "wiki/metrics/compa-ratio.md"
  - "wiki/metrics/range-penetration.md"
  - "wiki/metrics/adverse-impact-ratio.md"
  - "wiki/metrics/eeo-complaint-rate.md"
created: 2026-07-07
updated: 2026-07-07
status: draft
---

# 薪酬公平审计

## 任务定位

> 薪酬公平审计不是为了"找组织的错"——它是组织对薪酬体系健康状况的定期体检，也是越来越重要的 ESG 合规要求。审计的核心问题只有一个：**薪酬差异是否可以用合法的业务原因解释，还是源于非法的歧视因素？**

## 前置条件检查清单

- [ ] **高管支持已确认**——审计结果将影响未来薪酬调整策略
- [ ] **数据采集范围已定义**——哪些业务单元、哪些岗位类型、哪些薪酬要素
- [ ] **人力资源数据已准备**——员工 ID、岗位、层级、入职日期、绩效等级、教育背景、工作经验年限
- [ ] **薪酬数据已准备**——基本工资、奖金、股权、津贴、总薪酬
- [ ] **受保护分类数据已确认**——性别、年龄、民族/族裔（合规采集，不能违规）
- [ ] **分析工具已就绪**——统计分析软件（SPSS/R/Python）或 HRIS 分析模块
- [ ] **法律顾问已参与**——确保审计方法符合当地劳动法和反歧视法
- [ ] **沟通计划已准备**——审计结果的沟通策略（内部+可能的公开披露）

## 执行步骤

### Phase 1: 数据准备（第 1-2 周）

| 步骤 | 操作项 | 参考工具 | 输出物 |
|:----:|:-------|:---------|:-------|
| 1 | 确定审计范围（哪些单位/岗位/薪酬要素纳入分析）| [[wiki/playbooks/pay-equity-analysis-process.md\|薪酬公平分析流程]] | 审计范围文档 |
| 2 | 收集和清洗 HR 数据（岗位/层级/绩效/工龄/教育背景）| — | 结构化数据集 |
| 3 | 收集薪酬数据（基本工资/奖金/股权/津贴）| [[wiki/playbooks/salary-survey-process.md\|薪酬调查流程]] | 薪酬数据集 |
| 4 | 构建回归模型变量（因变量：薪酬 自变量：绩效/工龄/层级 + 受保护分类）| — | 分析模型规格 |

### Phase 2: 统计分析（第 3-4 周）

| 步骤 | 操作项 | 参考工具 | 输出物 |
|:----:|:-------|:---------|:-------|
| 1 | 描述性分析（按受保护分类分组看薪酬均值、中位数差异）| [[wiki/concepts/hr-metrics.md\|HR 指标]] | 描述性统计表 |
| 2 | 回归分析（控制合法的薪酬影响因素后，受保护分类是否仍有显著效应）| [[wiki/concepts/regression-analysis.md\|回归分析]] | 回归分析结果 |
| 3 | 交互效应检查（性别×绩效等级、年龄×岗位层级等交互效应）| — | 交互效应分析 |
| 4 | Compa-Ratio 分组对比（受保护分类间的比率差异）| [[wiki/metrics/compa-ratio.md\|Compa-Ratio]] | 分组 compa-ratio 对比表 |

### Phase 3: 解释与归因（第 5 周）

| 步骤 | 操作项 | 参考工具 | 输出物 |
|:----:|:-------|:---------|:-------|
| 1 | 区分"可解释差异"vs"无法解释差异"| [[wiki/concepts/disparate-treatment-vs-impact.md\|差别待遇 vs 差别影响]] | 差异归因表 |
| 2 | 合法性评估——无法解释的差异是否构成法律风险 | [[wiki/concepts/discrimination-law.md\|反歧视法]] | 法律风险评估 |
| 3 | 业务合理性回溯——某些差异是否具有合法业务理由 | — | 业务理由说明 |
| 4 | 影响评估——差异是否达到"实质性"水平（统计显著 + 实际显著）| [[wiki/metrics/adverse-impact-ratio.md\|差别影响比率]] | 影响程度评估 |

### Phase 4: 行动与报告（第 6-8 周）

| 步骤 | 操作项 | 参考工具 | 输出物 |
|:----:|:-------|:---------|:-------|
| 1 | 制定调整方案（预算范围+调整原则+时间表）| [[wiki/playbooks/salary-adjustment-process.md\|薪酬调整流程]] | 调整方案草案 |
| 2 | 撰写薪酬公平审计报告（含结论、风险评级、推荐行动）| [[wiki/templates/pay-equity-analysis.md\|薪酬公平分析表]] | 审计报告 |
| 3 | 向高管/董事会汇报审查结果 | — | 高管汇报 |
| 4 | 法律披露评估（哪些需要向政府/监管机构报告）| [[wiki/concepts/eeo-compliance.md\|EEO 合规]] | 披露决策 |
| 5 | 员工沟通计划（透明 vs 有限披露的策略权衡）| — | 沟通策略 |
| 6 | 建立常规薪酬公平监测机制 | [[wiki/metrics/adverse-impact-ratio.md\|差别影响比率]] | 监测仪表盘 |

## 关键红线

| ✅ 必须做 | ❌ 避免做 |
|:----------|:----------|
| ✅ 必须使用回归分析控制合法因素（不能只比平均数）| ❌ 不要在没有法律顾问的情况下公开发布审计结果 |
| ✅ 必须按性别、年龄等受保护分类作分组分析 | ❌ 不要忽略"合法的业务原因"——差异不一定意味着歧视 |
| ✅ 必须区分统计显著性和实际显著性 | ❌ 不要承诺"零差异"——在控制合法因素后仍有合理的残差 |
| ✅ 必须制定调整预算和时间表 | ❌ 不要"只审计不调整"——不做调整比不审计更损害信任 |
| ✅ 审计结果必须向最高管理层汇报 | ❌ 不要让数据不完整——缺失数据会影响分析和结论的可信度 |

## 核心分析指标

| 指标 | 含义 | 健康值 |
|:-----|:-----|:-------|
| [[wiki/metrics/adverse-impact-ratio.md\|差别影响比率 (AIR)]] | 受保护群体 vs 参照群体的薪酬/晋升比率 | >0.80（4/5 规则） |
| [[wiki/metrics/compa-ratio.md\|Compa-Ratio]] 分组对比 | 各群体的薪酬在带宽中的位置差异 | 各组差异 < 10% |
| [[wiki/metrics/eeo-complaint-rate.md\|EEO 投诉率]] | 一定周期内发生的薪酬歧视投诉 | 接近零 |
| 回归残差性别差异 | 控制合法变量后，性别的回归系数 | 不显著（p>0.05）|
