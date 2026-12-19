---
type: framework
title: 手段-目的层级(Means-End Hierarchy)
aliases:
  - Means-End Hierarchy
  - 手段-目的链条
  - 目标层级化
  - 目标分解
description: "Simon 提出的层级化目标框架——每层目标是下一层的手段, 上一层的目的；通过目标层级化,组织获得行为的一致性和整合性"
domains:
  - performance
  - strategy
  - hrm-foundation
tags:
  - goal
  - decision-making
  - organizational-design
  - strategy
  - rationality
sources:
  - "Simon(1947/1997): Chapter IV"
  - "March & Simon(1958): Organizations"
status: stable
created: 2026-07-04
updated: 2026-07-05
prerequisites:
  - "bounded-rationality"
leads_to:
  - "strategic-planning-process"
  - "performance-management"
  - "mbo"
  - "okr"
  - "strategy-map"
related_concepts:
  - "[[wiki/concepts/administrative-man.md]]"
  - "[[wiki/concepts/fact-value-distinction.md]]"
related_frameworks:
  - "[[wiki/frameworks/bounded-rationality.md]]"
  - "[[wiki/frameworks/modes-of-organizational-influence.md]]"
  - "[[wiki/frameworks/strategy-map.md]]"
  - "[[wiki/frameworks/hr-scorecard.md]]"
  - "[[wiki/frameworks/mbo.md]]"
related_cases:
  - "[[wiki/cases/battleship-composite-decision.md]]"
---
# 手段-目的层级（Means-End Hierarchy）

## 框架定位

目标按层级排列的组织逻辑——每层目标相对于下层是目的（end），相对于上层是手段（means），通过这一层级化结构，组织行为获得一致性和整合性。

## 框架全景

手段-目的层级是 Simon（1947）在《Administrative Behavior》ChIV 中提出的核心概念。它回答了一个根本性组织问题：**在一个由多成员、多目标组成的组织中，如何使每个人的行为朝着同一个方向？**

Simon 的答案是通过目标层级化：

```mermaid
graph TD
    M1[组织使命/终极价值] -->|目的| M2[战略目标]
    M2 -->|既是目的又是手段| M3[部门目标]
    M3 -->|既是目的又是手段| M4[团队目标]
    M4 -->|既是目的又是手段| M5[个人目标]
    M5 -->|既是目的又是手段| M6[具体行动]

    M6 -.->|手段服务于| M5
    M5 -.->|手段服务于| M4
    M4 -.->|手段服务于| M3
    M3 -.->|手段服务于| M2
    M2 -.->|手段服务于| M1

    style M1 fill:#e1f5fe
    style M6 fill:#f3e5f5
```

每一层级向下看是"手段"——如何做；向上看是"目的"——为什么做。这一双向关系是框架的核心机制。

## 核心构成要素

### 要素一：层级化结构（Hierarchical Structure）

> "Through the hierarchical structure of ends, behavior attains integration and consistency, for each member of a set of behavior alternatives is then weighed in terms of a comprehensive scale of values—the 'ultimate' ends."

每一层级为下层提供决策的前提（premises）。下层不需要重复思考"为什么"——只需要找到实现该层目标最有效的手段即可。

### 要素二：手段与目的的双向关系

每个节点的双重身份（既是手段又是目的）是框架的精髓。一个活动同时锚定两个方向：向上证明其存在的理由，向下规定执行的方法。**这一双向性使组织行为既保持方向一致性，又保持执行灵活性。**

### 要素三：层级递减的整合度（Progressive Disintegration）

Simon 特别警告：手段-目的层级在现实中很少是完整连接的链条。他描述道：

> "[It is] a tangled web or, more precisely, a disconnected collection of elements only weakly and incompletely tied together; and the integration of these elements becomes progressively weaker as the higher levels of the hierarchy—the more final ends—are reached."

这意味着：
- 高层目标越抽象，不同部门对它的理解差异越大
- 高层目标之间的冲突（如效率 vs 公平、创新 vs 合规）很少被明确解决
- 手段与目的之间往往缺乏明确的因果证据——我们不确定某个具体的 HR 举措是否真的实现了组织战略目标

### 要素四：决策前提的传递

层级化结构的核心功能不是"分配任务"，而是**传递决策前提**。上层确定价值判断（选择什么方向），下层根据这些前提进行事实判断（如何实现该方向）。这一区分直接对应 Simon 的事实-价值区分。

## 工作原理

手段-目的层级通过以下机制运作：

1. **前提预设**：上层设定决策前提，纳入下层的决策思考框架中
2. **搜索范围缩减**：清晰的层级目标缩小了下层搜索备选方案的范围——不是探索所有可能，而是探索"能实现该层目标"的方案
3. **一致性保证**：当下属做出的决策都以共同的高层目标为参照时，即使没有直接协调，决策也会趋向一致
4. **责任制基础**：每一层的目标实现情况成为对下层评价的依据，形成从顶层到底层的责任链条

这一框架构成了战略管理、绩效管理和组织设计中所有"目标分解"方法（从 MBO 到 OKR 再到平衡计分卡）的底层逻辑。

## 局限性

Simon 自己指出了手段-目的层级的三个关键局限：

1. **忽略比较维度**：仅关注特定手段能否达到特定目的，可能忽略了其他同样能达到同一目的的更好手段。"Confining attention to particular activities that serve the end in question may lead to a neglect of other possible activities that are also relevant to the end, but are not included in the limited set considered."

2. **手段的价值负载**：手段不是价值中立的。追求某个目的所使用的手段可能带来超出该目的的额外后果——正面（附带收益）或负面（副作用）。"Means themselves have value—both positive and negative—quite aside from their effectiveness in attaining the objective."

3. **时间维度冲突**：不同时间点的目的之间可能存在冲突——短期收益 vs 长期可持续性。层级结构本身无法自动解决这种时间维度上的冲突。

## 适用条件

- 组织目标可以被分解为清晰的层级结构
- 各层级之间存在可操作的因果联系
- 上层目标相对稳定，不需要频繁调整
- 组织规模达到需要多级协调的程度
- 成员对组织整体目标有一定程度的认同

## 支撑概念

- [[wiki/frameworks/bounded-rationality.md|有限理性]]：手段-目的层级是有限理性的组织应对策略——通过预设目标降低每个层级的决策复杂度
- [[wiki/concepts/fact-value-distinction.md|事实-价值区分]]：层级中的上层主要处理价值判断，下层主要处理事实判断

## 关联案例

- [[wiki/cases/battleship-composite-decision.md|英国海军部战列舰设计]]：展示了复合决策中手段-目的层级的实际运作——设计师在战略目标（强大的海军）和具体参数（航速、装甲、火力）之间如何通过层级化逐步细化。

## 常见误区

- **误区：假设手段-目的链条是完整且因果清晰的可分解路径**：Simon 自己警告手段-目的层级是一个"松散连接的元素集合"（disconnected collection of elements only weakly tied together），层级越高、目标越抽象，各单元对目标的理解差异越大。HR 在做战略解码或目标分解时，如果假设"公司目标→部门目标→个人目标"之间存在明确的因果链，就可能忽略了关键假设——我们是否真的知道某个具体 HR 举措会带来战略目标的实现？
- **误区：忽视手段本身的价值负载**：追求某个目标所使用的手段可能产生超出该目标的额外后果——正面或负面。例如，为实现"提升敬业度"（目的）而实施强制排名（手段），可能带来意想不到的负面后果（内耗、短期行为）。HR 在选择手段时必须对手段本身进行独立的价值评估，而非仅检查其是否能达到目的。
- **误区：忽略时间维度上的目标冲突**：手段-目的层级本身无法自动解决短期目标与长期目标之间的冲突。组织在日常运营中往往更关注短期的、可衡量的目标，而牺牲长期可持续性。HR 在设计绩效考核体系时应有意识地纳入跨时间维度的平衡机制（如平衡计分卡的多维度考量），而非寄希望于层级结构本身能解决时间冲突。


## 实践含义

在战略人力资源管理层面，HR 应利用手段-目的层级将组织使命、业务目标与个体岗位职责纵向串联。例如，通过绘制"组织目标-部门目标-岗位目的"三层级地图，帮助每位员工理解自己工作的战略贡献，增强目的感与内驱力。在岗位设计与工作分析时，明确每个任务是实现哪个上级目的的手段，从而减少冗余任务，提升工作意义感。

在绩效管理与培训发展领域，HR 可借助该框架设计层级化的目标体系与能力发展路径。例如，将岗位培训目标与部门能力目标对齐，将部门绩效指标与组织战略目标挂钩。同时，在目标设定环节引导管理者与员工共识"手段-目的"链条，避免偏离核心目的而沉迷于过程指标。组织变革中，通过阐明变革手段与终极目的之间的因果逻辑，减少变革抵触，提升推动力。

## 参考文献

- Simon, H.A. (1947/1997). *Administrative Behavior* (4th ed.). Free Press. ChIV.
- March, J.G. & Simon, H.A. (1958). *Organizations*. Wiley.
- Kaplan, R.S. & Norton, D.P. (1996). *The Balanced Scorecard*. HBS Press.
- Drucker, P.F. (1954). *The Practice of Management*. Harper & Row.
