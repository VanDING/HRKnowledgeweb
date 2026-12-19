---
type: framework
title: 情感事件理论(Affective Events Theory, AET)
aliases:
  - Affective Events Theory
  - AET
  - Weiss & Cropanzano
  - 情感事件模型
description: 工作事件→情感反应→态度与行为——解释工作场所中情绪如何中介环境因素对员工态度和行为的影响
domains:
  - psychology
  - organizational-behavior
  - employee-experience
tags:
  - attitudes
sources:
- Spector, I-O Psychology 7e, Ch9
source_lines:
  - 10010
  - 10110
status: stable
created: 2026-07-05
updated: 2026-07-05
prerequisites:
  - job-satisfaction
  - emotions-moods
leads_to:
  - emotional-labor
  - counterproductive-work-behavior
related_concepts:
  - "[[wiki/frameworks/emotional-labor.md]]"
  - "[[wiki/concepts/emotions-moods.md]]"
  - "[[wiki/concepts/job-satisfaction.md]]"
  - "[[wiki/concepts/organizational-commitment.md]]"
related_frameworks:
  - "[[wiki/frameworks/employee-engagement.md]]"
  - "[[wiki/frameworks/emotional-labor.md]]"
related_cases:
- "[[wiki/cases/staw-bell-clausen-longitudinal-study.md]]"
---
# 情感事件理论（Affective Events Theory, AET）

## 书中定义(原文)

情感事件理论由 Weiss & Cropanzano（1996）提出，系统解释了工作场所中的事件如何通过引发情感反应进而影响员工的态度和行为。

## 框架全景

```mermaid
graph LR
    A[工作环境特征<br/>Work Environment Features] --> B[工作事件<br/>Work Events]
    B --> C[情感反应<br/>Affective Reactions]
    C --> D[工作态度<br/>Job Attitudes]
    C --> E[工作行为<br/>Work Behaviors]
    B -.-> F[认知评价<br/>Cognitive Appraisal]
    F --> C
    F --> G[个人特质<br/>Dispositional Factors]
    G --> C
```

## 核心构成要素

### 1. 工作事件（Work Events）

AET 的核心主张是**工作事件是情感反应的直接触发因素**。事件可以是：
- **正性事件**：获得表扬、完成挑战任务、获得晋升、团队成功的庆祝
- **负性事件**：与主管冲突、被不公平对待、项目失败、收到批评反馈

### 2. 情感反应（Affective Reactions）

> An emotional state is the immediate experience of a particular emotion, such as anger or fear that is generally in response to a situation. A mood is a longer‐term state that is less specific, with a positive or a negative direction rather than specific feelings.
>
> — Spector, I-O Psychology 7e, Ch9

AET 区分两种情感反应：
- **情绪状态**（Emotional State）——对特定事件的即时、具体情感反应（如被主管批评后的愤怒）
- **心境**（Mood）——持续时间更长、方向性（积极/消极）但不具体的情感基调

### 3. 工作态度（Job Attitudes）

情感反应的累积效应影响员工对工作的整体态度——满意度、承诺。与传统的"满意度决定行为"模型不同，AET 主张态度和行为的驱动因素是不同的路径。

### 4. 工作行为（Work Behaviors）

> Emotions are associated with employee behavior and other variables that have implications for organizations. ... Positive mood is associated with greater creativity, higher job satisfaction, less turnover, more contextual performance, and better job performance. Negative moods, on the other hand, are associated with low job satisfaction and more absence and turnover.
>
> — Spector, I-O Psychology 7e, Ch9

- **情感驱动行为**（Affect-Driven Behaviors）——由直接情感反应引发的即时行为（如愤怒时的冲动行为）
- **判断驱动行为**（Judgment-Driven Behaviors）——经由态度判断后做出的行为（如经过思考后的离职决定）

### 5. 个人特质

> Brief and Weiss (2002) discussed how things that are stressful and aversive at work (including punishments) can produce negative emotional states and moods.
>
> — Spector, I-O Psychology 7e, Ch9

人格特质（如消极/积极情感特质 NA/PA）调节事件到情感反应的映射关系——高 NA 者对负性事件的情感反应更为强烈。

## 工作原理

AET 的核心突破是将**情绪**重新放置在组织行为分析的中心位置：

1. 工作环境特征（如自主性、工作量、同事支持）影响工作事件的发生频率和性质
2. 工作事件通过认知评价过程触发即时情感反应
3. 情感反应有两个不同的后果路径：
   - **直接路径** → 影响情感驱动行为（如帮助行为、退缩行为）
   - **间接路径** → 累积后形成态度判断 → 影响判断驱动行为（如离职、OCB）
4. 情感反应与态度判断之间的区别解释了为什么员工可能"满意但仍不开心"或"不满意但仍留任"
5. AET 与传统满意度模型的关键区别在于：态度不是行为唯一的驱动力，情绪在行为预测中具有独立的解释力

## 适用条件

- 研究对象涉及频繁人际互动的工作（客服、销售、护理、管理）
- 需要解释员工"知"与"行"不一致的现象（满意的员工突然做出 CWB）
- 设计情绪管理干预措施（如冲突管理、员工援助计划）
- 组织文化变革——需要理解员工对变革的情绪反应

## 局限性

- 情绪测量的难度——自评量表的生态效度有限，实验操控难以在真实组织情境中进行
- 情绪与态度的因果关系在实际研究中难以分离——多数组织研究仍以态度为主，数据的时序性不足以验证 AET 的完整因果模型
- 文化差异——不同文化对情绪表达和情绪感知有不同的规范，AET 的预测效果在不同文化中可能存在差异

## 支撑概念

- [[wiki/concepts/job-satisfaction.md]] — AET 解释了满意度如何通过工作事件的情感累积而形成
- [[wiki/concepts/emotions-moods.md]] — 情绪和心境是 AET 的核心中介变量
- [[wiki/concepts/emotional-labor.md]] — 情绪劳动与 AET 密切相关——情绪劳动导致的情绪失调是典型的工作事件

## 常见误区

- **误区：用满意度调查代替情绪和行为管理**: AET 的核心贡献是区分了情感反应（affective reactions）和态度判断（judgment-driven behaviors）。HR 常常依赖年度满意度调查来了解员工状态，但 AET 指出情绪是即时的、事件驱动的，而态度是累积的、认知判断的结果。员工可能在满意度调查中勾选满意，但每周经历数次负面情绪事件——这些情绪才是预测即时行为（如帮助同事或冲动离职）的更好指标。

- **误区：只关注消除负面事件而忽视正面事件的建构**: 组织常将资源用于处理投诉、冲突和不满（负面事件管理），却低估了正面事件的设计。AET 表明正面情绪与创造力、组织公民行为和工作绩效正相关。HR 应主动设计正面工作事件——及时的认可、仪式感的成就庆祝、挑战性任务的分配——而非仅做问题的消防员。

- **误区：忽视个体差异在情绪反应中的作用**: 不同员工对同一工作事件的情绪反应差异巨大——Same event, different affective reaction。高消极情感特质（NA）的员工对负面事件反应更强烈，高积极情感特质（PA）的员工更容易从正面事件中获益。HR 在设计和评估情绪管理措施时需要考虑这种个体差异，而非假设一套方案适用于所有人。

## 实践含义

AET提醒HR，员工体验不仅是年度满意度调查的结果，更是由日常工作中的具体事件驱动的情绪累积。因此，HR应超越传统的态度测量（如敬业度调研），主动设计和管理工作事件。具体操作包括：培训一线管理者识别和回应员工的情绪信号（例如在被批评后及时提供支持），建立即时认可系统（如微奖赏、公开表扬）以增加正面事件出现频率，并在组织层面建立冲突解决和情绪疏导机制（如员工援助计划、心理安全小组）。HR在绩效管理中应区分"情感驱动行为"（如冲动离职）和"判断驱动行为"（如经过思考后的绩效下降），对前者需关注根源事件而非仅解决行为本身。

此外，AET强调个体差异——高消极情感特质（NA）的员工对负面事件反应更强烈，HR在安排岗位（例如高情绪劳动岗位）和设计干预时应考虑特质匹配。例如，在高强度客服岗位，可增加情绪调节培训或轮换机制。同时，HR不应仅聚焦负面事件管理，更应主动设计正面事件——仪式感的成就庆祝、挑战性任务的分配、及时的个人认可，这些都会通过AET路径提升组织公民行为和工作绩效。最后，AET为HR提供了一个有力的说服框架：当业务负责人抱怨员工"态度不好"时，HR可以引导他们关注系统层面的工作事件设计，而非简单归咎于个人。

## 参考文献
- Spector, P. E. (2017). *Industrial and Organizational Psychology: Research and Practice* (7th ed.). Wiley, Ch9.
