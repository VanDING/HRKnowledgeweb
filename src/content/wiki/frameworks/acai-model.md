---
type: framework
id: acai-model
title: ACAI 劳动力分析运营模型
aliases:
- ACAI Model
- Ask Collect Analyze Influence
- Workforce Analytics Capability
- 劳动力分析能力框架
- ACAI 框架
description: Huselid 提出的劳动力分析运营模型——Ask(问), Collect(采集), Analyze(分析), Influence(影响),将劳动力分析从工具转化为战略能力
domains:
- hr-analytics
- strategy
- global
tags:
- 劳动力分析
- 分析能力
- ACAI
- HR 度量
- 决策架构
sources:
- Nyberg, Ulrich et al., The Age of HR, 2026, Ch22
source_lines:
- 3340
- 3369
status: draft
created: 2026-07-03
updated: 2026-07-08
has_failure_modes: true
related_concepts:
- "[[wiki/concepts/people-analytics.md]]"
- "[[wiki/concepts/ai-and-hr.md]]"
- "[[wiki/concepts/evidence-based-hrm.md]]"
- "[[wiki/concepts/evidence-based-hr.md]]"
related_frameworks:
- "[[wiki/frameworks/hr-scorecard.md]]"
- "[[wiki/frameworks/hrm-value-chain.md]]"
- "[[wiki/frameworks/esia-framework.md]]"
- "[[wiki/frameworks/ai-tripartite-governance.md]]"
---
# ACAI 劳动力分析运营模型

## 书中定义（原文）

> "We proposed three linked moves for leaders (both HR and Line) who wanted to improve strategy execution through the workforce: (1) identify the strategic work necessary to execute strategy; (2) build differentiated workforce systems that enable that work; and (3) design measurement systems that connect workforce investments to business outcomes and reinforce accountability."

> "The biggest change since 2015 is organizational, not methodological. Today, many firms have workforce analytics functions, but too many remain detached from strategy, insufficiently differentiated, and weak at influencing decisions."

## 背景

Huselid 在 2015 年首次提出将 HR 测量升级为**劳动力分析战略学科**。十年后，他更新了这一框架，核心发现是：**采用分析工具相对容易，但建立可重复的决策系统则困难得多**。

关键区分：在"做分析"（doing analytics）和"建立决策系统"（building a decision system）之间——前者是技术挑战，后者是组织能力挑战。

## ACAI 四步模型

```
                    ┌─────────────────────────────────┐
                    │       1. ASK（问）               │
                    │   以战略问题为起点               │
                    │   而非可用数据                   │
                    └──────────────┬──────────────────┘
                                  │
                                  ▼
                    ┌─────────────────────────────────┐
                    │       2. COLLECT（采集）         │
                    │   需要的数据 vs 已有的数据       │
                    │   设计：统一 vs 本地化           │
                    └──────────────┬──────────────────┘
                                  │
                                  ▼
                    ┌─────────────────────────────────┐
                    │       3. ANALYZE（分析）         │
                    │   理论驱动的因果推断             │
                    │   方法服从于问题                 │
                    └──────────────┬──────────────────┘
                                  │
                                  ▼
                    ┌─────────────────────────────────┐
                    │       4. INFLUENCE（影响）       │
                    │   采纳+问责=分析的最终价值       │
                    │   须在设计阶段就嵌入             │
                    └─────────────────────────────────┘
```

### Step 1: Ask（问）— 以战略探究为先

> "If leaders cannot specify which work and roles matter most, they cannot credibly prioritize analytic attention, data integration investments, or leadership focus."

**核心原则**：没有测量决策语境的指标不应被生产。

要求高层领导阐明一小套问题——如果通过数据回答这些问题，将实质性改进劳动力决策。示例：
- 我们最具战略性的岗位上绩效分布如何？
- 哪些能力预测这些岗位的成功？
- 我们的人才管道与未来需求相比如何？
- 哪些劳动力干预对业务结果具有最大的因果影响？

**常见失败模式**：跳过 Ask 步骤的组织必然会测量容易测量的内容，而非重要的内容。

### Step 2: Collect（采集）— 从"已有的数据"到"需要的数据"

问题明确后，组织必须收集针对这些问题的数据。**更多数据不一定更好**— 相关性和质量比数量更重要。

**MNC 的特殊挑战**：在跨国企业中，"高绩效者"可能在一个国家由客观指标定义，在另一个国家由同行排名定义，在第三个国家由经理判断定义。Collect 是设计决策——确定哪些在全球标准化、哪些本地适配、哪些保障措施维持信任。

### Step 3: Analyze（分析）— 方法服务于问题，以理论为基础

> "Simple methods applied rigorously often outperform complex methods applied poorly."

**原则**：
- 方法选择应遵循战略问题，而非反向
- 理论帮助区分相关性和因果性
- 分析目标是关于劳动力投资如何随时间转化为结果的**可信推断**
- 分析专业人员必须将技术发现转化为可操作的洞见，并在不破坏信心的情况下沟通不确定性

### Step 4: Influence（影响）— 采纳与问责是分析的一部分

> "Influence is the biggest separator between high-maturity and low-maturity analytics efforts."

数据驱动的洞见如果未能塑造管理决策和组织行为，则几乎没有价值。影响必须从系统设计阶段就嵌入。

**实现机制**：
- 决策权（谁有权基于数据做决定）
- 审查节奏（季度人才评审→"迫使"行动的周期）
- 激励结构（将劳动力结果与绩效指标挂钩）
- 运营节奏（嵌入战略规划与预算流程）

## 跨国企业的四个精炼（MNC Lens）

| 精炼 | 含义 |
|:-----|:-----|
| **战略角色因地域而异** | "A 岗位"列表不是通用的；需一致的识别逻辑+本地语境应用 |
| **分析必须是迭代的** | ACAI 是循环流程：市场/技术变化 → 重新审视问题 → 精炼数据 → 新方法 |
| **文化是因果故事的一部分** | 同样的干预在不同文化语境中效果不同；分析需要本地校准 |
| **伦理与信任是一级设计需求** | 隐私→公平→透明嵌入每个 ACAI 步骤；以"隐私即设计"为原则 |

## 更新后的分析能力模型

2015 年需求：批判性因果思维、良好测量原理、估计关系、向业务领导沟通。

2025 年额外需求：
1. **治理即设计能力**（Governance-by-design）— 将隐私、公平、信任保障嵌入分析生命周期
2. **决策架构与变革能力** — 设计分析在何处及如何影响决策，使输出成为可信的行动指南

## 与 KB 其他框架的关系

| 框架 | 关系 |
|:-----|:-----|
| **LAMP（Cascio & Boudreau）** | LAMP 定义分析的四个要素（逻辑→分析→测量→流程）；ACAI 提供运营执行模型 |
| **Edwards 预测分析** | Edwards 聚焦统计方法（回归/机器学习等）；ACAI 聚焦如何将分析嵌入组织的系统 |
| **HR Scorecard** | Scorecard 定义测量什么；ACAI 定义如何使测量影响决策 |
| **Decision Architect（Ch44）** | Decision Architect 是使命；ACAI 是实现该使命的操作模型 |

## 常见失败模式

### 失败模式一：跳过 ASK 步骤——从数据出发而非从战略问题出发

- **表现**：分析团队因为"手头有离职数据"就分析离职率，而非先问"哪些关键角色的继任准备度不足"；组织不可避免地会测量容易测量的内容，而非重要的内容
- **后果**：产出大量"有趣但无用"的报告，分析投入被视为成本而非投资；没有 ASK 的分析只是数据报告，不是战略洞察
- **典型案例**：某银行零售业务转型失败——HR 仍在用服务导向的指标考核员工，忽略了新的销售战略需要的新能力（Becker HR Scorecard Ch2 案例）
- **避免方法**：在每个分析周期开始时确定 3-5 个战略性问题，只针对这些问题收集数据
- **来源**：Nyberg & Ulrich, The Age of HR, Ch22; Becker, Huselid & Ulrich, The HR Scorecard, Ch2

### 失败模式二：将分析产出等同于业务影响——忽视 INFLUENCE 步骤

- **表现**：衡量成功的标准是报告数量、仪表盘美观度或模型复杂度，而非分析是否改变了管理决策
- **后果**：高成熟度与低成熟度分析团队最大的区别在于是否具备 INFLUENCE 能力；一个无人采纳的复杂模型的价值低于一个被高管每周使用的简单模型
- **典型案例**：Wells Fargo OFS 识别了 HR 业绩驱动因素，但因未能就这些因素如何影响业务战略达成共识，最终未将其纳入正式计分卡（Becker HR Scorecard Ch2）
- **避免方法**：将分析成功标准从"产出了多少报告"转变为"影响了多少决策"；在分析设计阶段就嵌入影响机制
- **来源**：Nyberg & Ulrich, The Age of HR, Ch22（"Influence is the biggest separator between high-maturity and low-maturity analytics efforts"）

### 失败模式三：COLLECT 阶段缺乏聚焦——认为更多数据总是更好的

- **表现**：陷入数据收集竞赛，整合数十个数据源但无法回答任何一个战略问题
- **后果**：数据湖变成"数据沼泽"，分析团队被数据清洗占用了 80% 的时间
- **避免方法**：从 ASK 出发，只收集与战略问题直接相关的数据；相关性比数量更重要
- **来源**：Nyberg & Ulrich, The Age of HR, Ch22

## 实践含义

ACAI模型为HR的分析团队提供了从"做分析"到"建立决策系统"的升级路径。实践中，HR分析团队最常见的问题是跳过第一步"Ask"——直接从数据出发，导致产出大量无人关心的报告。HR应当转变工作方式：在每个分析周期开始时，与业务领导或CHRO确定3-5个战略性问题（如"哪些关键岗位的人才管道准备度不足？""高绩效者的离职驱动因素是什么？"），并只针对这些问题收集和分析数据。在Collect阶段，跨国企业需要设计全球标准指标与本地自定义指标的平衡方案，同时确保数据治理的信任（隐私、公平）。

Analyze阶段不需要炫技，Huselid强调"简单方法严格应用优于复杂方法错误应用"——HR应确保分析师具备因果推断思维（而非仅仅关联分析），并能区分相关性与因果性。然而，真正的瓶颈在Influence（影响）阶段：HR需要将分析结果嵌入决策架构，例如季度人才评审会议强制使用数据驱动的仪表盘、将劳动力指标与业务KPI挂钩（如将员工敬业度分数纳入业务单元绩效评估）、并为业务领导提供可操作的行动计划而非单纯的数据报告。HR分析团队的绩效考核应基于"有多少决策受到分析影响"，而非报告数量或模型复杂度。最后，治理即设计（Governance-by-design）是2025年后的新要求——HR需将隐私、公平和透明度从项目开始就内嵌，例如在采集员工数据前明确用途和保留期限，并通过伦理委员会审核分析项目。

## 参考文献
- Nyberg, A. J., & Ulrich, D. (2026). *The Age of HR: The Next Generation of Human Resource Management*. Wiley, Ch22.
