---
type: framework
title: 目标作用机制
aliases:
  - Goal Mechanisms
  - 目标影响绩效的四机制
  - 努力/坚持/方向/策略框架
description: "目标通过四个机制影响绩效——努力强度, 坚持时间, 注意力方向和任务策略——前三者为直接动机机制,策略为间接认知机制"
domains:
  - motivation
  - performance-management
tags:
  - 机制
  - 努力
  - 坚持
  - 注意力方向
  - 任务策略
  - Locke & Latham
sources:
  - "Locke, E. A. & Latham, G. P. (1990): Chapter 4"
prerequisites:
  - "goal-setting-theory-core"
  - "goal-difficulty-specificity"
leads_to:
  - "high-performance-cycle"
  - "goals-complex-tasks"
source_lines: [4748, 5806]
status: draft
created: 2026-07-05
updated: 2026-07-05
related_concepts:
  - "[[wiki/concepts/goal-difficulty-specificity.md]]"
  - "[[wiki/concepts/goal-setting-theory-core.md]]"
  - "[[wiki/concepts/goals-complex-tasks.md]]"
  - "[[wiki/concepts/self-efficacy-goals.md]]"
related_frameworks:
  - "[[wiki/frameworks/high-performance-cycle.md]]"
related_cases: []
---
# 目标作用机制

## 书中定义(原文)

目标通过三个直接动机机制（努力、坚持、方向）和一个间接认知机制（任务策略）将目标内容转化为绩效结果。

## 框架全景

```mermaid
graph TD
    G["具体困难目标<br/>Specific, Challenging Goal"] --> E["努力 Effort<br/>强度与目标难度成比例"]
    G --> P["坚持 Persistence<br/>随时间延长努力"]
    G --> D["方向 Direction<br/>注意聚焦 + 知识激活"]
    G --> S["任务策略 Task Strategies<br/>有意识的行动计划"]
    
    E --> PERF["任务绩效<br/>Task Performance"]
    P --> PERF
    D --> PERF
    S --> PERF
    
    S -->|"策略发展<br/>Strategy Development"| N["新策略<br/>New Strategies"]
    N --> PERF

    subgraph DIRECT["直接机制 Direct Mechanisms"]
        E
        P
        D
    end
    
    subgraph INDIRECT["间接机制 Indirect Mechanism"]
        S
        N
    end
```

## 核心构成要素

### 1. 努力（Effort）——强度维度

目标是唤醒调节器：通过调节个体在任务上投入的努力强度来影响绩效。努力应与目标难度成比例地调动——困难目标要求更多努力，容易目标仅需少量努力。五种不同类型的研究证据（生理唤醒、主观努力报告、工作速率、体力付出、认知负荷）一致支持这一结论。

> Goals affect arousal by regulating the intensity of effort the individual expends on the task. Effort should be mobilized or expended in proportion to the difficulty of the goal.

— Locke & Latham (1990), Ch4

### 2. 坚持（Persistence）——时间维度

坚持是随时间的持续努力。困难目标确保个体比面对模糊或容易目标时工作更长时间。坚持不同于努力强度：一个人可以高强度地工作但时间很短，也可以低强度但持续很久。目标设定理论预测——且证据支持——困难目标同时增强努力的强度和持续时间。

> Goals motivate individuals to persist in their activities through time. Hard goals ensure that the individual will keep working for a longer period of time than would be the case with vague or easy goals.

— Locke & Latham (1990), Ch4

### 3. 方向（Direction）——聚焦维度

方向有两个相对自动化的子效应：其一，将个体导向目标相关活动并偏离目标无关活动；其二，激活个体已存储的、被感知为与任务相关的知识和技能。目标的具体性对方向的影响最大——模糊目标无法提供明确的注意力聚焦点。

> Goals have two directional effects that are relatively automatic. First, they orient the individual toward goal-relevant activities and materials and away from goal-irrelevant ones. Second, they activate stored knowledge and skills that the individual possesses that are perceived as relevant to the task.

— Locke & Latham (1990), Ch4

### 4. 任务策略（Task Strategies）——认知维度

当前三个自动化机制不足以达成目标时，个体必须参与问题解决过程来发现如何达成目标。任务策略是**有意识的、经过深思熟虑的行动计划**，由目标激发。与努力、坚持、方向不同，策略是一个间接机制——它的运作需要认知加工，而非自动唤醒。

> Task strategies are conscious or deliberate action plans motivated by goals. The mechanisms of effort, persistence, and direction of attention operate virtually automatically once there is commitment to the goal. However, these three mechanisms are not always sufficient to attain a goal. If an individual finds or anticipates that they will not be sufficient, she may then attempt to discover better methods or strategies for performing the task.

— Locke & Latham (1990), Ch4

## 工作原理

四个机制并非独立运作。努力、坚持和方向在目标承诺确立后几乎自动激活——它们是**通用任务策略（Universal Task Strategies, UTS）**，适用于几乎所有任务。策略发展则在自动化机制不足时被触发——尤其当任务复杂、需要学习和发现时。

> Our theory predicts that, holding strategies constant, if all the goal mechanisms are controlled or partialed out, then goals will not affect task performance.

— Locke & Latham (1990), Ch4

具体困难目标之所以优于其他类型的目标，是因为它们同时：
1. 与更高的自我效能相关联
2. 需要更高的绩效才能带来自我满足
3. 包含更少的关于"高绩效是什么"的模糊性
4. 在带来有价值结果方面更具工具性
5. 引导个体投入更多努力
6. 激励个体坚持更长时间
7. 更好地引导注意力和行动，激活自动化技能
8. 激励个体寻找合适的任务策略

策略信息的来源多种多样：过往经验、指导和培训、启动效应、榜样示范、探索性问题解决和规则学习。目标不是在所有情况下都促进策略发展——在复杂任务中，困难目标可能通过制造时间压力而干扰系统性策略探索。

## 适用条件

| 条件 | 说明 |
|:-----|:------|
| **目标承诺** | 四个机制的激活前提——无承诺则无努力调动、无坚持、无方向聚焦、无策略搜索 |
| **反馈可用** | 没有反馈，个体无法评估策略是否有效或努力是否足够，调适无法发生 |
| **任务在能力范围内** | 策略发展需要基本的任务知识——如果个体完全不理解任务，目标无法触发有效策略 |
| **策略可以被发现或学习** | 在纯启发式任务中，策略并非总是可用——目标可能仅通过增加努力来提高绩效 |
| **目标具体** | 模糊目标无法提供方向聚焦——方向机制依赖目标的具体性 |

## 局限性

**复杂任务的机制逆转**：当任务高度复杂、启发式且无前期培训时，困难目标可能损害绩效。被试在被施压立即取得高绩效时，会同时改变多个变量——混淆因果效应，阻碍发现最优决策规则。在复杂任务上，策略与绩效的关系强于目标与绩效的关系。

> On complex tasks, whereas the effect of goals on performance is still positive, the relationship between task strategies and performance is higher than the direct goal-performance relationship.

— Locke & Latham (1990), Ch4

**策略发展并非必然**：目标激励个体寻找更好策略，但不保证能找到。在需要创造性洞察或规则学习的任务中，仅有目标动机不足以保证策略质量。策略信息的外部来源（培训、指导、榜样）在某些情境下比单纯的目标设定更关键。

## 支撑概念

- [[wiki/concepts/goal-setting-theory-core.md]] — 机制框架回答了"目标为什么驱动绩效"的核心问题，是理论核心主张的机制化展开
- [[wiki/concepts/goal-difficulty-specificity.md]] — 难度和具体性通过四个机制转化为绩效差异：难度主要驱动努力和坚持，具体性主要驱动方向
- [[wiki/concepts/self-efficacy-goals.md]] — 高自我效能增强个体在策略搜索中的坚持性，低效能则导致过早放弃策略探索
- [[wiki/concepts/goals-complex-tasks.md]] — 在复杂任务中，间接机制（策略发展）的重要性超过直接机制（努力、坚持、方向）

## 关联案例

- **Bavelas & Lee (1978)**：否认目标影响努力的经典论点——发现简单目标被试和困难目标被试的**工作速率相同**，从而声称目标不影响努力。但数据恰恰展示了坚持效应：困难目标被试**工作时间更长**。这完美验证了目标既影响努力强度又影响坚持时间的理论预测。
- **Earley & Perry (1987)**：当启动策略适合任务时，困难目标被试优于尽力而为被试；当启动策略不适合时则相反。困难目标增强了启动策略的使用——策略增强可能帮助也可能损害绩效，取决于策略与任务的匹配度。
- **Wood & Bandura 管理模拟**：在复杂的管理决策模拟中，发现目标-绩效路径系数低于策略-绩效路径系数，验证了复杂任务中策略的主导作用。同时证明个人目标、自我效能和策略三者同时且交互地影响绩效。

## 常见误区

- **误区：仅关注努力机制而忽视策略发展的关键作用**：许多管理者以为只要设定困难目标、员工够努力就能出绩效，但在复杂任务上，策略发展（间接机制）的重要性远超努力、坚持等直接机制。不提供策略支持和思考时间的高目标反而损害绩效。
- **误区：在复杂且无前期培训的任务上仍设高绩效目标**：当任务高度新颖、启发式且员工缺乏相关知识时，困难目标会引发焦虑性操作——同时改变多个变量、阻碍最优策略发现。此时应设学习目标而非绩效目标。
- **误区：假设四个机制在目标承诺后自动同步激活**：努力、坚持和方向的确是相对自动化的，但策略发展是有意识的问题解决过程，并不总是被目标激发。HR在绩效管理中应区分自动化机制和认知性机制，分别提供支持条件。


## 实践含义
目标作用机制揭示了目标指向、努力强度、持续时间和任务策略对绩效的直接与间接影响。HR在绩效管理中应将目标设定为具体而有挑战性的方向，并确保员工理解目标对其工作注意力的引导作用。例如，通过季度目标分解会议，明确各团队最优先的指标，从而集中成员努力方向并延长其投入时间。

同时，HR须重视任务策略这一认知机制，在培训中提供达成高效目标所需的方法工具（如时间管理、问题解决模型）。例如，为销售团队定制"客户分层策略培训"，使员工不仅在目标压力下加倍努力，更懂得如何智慧地工作。绩效反馈也应兼顾策略调整建议，帮助员工持续优化工作路径。
## 参考文献

- Locke, E. A. & Latham, G. P. (1990): Chapter 4
