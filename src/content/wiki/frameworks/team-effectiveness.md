---
type: framework
title: 团队有效性模型(Input-Process-Output)
aliases:
  - Team Effectiveness IPO Model
  - IPO Model
  - 输入-过程-输出模型
  - 团队有效性框架
description: 系统分析团队有效性的核心框架——团队输入通过团队过程转化为团队输出
domains:
  - psychology
  - organizational-behavior
  - team-dynamics
tags:
  - teams
  - team effectiveness
  - IPO model
  - group dynamics
sources:
  - Spector, I-O Psychology 7e, Ch12
source_lines:
  - 13168
  - 13380
status: draft
created: 2026-07-05
updated: 2026-07-05
prerequisites:
  - group-behavior
leads_to:
  - team-leadership-hill
  - group-decision-making
related_concepts:
  - "[[wiki/concepts/group-behavior.md]]"
  - "[[wiki/concepts/group-decision-making.md]]"
  - "[[wiki/concepts/social-loafing.md]]"
  - "[[wiki/concepts/team-leadership-hill.md]]"
  - "[[wiki/playbooks/team-building.md]]"
related_frameworks:
  - "[[wiki/frameworks/situational-leadership.md]]"
  - "[[wiki/frameworks/team-effectiveness-models.md]]"
related_cases:
  - "[[wiki/cases/wall-et-al-autonomous-work-groups.md]]"
---
# 团队有效性模型（Input-Process-Output）

## 书中定义(原文)

输入-过程-输出（IPO）模型是分析团队有效性的核心框架，将团队从构成到产出的全过程分解为输入因素、团队过程和输出结果三个阶段。

## 框架全景

```mermaid
graph LR
    subgraph INPUT[输入因素]
        I1[团队构成<br/>成员KSAO, 人格]
        I2[团队结构<br/>规模, 角色, 规范]
        I3[组织情境<br/>奖励, 资源, 文化]
        I4[任务特征<br/>任务类型, 难度]
    end
    subgraph PROCESS[团队过程]
        P1[沟通与协调]
        P2[凝聚力与信任]
        P3[决策与问题解决]
        P4[冲突管理]
        P5[社会惰化/过程损失]
    end
    subgraph OUTPUT[输出结果]
        O1[任务绩效<br/>质量, 数量, 效率]
        O2[团队可行性<br/>成员满意度, 留任意愿]
        O3[团队创新<br/>新想法, 新流程]
    end
    I1 --> P1
    I2 --> P2
    I3 --> P3
    I4 --> P4
    I1 --> P5
    P1 --> O1
    P2 --> O2
    P3 --> O1
    P4 --> O2
    P5 --> O1
    O2 -.->|反馈| I1
```

## 核心构成要素

### 1. 团队的定义（群体 vs 团队）

Spector 明确区分了群体和团队：

> A work team is a type of work group, but a team has three specific properties: 1. The actions of individuals must be interdependent and coordinated. 2. Each member must have a particular, specified role. 3. There must be common task goals and objectives.
>
> — Spector, I-O Psychology 7e, Ch12

三个关键属性——相互依赖的行动、明确的角色分工、共同的任务目标——将团队与一般群体区分开来。所有团队都是群体，但并非所有群体都是团队。

### 2. 输入因素（Inputs）

- **团队构成**：成员的 KSAO、人格特质（集体主义倾向者更适合团队工作）、多样性
- **团队结构**：规模（影响社会惰化和协调成本）、角色分配、规范
- **组织情境**：奖励系统、培训支持、信息和技术资源
- **任务特征**：任务的相互依赖程度、复杂程度、常规性

### 3. 团队过程（Processes）

过程变量是输入转化为输出的关键机制。Spector 重点讨论了几个核心过程变量：

- **凝聚力**（Cohesiveness）——将成员吸引并维系在一起的力之和；高凝聚力群体严格执行规范
- **团队承诺**（Team Commitment）——接受团队目标、愿意努力、希望留任
- **团队心理模型**（Team Mental Model）——成员对任务、团队、设备和情境的共同理解
- **团队冲突**（Team Conflict）——合作型冲突（开放分享）有益，竞争型冲突有害
- **过程损失**（Process Loss）——与生产无直接关系的活动耗费的时间和精力

### 4. 输出结果（Outputs）

- **任务绩效**——质量、数量、效率等可衡量产出
- **团队可行性**——成员满意度、留任意愿、团队生存能力
- **团队创新**——新想法、新流程、新产品的引入

### 5. 自主工作团队（Autonomous Work Teams）

**Spector（2017）的视角**：Spector 专门讨论了自主工作团队——一种以完整产品组装为单元的团队组织形式。Wall 等人（1986）在糖果厂的准实验表明，自主工作团队在满意度上优于传统团队，在生产力上持平，但因监督人员减少而成本效率更高。自主工作团队的特征包括岗位轮换、自我质检、参与人事决策和教练型主管。

## 适用条件

- 组织在从个人工作模式转向团队工作模式时
- 现有团队遇到绩效瓶颈——评估是输入问题还是过程问题
- 团队培训需求诊断——识别团队过程中的薄弱环节
- 团队重新设计——改变输入因素（如构成、规模、任务分配）

## 局限性

- IPO 模型的线性简化忽略了输入-过程-输出之间的循环反馈关系
- 过程变量对不同类型的输出有不同的影响——如凝聚力对满意度的预测力强于对绩效的预测力
- 不同类型的团队（如管理团队 vs 生产团队 vs 虚拟团队）可能需要不同的 IPO 要素配置
- 跨层次问题——团队层面变量和个人层面变量的关系需要多层分析（HLM/MLM）

## 支撑概念

- [[wiki/concepts/group-behavior.md]] — 群体行为规律是团队有效性的微观基础
- [[wiki/concepts/group-decision-making.md]] — 决策质量是 IPO 模型中过程阶段的核心变量
- [[wiki/concepts/social-loafing.md]] — 过程损失的一种关键形式
- [[wiki/concepts/group-behavior.md]] — 凝聚力影响绩效和满意度双路径

## 关联案例

- [Wall 等人（1986）自主工作团队研究（Ch12）]——IPO 模型的实证案例，自主团队在满意度上更优

## 常见误区

- **误区：只重过程忽视输入**: 团队建设时只关注沟通、协作等过程变量，却未确保任务设计、资源、成员胜任力等输入条件。
- **误区：输出指标单一化**: 仅用任务绩效衡量团队有效性，忽略成员满意度、成长及关系结果。
- **误区：过程干预一刀切**: 对所有团队强制推行同样的“团队建设活动”，无视输入条件（如任务类型、成员多样性）。


## 实践含义

HR在组建和干预团队时，应基于Input-Process-Output模型进行系统性诊断。首先关注输入变量：任务明确性、成员构成（技能多样性与人格搭配）、资源支持及组织文化。例如，在组建项目团队时，HR可借助人格测评工具确保成员在开放性和尽责性上的互补，同时明确角色分工以减少过程损耗。此外，也要评估团队自主权程度，避免过度管控削弱团队能动性。

团队过程维度是HR介入的关键地带。沟通秩序、冲突管理、决策质量、协调机制等过程变量直接影响输出效率。HR应促进建立团队契约和反馈机制，并培训管理者引导建设性冲突。在输出端，既要评估任务绩效，也要关注团队活力和成员成长。通过定期开展过程复盘，识别妨碍协作的瓶颈（如沟通断层），从而循环优化团队有效性。在组织变革期，此模型尤能帮助团队快速适应新任务环境。

## 参考文献

- Spector, P. E. (2017). *Industrial and Organizational Psychology: Research and Practice* (7th ed.). Wiley, Ch12.
