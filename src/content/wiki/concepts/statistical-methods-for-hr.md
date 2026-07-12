---
type: concept
title: HR 统计分析方法 (Statistical Methods for HR)
aliases:
  - HR统计方法
  - 统计测试选择
  - 数据类型分类
  - 统计显著性
  - Effect Size
  - 变量测量水平
description: Edwards 等提出的HR场景下统计测试的系统性选择框架,涵盖数据类型分类, 测试选择矩阵, 统计显著性和效应量
domains:
  - hr-analytics
tags:
  - 统计
  - 数据
  - 量化分析
  - 测试选择
sources:
  - "Edwards, Edwards & Jang, Predictive HR Analytics 3e, Ch3"
  - "Spector, I-O Psychology 7e, Ch2"
status: draft
created: 2026-07-03
updated: 2026-07-05
related_concepts:
  - "[[wiki/concepts/people-analytics.md]]"
  - "[[wiki/concepts/evidence-based-hrm.md]]"
  - "[[wiki/concepts/reliability-and-validity.md]]"
  - "[[wiki/concepts/turnover-analytics.md]]"
  - "[[wiki/concepts/hr-analytics-ethics.md]]"
  - "[[wiki/concepts/hrm-and-performance.md]]"
  - "[[wiki/concepts/selection.md]]"
---
# HR 统计分析方法 (Statistical Methods for HR)

## 共识定义

> "You could think of this chapter as your analytic compass."
>
> "Understanding the different techniques will allow you to conduct more meaningful analysis, using statistics to uncover what is really going on and predict what is likely to occur in the future."
>
> — Edwards, Edwards & Jang, Predictive HR Analytics 3e, Ch3

## 完整定义

HR 统计分析方法是指将统计学原理和推断性分析技术系统应用于人力资源管理数据的完整方法论体系。其核心价值在于超越简单的描述性报告（"snapshot of what is occurring"），通过统计推断揭示数据背后的因果关系模式并进行预测。Edwards 等（2024）将全书 Ch3 定位为分析指南针（"analytic compass"），覆盖 HR 分析师 95% 日常需求的分析工具集。

## 核心逻辑与机制

### 统计推断的基本逻辑

> "The basic idea behind statistical significance is linked to hypotheses testing. This simply involves us developing a 'research hypothesis' and what is called a 'null hypothesis'. To test the research hypothesis we carry out particular statistical analysis on the associated data and obtain a test statistic. The test statistic then tells us whether a particular pattern of results (which may support the research hypothesis) can be relied upon and if it is robust enough for us to make various assumptions about what is going on in our population."
>
> — Edwards, Edwards & Jang, Predictive HR Analytics 3e, Ch3

统计推断通过"研究假设 vs 零假设"的对立框架运作。分析师提出研究假设（如"员工敬业度影响离职率"），然后设立零假设（"敬业度与离职率无关"），通过统计检验获得 p 值。如果 p<0.05（即结果因随机性发生的概率低于 5%），则拒绝零假设，支持研究假设。这一 95% 置信水平的标准是长期以来的学科惯例（"This 95 per cent cut-off for significance is a long-standing convention"）。

### 数据类型四层次框架

| 类型 | 子类型 | HR 示例 | 统计处理 |
|:----|:-------|:--------|:---------|
| **Categorical (分类变量)** | Binary（二值） | 离职/在职；参加过培训/否 | 频数表、卡方检验、逻辑回归 |
| | Nominal（名义） | 部门（HR/财务/销售…）；国家 | 频数表、卡方、ANOVA |
| | Ordinal（有序） | 角色级别；满意度量表 | 可用非参数检验或视为连续 |
| **Continuous (连续变量)** | Interval（等距） | Likert 量表得分 | t检验、ANOVA、回归、相关 |
| | Ratio（等比） | 薪资、任职年限、缺勤天数 | t检验、ANOVA、回归、相关 |

> "If the data values describe different categories of something that has no particular order, for example eye colour... then we would say that the data is nominal. If the data values describe different categories of something that does have an order, for example, salary band... we would call the data 'ordinal'."
>
> — Edwards, Edwards & Jang, Predictive HR Analytics 3e, Ch2

### 统计测试选择矩阵（Table 3.4）

| 因变量类型 | IV = 1 个二分类 | IV = 1 个多分类 | IV = 多个（含连续） |
|:----------|:----------------|:-----------------|:-------------------|
| **连续** | 独立样本 t-test | 单因素 ANOVA + 事后检验 | 多元线性回归 |
| **二值** | 卡方检验 | 卡方检验 | 二元逻辑回归 |
| **有序** | Mann-Whitney | Kruskal-Wallis | 序数回归 |
| **时间至事件** | Kaplan-Meier | Kaplan-Meier | Cox 回归/生存分析 |

面板（同一批人多次追踪）场景使用配对 t-test（2 时点）或重复测量 ANOVA（≥3 时点），含组间因素时使用混合 ANOVA（within-and-between ANOVA）。

> "Table 3.4 (Statistical tests by data type, page 72)... gives a brief summary of what to use (note that the list is confined to the subset of tools we use in the case studies in this book, which we believe would meet the need in 95 per cent of the analysis that HR analytics professionals will need to run)."
>
> — Edwards, Edwards & Jang, Predictive HR Analytics 3e, Ch3

### 模型拟合关键指标

| 指标 | 适用方法 | 含义 |
|:----|:--------|:-----|
| **R² (Multiple R²)** | 线性回归 | 自变量能解释因变量变异的百分比（0-1） |
| **Nagelkerke R²** | 逻辑回归 | 逻辑回归的伪 R²，解释同上 |
| **Beta (标准化系数)** | 多元回归 | 各预测变量的相对重要性比较 |
| **Exp(B) (优势比)** | 逻辑回归 | 自变量一个单位变化导致"事件发生"的几率倍数变化 |
| **Model Chi-square** | 逻辑回归 | 模型整体显著性的检验 |
| **Cronbach's alpha** | 信度分析 | 量表内部一致性（>0.7 = 可接受） |

## 关键引用

> "The chi-square test compares the frequencies that you actually observed in particular conditions with the frequencies you would expect to get if there were absolutely no relationship between the two variables." (Ch3)

> "Multiple linear regression analysis is a straightforward procedure by which we collect data about our dependent variable and our independent variables... We then analyse the data in order to obtain evidence for which of the independent variables could be having a significant impact on the dependent variable." (Ch3)

> "The multiple R² is very important in our multiple regression analysis. It is an indicator of the total amount of variance in our dependent variable that can be accounted for by its shared relationship with all independent variables in the model." (Ch3)

## 实践含义

1. **方法论基础** — 任何 HR 分析团队在启动预测性项目前，应确保团队成员掌握数据类型分类和测试选择矩阵。错误的测试选择会导致错误的业务结论。

2. **"95% 够用"原则** — Table 3.4 覆盖的工具集可以满足 HR 分析日常需求的 95%。团队无需掌握全部高级技术（如结构方程模型、机器学习），而应优先精通回归系列（线性+逻辑）、t 检验和 ANOVA。

3. **效应量优先于显著性** — 在大样本场景下（如万人员工数据），p<0.05 可能因极小效应量而出现。应同时报告 R² 或 Cohen's d，以判断结果的实际业务意义而非仅统计意义。

4. **SPSS 工作流嵌入** — 本书所有案例均使用 SPSS 逐步演示操作流程。团队应建立标准化的 SPSS/R 分析 SOP，确保分析的可复现性和审计可追性。

## 常见误区

| 误区 | 澄清 |
|:----|:-----|
| "p<0.05 意味着结果很重要" | p 值仅衡量随机发生的概率，不代表效应量大小。大样本下微小差异也可能 p<0.05，需结合效应量判断业务意义 |
| "有序数据可以直接当连续数据用" | 技术上可行但需谨慎：当有序数据类别较多（≥5）时近似合理，但二值或三分类应使用非参数检验或序数回归 |
| "回归显著即因果关系成立" | 回归仅揭示关联关系（association），非因果关系（causation）。本书多处强调"possible causal factors"，因果推断需要实验设计或纵向数据支持 |

## 关联概念

- `[[people-analytics.md]]` — 统计方法是 People Analytics 的技术内核，所有分析活动都建立在测试选择和模型构建上
- `[[reliability-and-validity.md]]` — 信度和效度是统计分析的质检环节，EFA 和 Cronbach's alpha 直接嵌入本框架
- `[[turnover-analytics.md]]` — 离职预测使用逻辑回归和生存分析，是统计方法矩阵在离职场景的应用案例
- `[[evidence-based-hrm.md]]` — 循证决策依赖来自统计模型的可信证据，统计方法的正确使用是证据质量的基础保障
- `[[hrm-and-performance.md]]` — 绩效预测中使用多元回归和步进回归，体现了统计方法在组织绩效分析中的核心位置
- `[[selection.md]]` — 选拔验证中使用回归预测未来绩效，是统计方法在招聘分析中的直接应用

## 多书视角——Spector（2017）：元分析与中介/调节效应

Spector 在 I-O Psychology Ch2 中补充了 Edwards 等未深入覆盖的两个关键统计概念——**元分析（Meta-Analysis）** 和 **中介/调节变量（Mediator & Moderator）**。

### 元分析

> "Meta-analysis is a statistical procedure that allows researchers to combine the results of a number of studies to come to an overall conclusion about a relationship."
> — Spector, I-O Psychology 7e, Ch2

元分析在 I-O 领域被广泛用于整合多项独立研究的结果，得出关于变量关系的整体结论。它是循证 I-O 实践最重要的证据来源之一。与单次研究的 p 值不同，元分析通过计算效应量的加权平均值，提供更稳健的推断基础。

### 中介变量（Mediator）与调节变量（Moderator）

Spector 明确区分了这两个经常被混淆的概念：

- **中介变量**解释自变量**如何**影响因变量（机制/过程变量）：X → M → Y
  - 示例：培训（X）通过提升自我效能感（M）来提高绩效（Y）
  - 统计分析：满足 Baron & Kenny 三步法或 Sobel test

- **调节变量**改变自变量-因变量关系的**强度或方向**（情境/条件变量）：
  - 示例：目标难度-绩效关系受员工能力水平的调节（能力强的人从高目标中获益更多，能力弱的人可能因过高目标而表现更差）
  - 统计分析：交互项检验（X×Z → Y）

> "A mediator is a variable that is intermediate in the causal chain between an independent and dependent variable... A moderator is a variable that affects the relationship between two other variables. It changes the nature of the relationship depending on the level of the moderator."
> — Spector, I-O Psychology 7e, Ch2

这一区分的实践含义：HR 分析师在设计研究时应预先区分——是寻找机制（中介）还是识别边界条件（调节），两种分析路径对应不同的统计方法和业务结论。

## 关联案例

- 暂未提取

## 参考文献

- Edwards, Edwards & Jang (2024). Predictive HR Analytics: Mastering the HR Metric, 3rd Edition. Kogan Page, Ch2-Ch3.
- Spector, P. E. (2017). *Industrial and Organizational Psychology: Research and Practice* (7th ed.). Wiley, Ch2.