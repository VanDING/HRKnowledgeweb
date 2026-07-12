---
type: framework
title: "动机诊断方案(Diagnoseschema der Motivation)"
aliases:
  - "Motivationsdiagnose"
  - "Motivation Diagnosis"
  - "Rheinberg Diagnoseschema"
  - "动机诊断框架"
description: "通过七个递进问题系统分析个体动机形式和缺陷类型的诊断框架。"
domains:
  - "psychology"
  - "motivation"
  - "diagnostics"
  - "HR"
tags:
  - "动机诊断"
  - "Rheinberg"
  - "个体分析"
sources:
  - "Rheinberg & Vollmeyer, Motivation 9e, Ch9"
source_lines: [8925, 9265]
status: draft
created: 2026-07-05
updated: 2026-07-05
prerequisites:
  - "motivation-theories"
  - "intrinsic-extrinsic-motivation"
  - "implicit-explicit-motives"
leads_to:
  - "motivational-competence"
related_concepts:
  - "[[wiki/concepts/flow-experience.md]]"
  - "[[wiki/concepts/implicit-explicit-motives.md]]"
  - "[[wiki/concepts/intrinsic-extrinsic-motivation.md]]"
  - "[[wiki/concepts/motivational-competence.md]]"
related_frameworks:
  - "[[wiki/frameworks/rubicon-model.md]]"
  - "[[wiki/frameworks/extended-cognitive-motivation-model.md]]"
  - "[[wiki/frameworks/extended-cognitive-motivation-model.md]]"
---
# 动机诊断方案（Diagnoseschema der Motivation）

## 书中定义(原文)

通过四个动机形式类别和四个动机缺陷类别的递进判断，系统诊断个体当前动机结构的框架。

## 框架全景

```mermaid
flowchart TD
    Q1["Q1: 活动本身提供乐趣?"] -->|是| A["Selbstinitiative<br/>自发活动"]
    Q1 -->|否| Q2["Q2: 活动产生结果?"]
    Q2 -->|否| DEF1["Vollständiges Defizit<br/>完全缺陷"]
    Q2 -->|是| Q3["Q3: 结果有诱因?"]
    Q3 -->|否| DEF2["Anreizdefizit<br/>诱因缺陷"]
    Q3 -->|是| Q4["Q4: 我能影响结果?"]
    Q4 -->|否| DEF3["Wirksamkeitsdefizit<br/>效能缺陷"]
    Q4 -->|是| Q5["Q5: 活动令人厌恶?"]
    Q5 -->|否| B["Selbstgesteuerte Zielaktivität<br/>自我控制的目标活动"]
    Q5 -->|是| Q6["Q6: 有自我调节能力?"]
    Q6 -->|否| DEF4["Volitionsdefizit<br/>意志缺陷"]
    Q6 -->|是| C["Selbstbeherrschte Zielaktivität<br/>自我约束的目标活动"]
```

## 核心构成要素

### 四种动机形式

| 形式 | 条件 | 激励来源 | 示例 |
|:----|:-----|:---------|:-----|
| **自发活动**（Selbstinitiative） | 活动本身愉悦 | 活动中心激励 | 心流活动、兴趣爱好 |
| **外部控制活动**（Fremdkontrollierte Aktivität） | 外部奖惩充分 | 结果诱因 | 为奖励工作 |
| **自我控制目标活动**（Selbstgesteuerte Zielaktivität） | 可接受的努力 | 结果诱因 | 常规工作任务 |
| **自我约束目标活动**（Selbstbeherrschte Zielaktivität） | 高度厌恶+意志力 | 意志控制 | 高压限期任务 |

### 四种动机缺陷

| 缺陷 | 原因 | 干预方向 |
|:----|:-----|:---------|
| **完全缺陷**（Vollständiges Defizit） | 活动无结果 | 改变活动设计 |
| **诱因缺陷**（Anreizdefizit） | 结果不值得 | 增加奖励/意义 |
| **效能缺陷**（Wirksamkeitsdefizit） | 无法控制结果 | 提升自我效能 |
| **意志缺陷**（Volitionsdefizit） | 缺乏自控力 | 意志训练/环境调整 |

## 工作原理

七步递进诊断：从活动中心激励到结果期望，逐步定位动机瓶颈，识别具体缺陷类型后选择定向干预。

## 适用条件

1. 个体动机诊断和辅导（教育、管理、临床）
2. 动机问题定位（不治本—表面症状 vs 深层原因）
3. 干预方案设计（不同缺陷需要不同策略）

## 局限性

1. 框架假设个体能理性回答诊断问题，低估无意识因素
2. 实践中单一行为可能跨越多个类别，分类边界可能模糊
3. 未充分纳入社会环境和人际关系对动机的影响

## 支撑概念

- [[wiki/concepts/intrinsic-extrinsic-motivation.md]] — 活动中心 vs 目的中心动机
- [[wiki/concepts/implicit-explicit-motives.md]] — 内隐-外显动机区分
- [[wiki/concepts/flow-experience.md]] — 自发活动的核心体验
- [[wiki/frameworks/extended-cognitive-motivation-model.md]] — 诊断的认知理论基础

## 常见误区

- **误区：假设员工能完全理性地回答诊断问题**：诊断方案的七个递进问题要求个体对自身动机进行理性反思。但实际中，个体可能缺乏自我洞察（内隐动机未被觉察）、受到社会期望影响（不愿承认缺乏意志力）、或无法准确区分活动愉悦与结果价值。HR 在辅导中应将这些诊断问题作为对话框架而非问卷工具，结合行为观察和第三方反馈来校准。
- **误区：将诊断结果视为固定分类，忽略情境动态性**：同一个员工面对不同工作任务可能表现出不同的动机形式——在 A 任务上是"自发活动"，在 B 任务上却是"自我约束目标活动"。"完全缺陷"是基于特定任务-情境组合的判断，而非对个体的永久标签。HR 若将诊断结果归入员工档案作为静态分类，不仅失之粗糙，还可能自我证实地限制员工的发展机会。
- **误区：仅关注个体层面的动机诊断，忽视组织系统对动机的塑造**：诊断框架聚焦个体层面的动机机制，但实践中许多"动机问题"的根源是组织层面的——不合理的流程、不公平的晋升、模糊的职责边界。如果 HR 只对个体做诊断而忽略组织系统的诊断，可能导致"诊断出诱因缺陷就给加奖金、诊断出效能缺陷就给培训"的碎片化应对，而错失了系统性组织设计这一根本杠杆。

## 参考文献

- Rheinberg, F. & Vollmeyer, R. (2019). *Motivation* (9. Aufl.). Kohlhammer, Ch9.
- Rheinberg, F. (2004). *Motivationsdiagnostik*. Hogrefe.

## 实践含义

动机诊断方案为HR从业者提供了一个系统化的诊断工具，帮助从员工的行为表现背后定位真正的动机痛点。在日常绩效面谈、员工辅导或离职访谈中，HR可以借助"四种动机形式"判断员工当前是出于内在兴趣（自发活动）、外部奖惩（外部控制）、可接受的努力（自我控制目标）还是高度厌恶下的意志消耗（自我约束目标），从而区分"动机类型"而非简单归咎于态度问题。同时，"四种动机缺陷"直接指向干预方向：完全缺陷需改变工作设计或任务分配；诱因缺陷应调整薪酬激励机制或赋予工作更多意义；效能缺陷需要通过培训、成功经验积累和及时反馈提升自我效能感；意志缺陷则可提供意志力训练或优化工作环境以降低自控成本。

在具体HR领域，这一框架可应用于：绩效管理中，针对低绩效员工快速定位动机阻力，制定个性化改进计划；培训开发中，设计分层次的员工成长项目（例如对效能缺陷者强化技能提升，对意志缺陷者引入时间管理与精力管理课程）；薪酬福利设计上，对诱因缺陷员工增加绩效奖金、认可计划或更有吸引力的非货币激励；员工关系与OD层面，通过团队动机诊断识别组织氛围中的系统性问题，推动工作流程再造或岗位再设计。此外，在招聘选拔时，可参考候选人的动机特征预判其与岗位及文化的匹配度，降低后期流失风险。

实践此方案时，HR角色需从"问题解决者"升级为"诊断顾问"——先根据递进逻辑判断缺陷类型，再匹配相应干预策略，避免一刀切的激励措施。该工具尤其适用于辅导中层管理者理解下属动机，推动管理者从"给奖励"转向"创造动机条件"，从而在组织层面系统提升员工敬业度与长期绩效。
