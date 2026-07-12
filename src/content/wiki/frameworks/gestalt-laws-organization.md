---
type: framework
title: 格式塔组织原则
aliases:
  - "Gestalt Laws of Organization"
  - "Gestalt Principles of Perceptual Organization"
  - "Wertheimer's Grouping Laws"
  - "格式塔知觉组织原则"
description: "描述视觉场如何组织为整体, 图形和单位的知觉组织规律体系"
domains:
  - "culture-change"
tags:
  - "Gestalt"
  - "Wertheimer"
  - "Koffka"
  - "知觉组织"
  - "视觉"
sources:
  - "Koffka (1935): Ch4"
source_lines: [868, 1566]
status: draft
created: 2026-07-06
updated: 2026-07-06
prerequisites:
  - "field-concept-psychology"
  - "gestalt-category"
leads_to:
  - "figure-ground-organization"
  - "law-praegnanz"
related_concepts:
  - "[[wiki/concepts/constancy-hypothesis.md]]"
  - "[[wiki/concepts/field-concept-psychology.md]]"
  - "[[wiki/concepts/figure-ground-organization.md]]"
  - "[[wiki/concepts/law-praegnanz.md]]"
related_frameworks:
  - "[[wiki/frameworks/gestalt-psychology.md]]"
  - "[[wiki/frameworks/behaviour-environment-model.md]]"
related_cases:
  - "[[wiki/cases/gottschaldt-hidden-figures.md]]"
  - "[[wiki/cases/metzger-fog-experiment.md]]"
---

# 格式塔组织原则

## 书中定义（原文）

> The organization of this field depends evidently upon the geographical environment which can affect the sense organs of the animal. ... We have to study the laws of organization.
>
> — Koffka, *Principles of Gestalt Psychology*, Ch3-Ch4

格式塔组织原则是 Wertheimer 发现并由 Koffka 系统化的一系列视觉场组织规律。它们描述了在什么条件下视觉场的各部分会组织成整体、图形和单位。

## 框架全景

```mermaid
graph TD
    P[Law of Prägnanz<br/>统领性原理] --> UF[Unit Formation & Segregation]
    P --> FF[Figure-Ground Organization]
    
    subgraph "Grouping Factors"
        PR[Proximity 接近性]
        SI[Similarity 相似性]
        GC[Good Continuation 良好连续]
        CL[Closure 封闭性]
        GS[Good Shape 良好形状]
    end
    
    UF --> PR
    UF --> SI
    UF --> GC
    UF --> CL
    UF --> GS
    
    subgraph "Forces"
        EF[External Forces<br/>刺激模式产生]
        IF[Internal Forces<br/>过程内部产生]
    end
    
    P --> EF
    P --> IF
    EF --> FF
    IF --> FF
```

## 核心构成要素

### 1. Law of Prägnanz（统领性原理）
"心理组织总会向当前条件允许的最'好'形式发展。"这是最上层的原理，所有具体组织原则都是 Prägnanz 在不同条件下的表达。

### 2. 单位形成与分离（Unit Formation and Segregation）
> if the proximal stimulation is such that it consists of several areas of different homogeneous stimulation, then the areas which receive the same stimulation will organize unitary field parts segregated from the others by the difference between the stimulations.

**原则**：等质刺激区域产生内聚力形成单位；差异产生分离力。同一区域的刺激产生"凝聚"力，差异产生"隔离"力。

### 3. 接近性（Factor of Proximity）
> In the patterns of Figs. 41 and 42 the dots and the lines form pairs in which spontaneously the nearer ones unite.

**原则**：空间中距离较近的元素倾向于被归为一组。这是最基本的组织因素之一。

### 4. 相似性（Factor of Similarity / Equality）
> Equality of form a stronger factor of organization than equality of colour.

**原则**：相似的形状、颜色、大小等属性的元素倾向于被归为一组。形状相似性比颜色相似性更强。相似性可以克服接近性。

### 5. 良好连续（Factor of Good Continuation）
> any curve will proceed in its own natural way, a circle as a circle, an ellipse as an ellipse, and so forth. This aspect of organization has been called the law of good continuation by Wertheimer.

**原则**：沿相同方向延伸的元素倾向于被归为一组。直线继续为直线，曲线继续为曲线。

### 6. 封闭性（Factor of Closure）
> closed areas were more stable and therefore more readily produced than unclosed ones.

**原则**：封闭的区域比不封闭的更稳定、更易形成。不完全的图形倾向于被看作为完整的。

### 7. 良好形状（Factor of Good Shape）
> that of good shape and continuation explain all these cases.

**原则**：图形倾向于被知觉为尽可能简单、对称、规则的形状。

### 8. 外部与内部组织力（External and Internal Forces of Organization）
> We shall call the latter external, the former, internal forces of organization.

Koffka 区分了两类力：
- **外部力**（External Forces）：来自刺激模式，对过程分布施加约束，使其与刺激分布匹配
- **内部力**（Internal Forces）：来自过程本身，倾向于将分布推向最简单的可能形状

当外部力弱时（如盲点区域、等质刺激），内部力主导；当外部力强时（如图形边缘），形状由刺激决定。

## 工作原理

**组织的过程依赖**：组织不是刺激的被动反映，而是依赖于刺激条件的主动构建。Koffka 指出："组织是一个过程，需要力来启动它，但它也发生在一个媒介中，因此必须依赖于媒介的属性。"

**内外部力的互动**：认知系统在外部力（刺激约束）和内部力（倾向简化）之间寻求平衡。知觉结果就是这两种力相互作用后的稳定态。这类似于物理学中力达到平衡的状态。

**Prägnanz 作为最优原则**：所有具体的组织原则（接近性、相似性、连续性等）都是 Prägnanz 在不同条件下的特殊表达。Prägnanz 解释"为什么"这些原则有效，而不仅仅是"什么"条件下有效。

## 适用条件

1. **视觉场分析**——分析任何视觉刺激如何被组织为知觉单位
2. **信息设计**——设计仪表盘、报告、图表时确保信息以正确的组块被理解
3. **组织行为分析**——社会场中的人际关系同样遵循组织原则
4. **沟通设计**——信息的呈现方式影响接收者的组织方式
5. **问题解决**——"顿悟"是认知组织的重组，类似于知觉场的重组

## 局限性

1. **主要基于视觉**——这些原则在视觉域中发现和验证，在听觉、触觉中的适用性需要额外验证
2. **缺乏定量预测**——原则是定性的，不能精确预测在特定条件下哪种组织会出现
3. **个体差异**——Koffka 承认"态度"（set/attitude）可以影响组织，但未充分理论化
4. **文化变量**——经验在组织中的作用被低估（Gottschaldt 实验排除了经验，但日常知觉中经验并非完全无效）

## 支撑概念

- [[wiki/concepts/law-praegnanz.md|完形趋向律]] — 组织原则的统领性原理
- [[wiki/concepts/field-concept-psychology.md|心理学的场概念]] — 组织发生的场基础
- [[wiki/concepts/constancy-hypothesis.md|恒常性假设]] — 组织原则否定了传统的感觉-知觉区分
- [[wiki/concepts/figure-ground-organization.md|图形-背景组织]] — 组织的最高层次结果

## 关联案例

- [[wiki/cases/metzger-fog-experiment.md|Metzger 同质视野实验]] — 等质刺激下的组织
- [[wiki/cases/gottschaldt-hidden-figures.md|Gottschaldt 隐藏图形实验]] — 经验与组织力的较量
- [[wiki/cases/metzger-fog-experiment.md|Metzger 同质视野实验]] — 等质刺激下的组织
- [[wiki/cases/gottschaldt-hidden-figures.md|Gottschaldt 隐藏图形实验]] — 经验与组织力的较量

## 常见误区

- **误区：将组织原则视为绝对的知觉定律**：接近性、相似性等原则是倾向性规律而非严格决定论。特定条件下多个原则可能相互竞争（如相似性可克服接近性），HR在信息设计时应通过测试验证知觉效果。
- **误区：忽视内外部力的动态平衡**：单纯追求外部格式的美观（如仪表盘布局）而忽略用户的内部组织倾向（如任务优先级导向），可能导致信息被错误知觉。设计应同时考虑刺激结构和用户目标。
- **误区：将视觉组织原则直接类比到组织行为分析**：虽然Lewin将格式塔扩展到社会场，但视觉场的组织原则不能机械类比于群体结构分析。跨域应用需要额外的理论和实证支撑。


## 实践含义

格式塔组织原则虽源于知觉心理学，但在HR的沟通设计、组织建构与学习体验中极其实用。在撰写内部邮件、发布绩效制度或设计培训课件时，应运用接近律(将逻辑相近的条款摆在一起)和相似律(同类信息采用统一版式或色码)引导快速理解;运用闭合律在关键处省略部分信息，激发员工自发填补，从而加深记忆。例如，在绩效面谈反馈表中，将优点与改善点分区并用不同图形烘托焦点，降低认知负荷。

在组织架构与团队设计上，格式塔原则意味着人们在感知部门时自动通过职能相似、汇报相近与地理范围来形成整体。HR可借用图形—背景法则突显核心业务单元，辅助战略宣贯中的组织边界重构。此外，在培训设施布置与虚拟学习界面设计中，保持图形连续性(流程简洁、路径直观）、避免信息碎片化使学习效率提升。在团队建设活动中，利用相似性促进成员互认归属感，同时适度引入差异化色彩以激发局部活力，最终达成和谐中的高效运作。
## 参考文献

- Koffka (1935): Ch4
