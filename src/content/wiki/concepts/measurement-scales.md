---
type: concept
title: 测量尺度 (Measurement Scales)
aliases:
  - Levels of Measurement
  - 测量层级
  - Nominal Ordinal Interval Ratio
  - 定类定序定距定比
description: 将数字赋予对象属性的四层精度递进体系——定类, 定序, 定距, 定比——决定了一个指标的信息承载量和可执行的决策范围
domains:
  - hr-analytics
  - measurement
tags:
  - 测量
  - 数据
  - HR分析
  - 指标设计
sources:
  - 'Becker, Huselid & Ulrich (2001): Chapter 5'
source_lines:
  - 3710
  - 3745
status: draft
created: 2026-07-05
updated: 2026-07-05
related_concepts:
  - "[[wiki/concepts/hr-deliverables.md]]"
  - "[[wiki/concepts/people-analytics.md]]"
  - "[[wiki/concepts/reliability-and-validity.md]]"
related_frameworks:
  - "[[wiki/frameworks/hr-scorecard.md]]"
---
# 测量尺度 (Measurement Scales)

## 书中定义(原文)

测量尺度是将数字赋予对象属性的四层精度递进体系，从仅能分类的定类尺度到具有绝对零点的定比尺度，决定了指标的信息承载量和可执行的决策范围。

## 完整定义

Becker, Huselid & Ulrich 在《HR Scorecard》Ch5 中，将测量定义为"基于一套规则将数字赋予对象的属性"。数字表示之所以重要，是因为决策通常围绕"量"展开——但并非所有数字都携带同等级别的信息。

测量尺度的核心问题是：**这个数字能告诉我们多少信息？** HR 专业人员经常使用数字（员工满意度 3.5 分、离职率 15%），但如果不知道这些数字属于哪种尺度，就无法判断可以对这些数字执行什么操作，也无法评估其作为决策依据的充分性。

> "Typically, measurement is defined as the assignment of numbers to properties (or characteristics) of objects based on a set of rules. Numerical representation is important, because often we are interested in quantities. But, we are interested in quantities that have meaning."
>
> — Becker, Huselid & Ulrich, The HR Scorecard, Ch5

## 核心逻辑/机制

### 四层尺度的递进关系

测量尺度从低到高依次为：定类 (Nominal) → 定序 (Ordinal) → 定距 (Interval) → 定比 (Ratio)。每一层级在前一层级的基础上增加新的信息属性。HR 专业人员需要理解这一递进关系，以判断当前指标适合哪种分析，以及如何提升指标的精度。

### 1. 定类尺度 (Nominal)

定类尺度是最低层级的测量。它仅表示差异或分类，不携带任何关于"量"的信息。

> "Nominal measures are the lowest level of measurement and tell us nothing about quantity of a particular attribute. They simply indicate differences or categorizations across certain properties."

**HR 示例**：按性别分类员工——仅能区分"男"和"女"，不能说一个类别比另一个"更多"。标签数字（如"类别1""类别2"）仅用于计数，不能执行加减运算。

在 HR 中，定类尺度主要用于合规活动（如 EEO 政策遵守），对衡量 HR 作为战略资产几乎没有价值。

### 2. 定序尺度 (Ordinal)

定序尺度提供了对"量"的初步测量——但敏感度最低。它本质上是**排序评估**。

> "Ordinal measures represent the next level up of measurement. They provide the first, but least-sensitive, measure of quantity. Think of ordinal measures most easily as rank-order assessments."

定序尺度的核心特征：知道 A 优于 B，B 优于 C，因此 A 也优于 C——但不知道 A 比 B 好多少，也不知道 B-C 的差距与 A-B 的差距是否相同。

**HR 示例**：绩效评估中的"良好/更好/最佳"排名，晋升推荐中的"第一候选人优于其余"——知道谁排第一，但不知道领先幅度。

### 3. 定距尺度 (Interval)

定距尺度在定序基础上增加了**等距假设**——标度上相邻点之间的距离相。

> "Interval measures are an improvement beyond ordinal measures because they let us assume that the interval between scores is equal."

**HR 示例**：市场份额从 34% 变为 35% 的增量，与从 67% 变为 68% 的增量，对应同样数量的客户——这是定距/定比尺度。最常见的纯定距尺度是 Likert 量表（1="强烈同意"，5="强烈不同意"）。

定距尺度的局限：没有真正的零点。"0 分"并不表示该属性完全不存在。

### 4. 定比尺度 (Ratio)

定比尺度在定距基础上增加了**真正的零点**，使得两个值之间可以进行有意义的比例比较。

> "Ratio measures have an important advantage over interval scales, because they have a true zero point. This point of reference lets you make meaningful comparisons between two values."

**HR 示例**：离职率（0% 意味着无人离职）、人均销售额（$0 意味着无销售）、招聘周期（0 天理论上不存在但可作为极限参考）。这些指标以百分比、美元、天数等有内在单位的量表示，具有天然的管理价值。

### 尺度层级与管理价值的对应关系

| 尺度 | 信息量 | HR 典型用途 | 管理决策价值 |
|:-----|:------|:-----------|:-----------|
| 定类 | 仅分类 | EEO 合规计数 | 极低 |
| 定序 | 可排序，无间距 | 绩效排名、晋升推荐 | 有限 |
| 定距 | 等间距，无真零 | 满意度量表、能力评分 | 中等 |
| 定比 | 有真零点，可比 | 离职率、人均收入、成本 | 最高 |

### 为什么尺度层级对 HR 计分卡至关重要

Becker, Huselid & Ulrich 强调，将 HR 指标从定类/定序提升到定距/定比层级，是 HR 从"可做事"（doables）转向"交付物"（deliverables）的技术前提。一个以定比尺度表达的 HR 指标（如"关键人才离职率从 30% 降至 15%"）可以直接转化为财务影响（如 NPV $7.46M），而定序尺度（如"员工满意度排名行业前 20%"）则无法直接推导管理行动的 ROI。

> "To have managerial value, the measure must be expressed in numerical units that have inherent performance significance (such as dollars). Barring that, we have to be able to translate the measure into performance-relevant units."

## 关键引用

> "Good measurement requires an understanding of and expertise in measuring both levels and relationships. Too many HR managers under pressure to demonstrate the HR-firm performance relationship rely on levels of HR outcomes as proxies for measures of that relationship."
>
> — Becker, Huselid & Ulrich, The HR Scorecard, Ch5

> "Evidence of a strong relationship between A and B is worthless if the measures of A and B themselves are worthless."
>
> — Becker, Huselid & Ulrich, The HR Scorecard, Ch5

> "The measurement process is not an end in itself. It has value only if its results provide meaningful input into subsequent decisions."
>
> — Becker, Huselid & Ulrich, The HR Scorecard, Ch5

## 实践含义

**对 HR 分析从业者**：在设计指标体系时，首先评估每个候选指标属于哪个尺度层级。如果关键决策需要用 ROI 来论证 HR 投资的价值，那么定类或定序尺度的指标必须被提升——要么找到其与定比尺度结果（如收入、成本）之间的量化关系，要么直接使用定比尺度指标。

**对 HR 业务伙伴**：当向业务领导呈现 HR 数据时，优先使用定比尺度指标（如"高潜人才离职成本 $6.66M"），而非定序尺度（如"员工满意度高于行业平均"）。前者直接进入管理层的决策语言（财务数字），后者则需要额外的翻译步骤——而翻译的准确性和说服力往往取决于听者的信任而非数据的质量。

**对 HR 系统设计者**：Sears 的案例提供了一个关键教训：Sears 将 70 个问题的员工调查提炼为 10 个问题，并追溯到具体的财务影响（5 分员工态度提升 → 1.3 分客户满意度提升 → 0.5% 收入增长）。要在组织中实现类似的转化，需要在系统设计阶段就将定比尺度的业务结果指标嵌入 HR 指标的收集流程中。

## 常见误区

**误区 1："数字就是数字，只要能数出来就行。"**
澄清：定类尺度（如"培训课程类别 A/B/C"）的数字仅作为标签使用，不能进行加减乘除运算。将定类数字当作定比数字处理（如计算平均值）会导致无意义的结论。

**误区 2："Likert 5 分制量表是定比尺度。"**
澄清：Likert 量表通常是定距尺度（缺少真正的零点），甚至在某些情况下更接近定序尺度（当受访者之间的主观间距不一致时）。不应假设 4.0 分是 2.0 分的"两倍好"。

**误区 3："标杆对比能解决尺度层级不够的问题。"**
澄清：Becker, Huselid & Ulrich 明确指出，标杆管理在 HR 战略指标上的应用是"misguided at best and counterproductive at worst"——因为不同公司的战略执行过程不同，同一指标在不同公司中与绩效的关系也不同。标杆对比只能给"比同行好/差"的序数信息，不能提供管理行动所需的因果量化信息。

## 关联概念

- [[wiki/concepts/people-analytics.md|People Analytics]] — 测量尺度是分析方法的底层基础，不同的尺度决定了可用的统计方法
- [[wiki/concepts/hr-deliverables.md|HR Deliverables]] — HR 交付物的量化需要定比尺度的指标来建立从 HR 到财务的因果链
- [[wiki/concepts/reliability-and-validity.md|Reliability and Validity]] — 效度问题本质上是构念与尺度之间的对齐问题（contamination/deficiency）

## 关联框架

- [[wiki/frameworks/hr-scorecard.md|HR Scorecard]] — 计分卡的四维度结构中，HR 效率维度主要使用定比尺度（成本/时间），而 HR 交付物和 HPWS 维度常常停留在定类/定序尺度——提升这些维度的尺度层级是计分卡成熟度的标志

## 书中案例

- 暂未提取（待从原书补充）

## 参考文献
- Becker, Huselid & Ulrich (2001): Chapter 5