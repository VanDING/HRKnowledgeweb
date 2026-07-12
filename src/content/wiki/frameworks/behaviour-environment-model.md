---
type: framework
title: 行为与环境的系统模型
aliases:
  - "Behaviour-Environment Model"
  - "Koffka's Schema of Behaviour and Environment"
  - "Koffka 的行为-环境模型"
  - "Fig. 2 Schema"
description: "地理环境, 行为环境, 真实行为, 现象行为, 真实有机体之间的系统关系"
domains:
  - "hr-analytics"
  - "culture-change"
tags:
  - "Koffka"
  - "Gestalt"
  - "模型"
  - "方法论"
sources:
  - "Koffka (1935): Ch2"
source_lines: [407, 412]
status: draft
created: 2026-07-06
updated: 2026-07-06
prerequisites:
  - "geographical-behavioural-environment"
  - "molar-molecular-behaviour"
  - "phenomenal-behaviour"
  - "accomplishment"
  - "field-concept-psychology"
related_concepts:
  - "[[wiki/concepts/accomplishment.md]]"
  - "[[wiki/concepts/field-concept-psychology.md]]"
  - "[[wiki/concepts/geographical-behavioural-environment.md]]"
  - "[[wiki/concepts/isomorphism.md]]"
  - "[[wiki/concepts/molar-molecular-behaviour.md]]"
  - "[[wiki/concepts/phenomenal-behaviour.md]]"
related_frameworks:
  - "[[wiki/frameworks/gestalt-psychology.md]]"
  - "[[wiki/frameworks/lewin-field-theory.md]]"
related_cases:
  - "[[wiki/cases/revesz-chick-experiment.md]]"
  - "[[wiki/cases/rider-lake-constance.md]]"
---

# 行为与环境的系统模型

## 书中定义（原文）

> G is the geographical environment. It produces BE, the behavioural environment; in this and regulated by it, RB, real behaviour, takes place, and parts of it are revealed in PH B, phenomenal behaviour. In some sense BE, RB, and PH B occur within the real organism RO, but not in the phenomenal Ego, which belongs with PH B. RO is directly affected by G and acts back upon it through RB.
>
> — Koffka, *Principles of Gestalt Psychology*, Ch2

Koffka 的模型是格式塔心理学的方法论核心，用五个相互关联的要素系统化地表达了"行为在行为环境中发生"这一基本主张。

## 框架全景

```mermaid
graph LR
    G[地理环境<br/>Geographical Environment] -->|"produces"| BE[行为环境<br/>Behavioural Environment]
    BE -->|"regulates"| RB[真实行为<br/>Real Behaviour]
    RB -->|"reveals in part"| PHB[现象行为<br/>Phenomenal Behaviour]
    RB -->|"acts back upon"| G
    RO[真实有机体<br/>Real Organism] -.->|"affected by"| G
    RO -.->|"acts through"| RB
    PHB -.->|"belongs to"| Ego[现象自我<br/>Phenomenal Ego]
    
    style G fill:#f9f,stroke:#333
    style BE fill:#bbf,stroke:#333
    style RB fill:#bfb,stroke:#333
    style PHB fill:#fbb,stroke:#333
    style RO fill:#ddd,stroke:#333
```

## 核心构成要素

### 1. 地理环境（G）
客观的物理世界，是刺激的最终来源。它是独立于行为者而存在的物理现实。地理环境作用于真实有机体（RO），并通过刺激条件部分地决定了行为环境（BE）。

### 2. 行为环境（BE）
行为者所体验到的世界。它由地理环境（客观条件）和有机体（内在状态）共同决定。行为环境是行为的**直接调控者**——行为不在地理环境中发生，而在行为环境中发生。

### 3. 真实行为（RB）
在行为环境中发生并受其调控的实际行为。它是心理学的真正研究对象。真实行为反过来作用于地理环境（改变它），并由此间接改变行为环境和现象自我。

### 4. 现象行为（PH B）
行为者自身所体验到的自己的行为。它是真实行为的一部分在意识中的呈现。现象行为是真实行为的可靠索引但不完整。

### 5. 真实有机体（RO）
生物学的有机体。它受地理环境的直接影响（如物理力作用于身体），并通过真实行为反作用于地理环境。

### 6. 现象自我（Phenomenal Ego）
属于现象行为领域——行为者对自己的意识。它随行为的结果而变化（黑猩猩吃到香蕉后变成"满足"）。

## 工作原理

**因果链**：G → BE → RB →（改变）G → BE' → ... 构成一个闭环系统。行为环境是地理环境与行为之间的中介变量，解决了"同一刺激产生不同行为"（Révész 小鸡实验）和"不同刺激产生相同行为"（知觉恒常性）的双重困境。

**信息流**：模型中有两个方向的因果流：
- 向心流：G → RO → BE → RB（地理环境通过有机体影响行为环境和真实行为）
- 离心流：RB → G（行为改变地理环境），以及通过 G 的改变间接改变 BE

**三个未在图中表达的依赖**：
- BE 和 PH B 对有机体的依赖（同一 G 对不同有机体产生不同 BE）
- 行为的结果（成就）——发生在 G 中而非 BE 中
- 行为改变 G 后引发的后续变化：BE 改变和现象自我改变

## 适用条件

1. **需要理解行为的整体意义时**——分析行为的"为什么"而非仅"是什么"
2. **面对刺激-行为不一致的情境时**——同一刺激产生不同行为，或不同刺激产生相同行为
3. **分析个体差异的根源时**——不同个体对同一客观条件的差异反应源自行为环境的差异
4. **行为改变和认知改变需要统一解释时**——模型提供了环境-行为-自我三方互动的框架
5. **进行方法论反思时**——评估研究设计是否混淆了成就与行为、地理环境与行为环境

## 局限性

1. **模型的高度抽象性**——模型中的各个要素（特别是行为环境）难以直接测量和操作化
2. **缺乏时间维度**——模型没有明确表达行为的时间动态（学习、记忆等过程的时间特征）
3. **意识的局限解释**——现象行为"从未揭示超过真实行为的一部分"，但模型没有进一步说明这一"部分"的选择机制
4. **生理基础的间接性**——模型通过"真实有机体"间接引入生理基础，没有阐明心物场的具体运作方式（这在 Ch10-11 的记忆痕迹理论中得到部分补充）

## 支撑概念

- [[wiki/concepts/geographical-behavioural-environment.md|地理环境与行为环境]] — 模型的认知基础
- [[wiki/concepts/molar-molecular-behaviour.md|摩尔行为与分子行为]] — 模型分析的是摩尔层次
- [[wiki/concepts/field-concept-psychology.md|心理学的场概念]] — 行为环境作为动态场的理论基础
- [[wiki/concepts/phenomenal-behaviour.md|现象行为与显性行为]] — PH B 的详细分析
- [[wiki/concepts/accomplishment.md|成就]] — 行为在地理环境中的结果
- [[wiki/concepts/isomorphism.md|同形论]] — 连接行为环境与生理场的理论假设

## 关联案例

- [[wiki/cases/rider-lake-constance.md|康斯坦茨湖骑马者]] — 行为环境决定行为的经典案例
- [[wiki/cases/revesz-chick-experiment.md|Révész 小鸡实验]] — 同一地理刺激产生不同行为体验


## 常见误区

- **误区：改变客观制度就能改变员工行为**: Koffka 模型的核心洞见是行为不在"地理环境"中发生，而在"行为环境"（员工对现实的感知）中发生——HR 推行新政策时如果只修改制度文本而不关注员工对制度的意义建构，实际行为不会真正改变
- **误区：同一客观激励对所有人效果相同**: 同一薪酬制度（地理环境 G）在不同员工的行为环境（BE）中意义完全不同——有人认为公平激励，有人视为不公侮辱。HR 需要理解员工行为环境的差异而非假设激励的客观一致性
- **误区：员工自述的行为动机就是事实**: 现象行为（phenomenal behaviour）仅揭示真实行为的一部分——员工自我报告的行为原因可能只是真实行为的部分呈现，HR 不能仅凭员工的主观描述做关键人才决策
- **误区：组织变革只需关注最终结果**: 行为在地理环境中的结果（accomplishment）会反作用于行为环境——一次失败的变革试点会改变员工对后续变革的行为环境感知，使下一次变革更难推进，过程管理与结果管理同样重要

## 实践含义

Koffka的行为-环境模型对HR的最大启示是：改变组织客观制度（地理环境）并不等同于改变员工的行为环境（员工对现实的感知和意义构建）。HR在推行新政策（如绩效改革、文化变革）时，必须投入足够精力在沟通和意义构建上，帮助员工建立对政策的正向行为环境。例如，同一项薪酬制度改革（地理环境G），如果员工感知为"公司想压榨我们"（负面行为环境），则会引发抵触行为；如果员工感知为"多劳多得的机会"（积极行为环境），则会激发努力行为。

在组织变革和OD实践中，HR应主动测量和干预员工的行为环境，而不仅仅查看制度执行的表面结果。可以通过焦点小组、员工倾听会和情绪扫描来了解员工对变革的真实感知，根据反馈调整沟通策略和变革节奏。此外，该模型提醒HR注意行为的成就（行为在地理环境中的实际结果）与行为本身的不同——一次培训后员工可能感觉学到了东西（现象行为变化），但实际工作行为没有改变（地理环境中的成就未变）。因此，培训评估不应只停留在满意度（现象行为）层面，而要追踪行为迁移和业务结果。
## 参考文献

- Koffka (1935): Ch2
