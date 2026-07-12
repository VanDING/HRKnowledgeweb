---
type: framework
title: 工作再设计五条实施原则
aliases:
  - Five Implementing Principles
  - 工作丰富化原则
  - 工作再设计原则
  - 实施原则
  - Hackman-Oldham Principles
description: Hackman & Oldham 提出的将 JCM 从诊断理论转化为具体组织行动的桥梁——五条可操作原则每条都精确瞄准一个或多个核心工作维度的改善
domains:
  - hrm-foundation
  - organization-development
  - talent
tags:
  - 工作设计
  - 工作丰富化
  - 组织变革
  - 实施原则
  - Hackman & Oldham
sources:
  - "Hackman, J. R. & Oldham, G. R. (1980). Work Redesign. Addison-Wesley, Ch6."
source_lines: [5764, 6295]
status: draft
created: 2026-07-04
updated: 2026-07-05
prerequisites:
  - "job-characteristics-model"
  - "job-diagnostic-survey"
leads_to:
  - "enriched-work-management"
related_concepts:
  - "[[wiki/concepts/enriched-work-management.md]]"
  - "[[wiki/concepts/job-diagnostic-survey.md]]"
  - "[[wiki/concepts/job-enrichment.md]]"
  - "[[wiki/concepts/person-job-crisis.md]]"
  - "[[wiki/concepts/vanishing-effects.md]]"
related_frameworks:
  - "[[wiki/frameworks/job-characteristics-model.md]]"
  - "[[wiki/frameworks/herzberg-motivation-hygiene-theory.md]]"
---
# 工作再设计五条实施原则

## 书中定义(原文)

五条实施原则是 JCM 从理论到行动的转化器——每条原则直接瞄准一个或多个核心工作维度，回答"诊断出来后具体该怎么改"的操作性问题。

## 框架全景

```mermaid
graph LR
    subgraph "诊断输入"
        JDS[JDS 诊断结果]
    end
    subgraph "五条实施原则"
        P1[组合任务<br>Combining Tasks]
        P2[形成自然工作单元<br>Natural Work Units]
        P3[建立客户关系<br>Client Relationships]
        P4[纵向加载<br>Vertical Loading]
        P5[开放反馈回路<br>Open Feedback Channels]
    end
    subgraph "影响的核心维度"
        SV[技能多样性]
        TI[任务完整性]
        TS[任务重要性]
        AU[自主性]
        FB[工作反馈]
    end
    JDS --> P1
    JDS --> P2
    JDS --> P3
    JDS --> P4
    JDS --> P5
    P1 --> SV
    P1 --> TI
    P2 --> TI
    P2 --> TS
    P3 --> FB
    P3 --> SV
    P3 --> AU
    P4 --> AU
    P5 --> FB
```

## 核心构成要素

### 原则一：组合任务 (Combining Tasks)

将现有碎片化任务合并为更大的工作模块。

> Both the skill variety and the task identity of a job can be increased by putting together existing, fractionalized tasks to form new and larger modules of work.

当多个任务被组合成一个大的工作模块时，技能多样性几乎必然增加——因为不同的子任务通常涉及不同的技能。同时，任务完整性也改善了——员工能认同完整的产品或服务。

**操作要点**：不是简单地把更多相同类型的任务堆在一起——那样只增加工作量不增加多样性。关键是合并**不同类型**的任务，让员工从"做一个工序"变成"做一件完整的事"。

### 原则二：形成自然工作单元 (Forming Natural Work Units)

将工作任务安排为逻辑上或内在上具有意义的组。

> When work is formed into "natural" units, the items of work handled by employees are arranged into logical or inherently meaningful groups.

例如，让每个键控穿孔员持续负责特定部门或账户，而非随机分配工作。这同时增加了任务完整性（"我的部门/账户的整体情况"）和任务重要性（"这个部门的运作依赖我"）。

**操作要点**：识别工作流的自然边界——地理、客户、产品线、账户类型——并将这些边界作为分配工作的基础。

### 原则三：建立客户关系 (Establishing Client Relationships)

让员工直接接触其工作的客户，并赋予他们持续管理这些关系的责任。

> Client relationships could be established for the keypunch operator job by giving the keypunchers personal responsibility for managing their relationships with specific client departments.

这是一个多目标原则——它同时改善反馈（客户直接给出反应）、技能多样性（管理关系需要新技能）和自主性（员工自己决定如何管理客户关系）。

### 原则四：纵向加载 (Vertically Loading the Job)

将原先属于管理层的责任和权力向下推给员工。

> When a job is vertically loaded, autonomy increases. Workers are given increased control over the work by "pushing down" responsibility and authority that formerly were reserved for higher levels of management.

纵向加载的实质是**缩小"做"和"控制"之间的差距**。具体的做法包括：让员工自行决定工作方法、自行检查质量、自行排定日程、自行处理异常情况。

### 原则五：开放反馈回路 (Opening Feedback Channels)

移除阻碍员工获取自然绩效数据的障碍，或创造新通道让员工从工作本身学习自己的表现。

> In virtually all jobs there are ways to open channels of feedback to help employees learn how they are performing and whether their performance is improving or deteriorating over time.

与"多给主管反馈"不同，开放反馈回路强调的是**来自工作本身的反馈**——这种反馈更即时、更私密、更增加个人控制感。例如：让员工自己检查质量（而非由独立检验部门在别处检查）、让员工看到最终客户的使用情况、将绩效数据直接提供给执行者而非仅给主管。

## 工作原理

### 原则与维度的对应关系

| 原则 | 主要影响的核心维度 | 操作说明 |
|:-----|:------------------|:---------|
| 组合任务 | 技能多样性 ↑、任务完整性 ↑ | 合并碎片化任务为更大模块 |
| 形成自然单元 | 任务完整性 ↑、任务重要性 ↑ | 按客户/地理/产品线组织任务 |
| 建立客户关系 | 反馈 ↑、技能多样性 ↑、自主性 ↑ | 直接接触+持续关系管理 |
| 纵向加载 | 自主性 ↑ | 下放决策权和控制权 |
| 开放反馈回路 | 工作反馈 ↑ | 让绩效数据直达执行者 |

### 从诊断到行动的映射

Hackman & Oldham 的 Fig. 6.3 建立了精确的映射关系：诊断发现哪个核心维度低 → 选择对应的一条或多条原则 → 设计具体干预。例如：
- 自主性低 → 优先用原则四（纵向加载）
- 反馈低 → 优先用原则五（开放反馈回路），可辅以原则三（客户关系自带反馈）
- 任务完整性低 → 优先用原则一（组合任务）和原则二（自然单元）

### 不是"五选一"而是"组合拳"

在实际应用中，五条原则通常组合使用。Treadfree 键控穿孔员的案例中，五个原则被同时应用：组合了键控穿孔和验证任务（原则一），按客户部门分组工作（原则二），让操作员直接管理客户关系（原则三），给予质量检查的自主权（原则四），让操作员看到自己的工作成果和对客户的影响（原则五）。

## 适用条件

1. **已完成系统诊断**：不应在没有 JDS 诊断数据的情况下随意套用原则。必须确认问题在工作设计本身，且员工和组织都已准备就绪
2. **组织系统至少具有适度灵活性**：如果技术系统不允许任务重新组合（刚性自动化）、人事系统不允许工作描述变更、控制系统要求管理层签字确认每一个决策，实施空间将极其有限
3. **管理层愿意放弃部分控制**：尤其是纵向加载——这要求管理者接受"员工可以做出与管理层同等甚至更好的操作决策"
4. **有培训和职业发展系统的配合**：原则实施后，员工需要新技能和支持系统来胜任扩大了的角色

## 局限性

1. **原则是方向而非蓝图**：Hackman & Oldham 明确指出原则提供的是"方向"而非"具体步骤"——如何在一个特定工作情境中"组合任务"或"纵向加载"，需要变革推动者的专业判断和情境知识
2. **依赖变革推动者的能力**：同样的原则在不同推动者手中效果可以天差地别——这与其他变革方法（如标准化流程）的"可复制性"形成对比
3. **不能单独克服系统刚性**：如果组织的技术、人事和控制系统高度刚性，单独应用原则会产生"小变化效应"——变化被系统同化吸收，实际改变微乎其微

## 支撑概念

- [[wiki/concepts/job-diagnostic-survey.md]] — 原则应用的前提：通过 JDS 诊断确定哪些维度需要改善
- [[wiki/concepts/enriched-work-management.md]] — 原则的持续：实施后的管理支持决定了效果是否持续
- [[wiki/concepts/vanishing-effects.md]] — 原则的威胁：即便原则被正确应用，缺乏管理支持也会导致效果消退
- [[wiki/concepts/job-enrichment.md]] — Herzberg 的丰富化传统是 Hackman & Oldham 五原则的理论前驱

## 关联案例

- **Treadfree 键控穿孔员案例**：全书最完整的原则应用演示——通过 JDS 诊断发现问题后，五个原则全部应用展示了从理论到行动、从诊断到评估的完整闭环

## 关联框架

- [[wiki/frameworks/job-characteristics-model.md]] — 五原则的理论基础：每条原则对核心维度的作用直接来自 JCM
- [[wiki/frameworks/herzberg-motivation-hygiene-theory.md]] — Herzberg 的建议（如"建立客户关系"）被 Hackman & Oldham 整合进原则体系并做了系统化改进

## 常见误区

- **误区：将"组合任务"理解为简单的任务堆积**: 很多 HR 在应用组合任务原则时，只是把更多同类型的碎片化任务堆叠在一起，结果增加了工作量而非技能多样性。Hackman & Oldham 强调必须合并不同类型、跨功能的任务，让员工从"做一个工序"变成"做一件完整的事"——这是质的改变而非量的累加。
- **误区：纵向加载时只授权责任不授权权力**: 这是最常见的实施扭曲——管理者将更多的责任和任务下放给员工（纵向加载），却保留了对工作方法、排程和质量标准的控制权。这实质上只是增加了工作量而非真正赋予自主性，员工感受到的是"被加码"而非"被授权"。
- **误区：忽略五条原则之间的协同效应,孤立应用单条原则**: 变革推动者常只选一条最容易实施的原则（如"开放反馈回路"），期待单独产生显著效果。但 Hackman & Oldham 的案例（Treadfree）表明，最大效果来自五条原则的组合应用，因为它们分别作用于不同的核心维度，协同产生心理状态的整体改变。


## 实践含义

工作再设计五原则为HR提供了提升工作激励潜力的可操作工具。当员工反馈工作单调无趣时，HR可以引导管理者应用"合并任务"（增加技能多样性）、"建构自然工作单元"（增强任务完整性）等方式重新设计岗位。例如，将不同环节的工作合并，或让团队负责整个客户项目，从而提升意义感。

在导入原则时，HR需平衡员工自主性与组织效率。"纵向扩展"赋予员工更多计划和控制权，但需要相应的决策能力培训。HR可以结合工作分析，识别哪些岗位的核心维度需要提升，然后制定再设计方案。这些原则也适用于组织重组或新岗位创建——在设计阶段就嵌入激励特征，避免后期被动调整。通过系统应用，HR能够直接影响员工内在动机，降低离职意向。
## 参考文献

- Hackman, J. R. & Oldham, G. R. (1980). Work Redesign. Addison-Wesley, Ch6.
