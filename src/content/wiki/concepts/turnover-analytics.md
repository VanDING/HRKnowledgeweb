---
type: concept
title: 离职预测分析 (Turnover Analytics)
aliases:
  - 离职分析
  - Employee Turnover Analytics
  - 离职预测
  - 生存分析
  - Kaplan-Meier
  - 离职成本建模
description: 运用统计方法预测和分析员工自愿离职的系统方法,涵盖个体和团队级离职预测, 生存分析和离职成本建模
domains:
  - hr-analytics
  - talent
tags:
  - 离职
  - 预测
  - 留存
  - 生存分析
sources:
  - "Edwards, Edwards & Jang, Predictive HR Analytics 3e, Ch3"
  - "Edwards, Edwards & Jang, Predictive HR Analytics 3e, Ch6"
  - "Edwards, Edwards & Jang, Predictive HR Analytics 3e, Ch10"
  - "Cascio & Boudreau, Investing in People 2e, Ch4"
status: draft
created: 2026-07-03
updated: 2026-07-05
related_concepts:
  - "[[wiki/concepts/people-analytics.md]]"
  - "[[wiki/concepts/statistical-methods-for-hr.md]]"
  - "[[wiki/concepts/hrm-and-performance.md]]"
  - "[[wiki/concepts/selection.md]]"
  - "[[wiki/concepts/training-and-development.md]]"
  - "[[wiki/concepts/evidence-based-hrm.md]]"
  - "[[wiki/concepts/hr-analytics-ethics.md]]"
related_playbooks:
  - "[[wiki/playbooks/people-analytics-project.md]]"
related_metrics:
  - "[[wiki/metrics/employee-turnover-rate.md]]"
  - "[[wiki/metrics/retention-rate.md]]"
---
# 离职预测分析 (Turnover Analytics)

## 共识定义

> "Employee turnover usually refers to all leavers of an organization, including those who resign, are made redundant, take retirement, or exit the organization for any other reason. In this chapter, however, we are only concerned with voluntary turnover and its possible causes."
>
> — Edwards, Edwards & Jang, Predictive HR Analytics 3e, Ch6

## 完整定义

离职预测分析是以员工自愿离职（voluntary turnover）为核心研究对象，运用统计推断和预测建模方法揭示离职驱动因素、评估离职成本、预测个体和团队层面离职风险的系统方法论。Edwards 等（2024）围绕此主题构建了一套从描述性统计（离职率计算）到推断性分析（卡方检验和ANOVA），再到预测建模（逻辑回归和多元回归），最终延伸到时序分析（生存分析）和成本量化的完整工具栈。

离职的经济成本是分析的基本驱动力。研究指出自愿离职成本可达每位离职者薪资的 93%-200%，取决于技能水平、责任级别和替代难度（Griffeth and Hom, 2001）。

## 核心逻辑与机制

### 员工流动度量体系

| 指标 | 计算公式 | 用途 |
|:----|:---------|:-----|
| **Separation Rate (离职率)** | 期间离职人数 / 期间平均员工数 × 100 | 组织/部门级离职基准量 |
| **Accession Rate (入职率)** | 期间新加入人数 / 期间平均员工数 × 100 | 人员流入流出的对比分析 |
| **Stability Rate (稳定率)** | 期间初始员工中留存人数 / 期初员工数 × 100 | 核心员工留存评估 |
| **Instability Rate (不稳定率)** | 期间新员工离职人数 / 期初员工数 × 100 | 新员工留存问题识别 |
| **Survival Rate (存活率)** | 期间新员工留存人数 / 期间新员工总数 × 100 | 招聘质量评估 |
| **Wastage Rate (流失率)** | 期间新员工离职人数 / 期间新员工总数 × 100 | 早期离职风险监控 |

### 离职成本分类框架（Table 6.1）

> "The cost of employee turnover can be substantial and has been projected at 93–200 per cent of each single leaver's salary depending on their skill, level of responsibility and how difficult it is to replace them (Griffeth and Hom, 2001)."
>
> — Edwards, Edwards & Jang, Predictive HR Analytics 3e, Ch6

| 成本类别 | 包含项目 |
|:---------|:---------|
| **离职成本 (Separation Costs)** | 离职面谈、行政管理成本、未用假期支付、职位空缺导致的收入损失、生产力下降、空缺期加班费、临时人员费用、客户重新分配成本 |
| **替换成本 (Replacement Costs)** | 招聘广告、招聘处理、入职面试、候选人筛选、测评中心、差旅费、背景调查、体检 |
| **培训成本 (Training Costs)** | 正式入职培训、在岗培训、外部培训、生产力效率损失 |

### 个体离职预测：二元逻辑回归

> "Logistic regression estimates the probability of an event occurring. In our example, logistic regression estimates the probability of an individual leaving the organization."
>
> — Edwards, Edwards & Jang, Predictive HR Analytics 3e, Ch6

逻辑回归是预测个体是否离职的核心方法，因为因变量（Leaver/Stayer）是二值变量。模型输出包括：

- **Model Chi-square** — 检验整个模型的统计显著性
- **Nagelkerke R²** — 伪 R²，估计模型解释的变异比例
- **Exp(B) (优势比)** — 自变量一个单位的变化导致离职概率的变化倍数。若 Exp(B)<1，表示该变量降低离职风险；若 Exp(B)>1，表示增加风险

### 团队离职预测：多元线性回归

> "Because the team turnover variable is a continuous variable (a percentage of team members who have left in the last year), we use OLS multiple linear regression."
>
> — Edwards, Edwards & Jang, Predictive HR Analytics 3e, Ch6

当预测单元为团队时（如离职率百分比），使用普通最小二乘多元回归。预测变量可包括调查综合指标（敬业度、团队领导力、CSR、绩效驱动力）、国家虚拟变量、团队规模。

### 生存分析：Kaplan-Meier 方法

> "Survival analysis is extremely helpful when really trying to dig underneath the surface and understand general patterns and trends of employee turnover. Kaplan-Meier survival analysis enables us to include a categorical factor with which we can make comparison of survival patterns. It estimates the probability of surviving (staying) over time, and can compare groups (e.g. men vs women)."
>
> — Edwards, Edwards & Jang, Predictive HR Analytics 3e, Ch6

生存分析关注时间至事件的模式（"expected amount of time until an event occurs"）。核心概念包括：

- **Hazard (风险)** — 待分析的事件（此处为员工离职）
- **Hazard rate (风险率)** — 事件在任意时间点发生的概率
- **Hazard function (风险函数)** — 风险率随时间变化的曲线方程
- **Hazard ratio (风险比)** — 类似逻辑回归的优势比，表示某变量对风险倍数的影响
- **Censored cases (删失案例)** — 观察期间内事件未发生的个体

### 商业案例转化：成本建模

> "We could work out the average cost of replacing individuals who leave, work out the total cost of turnover in our organization and then make a rough estimate in £, $ or € of how much we are accounting for with 12.8% turnover."
>
> — Edwards, Edwards & Jang, Predictive HR Analytics 3e, Ch6

例如，若年度离职总成本为 400 万英镑，模型识别出性别变量解释 2.4% 的离职变异，则干预性别因素可带来约 96,000 英镑的成本节约。这一转化框架将统计结果翻译为管理层可理解的业务语言。

## 关键引用

> "Employee turnover usually refers to all leavers of an organization, including those who resign, are made redundant, take retirement, or exit the organization for any other reason. In this chapter, however, we are only concerned with voluntary turnover and its possible causes." (Ch6)

> "The cost of employee turnover can be substantial and has been projected at 93–200 per cent of each single leaver's salary depending on their skill, level of responsibility and how difficult it is to replace them (Griffeth and Hom, 2001)." (Ch6)

> "Survival analysis is extremely helpful when really trying to dig underneath the surface and understand general patterns and trends of employee turnover." (Ch6)

## 实践含义

1. **多层级分析设计** — 离职分析应在个体层（谁最可能离职？）和团队层（哪些团队离职率最高？）同时进行，两种分析回答不同的问题，相互补充。

2. **生存时间优于离职率** — 简单离职率掩盖了谁在什么时候离职的关键信息。生存分析揭示"哪个群体在什么时候离开"，能更精准定位干预时机（如新员工入职 6 个月内和 20 年资的资深员工是两个关键风险期）。

3. **预测概率驱动干预分配** — 逻辑回归可为每位员工生成离职概率评分（0-1），识别高风险个体并针对性干预，取代"一刀切"的保留策略。

4. **成本建模是立项前提** — 统计分析的发现必须转化为财务影响估算才能说服管理层投入资源。Ch10 的案例展示了从回归系数 Δ 到全组织年节约额的完整换算路径。

## 常见误区

| 误区 | 澄清 |
|:----|:-----|
| "离职预测模型准确率 90% 以上才可用" | 离职预测本质上是低基率问题（离职率通常 5%-15%），模型即使预测精度不高，识别出的风险因素和优势比依然为管理行动提供有价值的优先顺序参考 |
| "生存分析只适用于医学研究" | 生存分析最初用于医学（死亡分析），但其方法对任何时间至事件数据都适用。HR 场景中的离职、晋升、培训完成时间等均是典型的生存分析应用 |
| "高离职成本就意味着要降低离职率" | 并非所有离职都不好。适度离职可淘汰低绩效者、引入新鲜血液。分析的目标是区分"功能型离职"（优秀员工离开）和"非功能型离职"（低绩效者离开），针对性干预 |

## 关联概念

- `[[people-analytics.md]]` — 离职预测是预测性 HR 分析最成熟的应用场景之一，全书的预测建模框架以离职为典型案例
- `[[statistical-methods-for-hr.md]]` — 离职分析使用的逻辑回归、生存分析、卡方检验均来源于统计方法框架
- `[[hr-analytics-ethics.md]]` — 离职概率评分涉及员工隐私和标签化风险，需要伦理框架约束使用方式
- `[[hrm-and-performance.md]]` — 离职和绩效是 HR 分析的两个核心结果变量，Ch7 的绩效预测与 Ch6 的离职预测构成互补
- `[[selection.md]]` — Ch8 的选拔验证延伸到预测新员工离职，展示了选拔数据在离职预测中的应用

## 关联案例

- 暂未提取

## 参考文献

- Edwards, Edwards & Jang (2024). Predictive HR Analytics: Mastering the HR Metric, 3rd Edition. Kogan Page, Ch3, Ch6, Ch10.
- Cascio & Boudreau (2022). Investing in People: Financial Impact of Human Resource Initiatives, 2nd Edition. Society for Human Resource Management, Ch4.