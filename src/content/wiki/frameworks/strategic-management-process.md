---
type: framework
title: 战略管理流程 (Strategic Management Process)
aliases:
  - Strategic Management Process
  - 战略管理流程
description: Barney 提出的从使命到竞争优势的六步循环框架——帮助企业系统性地制定和选择能产生竞争优势的战略
domains:
  - strategy
tags:
  - strategy
  - strategic-management
  - Barney
sources:
  - "Barney, J.B. & Hesterly, W.S. (2012). Strategic Management and Competitive Advantage (4e). Pearson. Ch1."
source_lines: [960, 1500]
status: draft
created: 2026-07-05
updated: 2026-07-05
prerequisites:
  - "strategy-theory-barney"
leads_to:
  - "rbv-framework"
  - "five-forces-framework"
related_concepts:
  - "[[wiki/concepts/competitive-advantage-barney.md]]"
  - "[[wiki/concepts/emergent-strategy.md]]"
  - "[[wiki/concepts/strategy-theory-barney.md]]"
related_frameworks:
  - "[[wiki/frameworks/rbv-framework.md]]"
  - "[[wiki/frameworks/five-forces-framework.md]]"
  - "[[wiki/frameworks/corporate-strategy.md]]"
---
# 战略管理流程 (Strategic Management Process)

## 书中定义(原文)

Barney 提出的战略管理流程是一套增加企业选择能产生竞争优势的"好战略"概率的系统性分析与决策序列——包含使命、目标、外部和内部分析、战略选择、战略实施和竞争优势六个步骤。

## 框架全景

```mermaid
graph TD
    M[Mission 使命] --> O[Objectives 目标]
    O --> EA[External Analysis 外部环境分析]
    O --> IA[Internal Analysis 内部能力分析]
    EA --> SC[Strategic Choice 战略选择]
    IA --> SC
    SC --> SI[Strategy Implementation 战略实施]
    SI --> CA[Competitive Advantage 竞争优势]
    CA -.->|反馈| M
```

## 核心构成要素

### 1. 使命 (Mission)

企业的长期目的。使命定义了企业存在的理由，为所有后续决策提供方向。使命的质量差异巨大：
- **帮助绩效的使命**：如强生 (J&J) 的信条，将责任排序为"客户 > 员工 > 社区 > 股东"，为决策提供道德和战略锚点
- **损害绩效的使命**：如 Ben & Jerry's 早期基于反文化价值观的薪酬政策（限制最高薪酬为最低薪酬的固定倍数），导致吸引管理人才的困难
- **无影响的使命**：如 Enron 的价值观声明（在欺诈行为的同时发表诚信声明），仅停留在纸面上

### 2. 目标 (Objectives)

将使命转化为具体的、可衡量的指标。高质量目标与使命元素紧密关联，且容易随时间跟踪。

> Whereas a firm's mission is a broad statement of its purpose and values, its objectives are specific measurable targets a firm can use to evaluate the extent to which it is realizing its mission.
> — Barney & Hesterly (2012), Ch1

### 3. 外部环境分析 (External Analysis)

识别竞争环境中的关键威胁和机会，检查竞争如何演变及其对威胁和机会的影响。核心工具是 Porter 的五力框架和 General Environment 分析。在 Barney 框架中，外部环境分析为内部 VRIO 分析设定情境——外部机会和威胁界定了"价值"的参照系。

### 4. 内部能力分析 (Internal Analysis)

识别组织的优势和劣势，理解哪些资源和能力是竞争优势的潜在来源。核心工具是 VRIO 框架。内部分析关注资源异质性和不可流动性——即什么使企业与众不同且难以复制。

### 5. 战略选择 (Strategic Choice)

在完成外部和内部分析后，企业选择其"关于如何获得竞争优势的理论"。战略选择分为两个层面：
- **业务层战略**：在单一市场或行业中竞争（成本领先、产品差异化）
- **公司层战略**：在多个市场或行业中运营（垂直整合、多元化、战略联盟、并购、国际化）

### 6. 战略实施 (Strategy Implementation)

将选定的战略通过组织政策与实践落地。三个关键实施杠杆：
- **正式组织结构**：职能结构 (U-form) 或多部门结构 (M-form)
- **管理控制系统**：预算、绩效评估、监督机制
- **薪酬政策**：激励结构引导行为与战略一致

### 7. 竞争优势 (Competitive Advantage)

战略管理流程的终点——企业是否创造了比竞争对手更多的经济价值。通过会计衡量（ROA、ROE 等）或经济衡量（投资回报率 vs WACC）来评估。

## 工作原理

流程是迭代而非线性的一次性活动。竞争优势的结果反馈到使命和目标的调整——如果战略未能产生优势，企业需要重新审视其"理论"。涌现战略可以在这个循环的任何节点介入，修改或补充意图战略。

六个步骤之间存在逻辑依赖：使命设定方向，目标使其可量化，外部分析识别机会和威胁，内部分析评估抓住机会的能力，战略选择基于两者的匹配，实施确保选择被正确执行。

## 适用条件

1. 适用于需要在竞争环境中获得和维持竞争优势的营利性企业
2. 假设环境具有足够的不确定性，需要系统分析而非纯粹直觉决策
3. 要求企业基本了解其外部环境和内部资源状况
4. 最适合存在多种战略选择的情境——当只有一个可行的战略选择时，分析的价值降低

## 局限性

1. **线性表述的误导**：流程被呈现为线性序列，但实际战略制定是混乱的、迭代的、涉及回环的。Barney 通过涌现战略的概念承认了这一点，但框架的表述本身可能鼓励过度结构化的思维。
2. **分析≠决策**：好的分析不一定导致好的决策。分析质量受限于信息质量、认知偏见和组织政治。Barney 将战略定义为"理论"强调了其作为假设的本质，但流程的正式性可能产生确定性的假象。

## 支撑概念

- [[wiki/concepts/strategy-theory-barney.md|Strategy as Theory]] — 战略管理流程的目标是制定关于竞争优势的"理论"
- [[wiki/concepts/emergent-strategy.md|Emergent Strategy]] — 流程的意图部分可能被涌现战略修改或取代
- [[wiki/concepts/competitive-advantage-barney.md|Competitive Advantage]] — 流程的因变量和评估标准

## 关联框架

- [[wiki/frameworks/rbv-framework.md|RBV/VRIO Framework]] — 步骤 4（内部分析）的核心工具
- [[wiki/frameworks/five-forces-framework.md|Five Forces Framework]] — 步骤 3（外部分析）的核心工具

## 常见误区

- **误区：跳过步骤**: 为了快速行动，跳过环境分析或资源评估，导致战略不切实际。
- **误区：精英独断**: 仅高层参与战略制定，忽视中层和员工见解，执行时阻力大。
- **误区：混淆竞争优势**: 将运营效率当作竞争力，未识别真正可持续的独特优势。
- **误区：缺乏迭代**: 一年一次规划，不随市场反馈调整，战略过时和僵化。


## 实践含义

在战略形成与执行环节中，HR可将Barney的六步模型用作年度战略复盘的结构化流程。第一步（明确使命与目标）需要HR参与公司愿景讨论，确保人才价值观嵌入；第二步（内部分析）中，HR应贡献核心人才库与组织能力评估；第三步（外部分析）关注劳动力市场与人才竞争态势；第四步（战略选择）时，HR提供人员配置与能力发展的可行性意见；第五步（战略实施）需HR将资源（预算、人力）与战略解码至绩效目标；第六步（评估）则通过HR指标（如关键岗位任职率）反馈竞争优势。

在实际操作中，HR需为每个步骤设计对接工具。例如，在第二步使用"战略能力扫描"（识别支撑战略的关键人才差距）；第五步运用"目标级联法"将战略分解到个人。此外，HR应作为战略管理流程的协调者之一，组织跨部门战略共识工作坊（如用SWOT输出到行动），并且定期评估HR举措本身是否适配当前的战略阶段（如成长 vs 成熟阶段）。确保HR不是被动参与，而是战略共创的核心驱动。

## 参考文献
- Barney, J.B. & Hesterly, W.S. (2012). Strategic Management and Competitive Advantage (4e). Pearson. Ch1.
