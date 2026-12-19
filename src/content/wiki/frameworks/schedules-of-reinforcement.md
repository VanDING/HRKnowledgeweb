---
type: framework
title: 强化程序体系 (Schedules of Reinforcement)
aliases:
  - 强化程式
  - Reinforcement Schedules
description: "强化物呈现的时间或比率安排对行为速率, 稳定性和抗消退性的系统性影响"
domains:
  - training-development
  - performance
  - culture-change
tags:
  - behaviorism
  - operant-conditioning
sources:
  - "Skinner, Science and Human Behavior (1953): Ch6"
source_lines: [645, 732]
status: stable
created: 2026-07-06
updated: 2026-07-06
prerequisites:
  - "operant-behavior"
  - "reinforcement"
leads_to:
  - "extinction"
related_concepts:
  - "[[wiki/concepts/extinction.md]]"
  - "[[wiki/concepts/reinforcement.md]]"
  - "[[wiki/concepts/shaping.md]]"
related_frameworks:
  - "[[wiki/frameworks/operant-behavior.md]]"
  - "[[wiki/frameworks/behaviorism.md]]"
---
# 强化程序体系 (Schedules of Reinforcement)

## 书中定义(原文)

强化程序是强化物呈现的时间或比率安排方式，决定了行为获得稳定性和抗消退性的具体模式。

## 框架全景

```mermaid
graph TD
    A[强化程序] --> B[连续强化 CRF]
    A --> C[间歇强化]
    C --> D[按间隔]
    C --> E[按比率]
    D --> F[固定间隔 FI]
    D --> G[可变间隔 VI]
    E --> H[固定比率 FR]
    E --> I[可变比率 VR]
    F --> J[低频-速率放缓-强化后停顿]
    G --> K[稳定-恒定速率]
    H --> L[高频-强化后停顿]
    I --> M[最高频-无停顿-最强持久性]
```

## 核心构成要素

### 1. 连续强化 (Continuous Reinforcement)

行为每一次发生都得到强化。这是建立新行为最有效的方式，但一旦强化撤销，行为消退也最快。

### 2. 固定间隔 (Fixed Interval — FI)

强化物在固定时间间隔后对首次出现的反应进行强化。典型效果是产生"强化后停顿"（post-reinforcement pause）和加速（scallop）模式——临近强化时间时反应速率迅速上升。例如：每周发薪日前工作效率提高。

> If we reinforce behavior at regular intervals, an organism such as a rat or pigeon will adjust with a nearly constant rate of responding, determined by the frequency of reinforcement.
>
> — Skinner, Science and Human Behavior (1953), Ch6

### 3. 可变间隔 (Variable Interval — VI)

强化物在平均时间间隔后对首次反应进行强化，但间隔时长不固定。产生稳定、均一的反应速率，没有强化后停顿。例如：不定期检查——员工的专注度持续维持。

### 4. 固定比率 (Fixed Ratio — FR)

强化物在固定数量的反应后出现（如每 50 次反应给一次强化）。产生高反应速率，强化后有短暂停顿。例如：计件工资制度。

> An entirely different result is obtained when the schedule of reinforcement depends upon the behavior of the organism itself—when, for example, we reinforce every fiftieth response. This is reinforcement at a "fixed ratio" — the ratio of reinforced to unreinforced responses.
>
> — Skinner, Science and Human Behavior (1953), Ch6

### 5. 可变比率 (Variable Ratio — VR)

强化物在平均反应次数后出现，但具体次数不固定。这是所有程序中最强大的，产生最高且最稳定的反应速率，无强化后停顿，抗消退能力最强。例如：赌博机的运作机制。

> We get rid of the pauses after reinforcement on a fixed-ratio schedule by adopting essentially the same practice as in variable-interval reinforcement: we simply vary the ratios over a considerable range around some mean value. ... This "variable-ratio reinforcement" is much more powerful than a fixed-ratio schedule with the same mean number of responses.
>
> — Skinner, Science and Human Behavior (1953), Ch6

## 工作原理

不同强化程序通过改变强化与反应之间的**时间**和**比率**关系来塑造不同的行为特征。核心原理如下：

1. **强化密度**决定反应速率——强化越频繁，反应一般也越频繁
2. **可预测性**决定行为节奏——固定程序产生可预期的节奏（强化后停顿），可变程序产生均匀稳定的状态
3. **关联强度**决定抗消退性——间歇强化（尤其 VR）比连续强化建立的行为具有更强的抗消退能力
4. **组合程序**——间隔和比率可以组合，使强化既依赖时间也依赖反应数量，产生更复杂的模式

> It is fairly easy to combine ratio and interval reinforcement in a laboratory experiment so that reinforcement is determined both by the passage of time and by the number of unreinforced responses emitted.
>
> — Skinner, Science and Human Behavior (1953), Ch6

## 适用条件

1. **行为建立阶段**：使用连续强化（每次行为都强化）来快速建立新行为
2. **行为维持阶段**：转换到间歇强化（尤其 VR 和 VI）以增强稳定性和持久性
3. **要求高反应速率**：使用比率程序（FR 或 VR），将强化与反应量直接挂钩
4. **需要均匀持续行为**：使用可变间隔程序，如质量控制抽检
5. **需要最大抗消退性**：使用可变比率程序，行为在失去强化后仍能长期保持

## 局限性

1. **固定比率可能导致疲劳**：高比率要求下有机体可能产生"比率应变"（ratio strain），行为崩溃
2. **固定间隔的效率损失**：强化后停顿意味着部分时间没有有效行为，如发薪前后的工作效率波动
3. **间歇强化可能固化不良行为**：如果不良行为偶然获得强化（如发脾气得到关注），会变得极其顽固

## 支撑概念

- [[wiki/frameworks/operant-behavior.md]] — 强化程序所应用的操作行为分析框架
- [[wiki/concepts/reinforcement.md]] — 强化程序的操作定义和分类基础
- [[wiki/concepts/extinction.md]] — 强化撤销后的行为消退——受强化程序影响的关键指标


## 常见误区
- **误区：只用连续强化，忽视间歇强化的持久性优势**：在培训或绩效管理中，对每个正确行为都给予即时表扬或奖励（连续强化），但当强化撤销时行为迅速消退。正确策略是：行为建立期用连续强化，行为维持期应转换到间歇强化（尤其可变比率）以增强抗消退性。
- **误区：使用固定间隔强化而不注意「强化后停顿」的效率损失**：如年终奖等固定间隔奖励模式会导致明显的强化前后行为波动——评估前加班冲刺，评估后懈怠恢复。这种波动不仅降低全年平均效率，还可能强化短视行为。需要配合可变间隔或行为导向的强化程序来稳定输出。


## 实践含义

在培训与绩效管理领域，HR可依据强化程序体系设计更高效的行为干预策略。例如，新员工入职培训初期采用连续强化（每次正确操作即给予反馈）以快速建立技能，待行为稳固后转为间歇强化（如固定比率或可变间隔）以增强抗消退性。对于销售团队，可变比率程序（如抽奖式奖金）能维持高水平的响应率，且行为一旦消退更难以恢复，适合激励持续销售行为。

在薪酬与激励制度构建时，需警惕不同强化程序对行为稳定性的差异化影响。固定间隔程序（如月度奖金）容易导致临近考核点的突击行为；而可变间隔程序（不定期认可）则能促进均匀稳定的表现。HR应当结合岗位特性选择组合程序：对需要持续创新的岗位（如研发），采用基于项目的可变比率奖励；对服务型岗位（如客服），结合不确定频率的表扬（可变间隔）与定期绩效回顾（固定间隔）以平衡行为节奏与公平感知。

## 参考文献

- Skinner, B.F. (1953). *Science and Human Behavior*. The Free Press: Ch6.
