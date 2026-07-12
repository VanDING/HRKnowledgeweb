---
type: framework
title: 工作记忆模型 (Baddeley's Working Memory Model)
aliases: ["working memory model", "Baddeley模型", "Baddeley工作记忆"]
description: "包含中央执行, 语音回路, 视空模板和情景缓冲器的动态记忆加工系统"
domains: ["training-development", "hr-analytics"]
tags: ["记忆", "工作记忆", "认知"]
sources:
  - "Sternberg & Sternberg (2016): Ch5"
source_lines: [9350, 9530]
status: draft
created: 2026-07-05
updated: 2026-07-05
related_concepts:
  - "[[wiki/concepts/attention-definition.md]]"
  - "[[wiki/concepts/short-term-memory.md]]"
related_frameworks:
  - "[[wiki/frameworks/multistore-memory-model.md]]"
---

# 工作记忆模型 (Baddeley's Working Memory Model)

## 书中定义（原文）

> The working-memory concept establishes a more dynamic view, whereby working memory serves not only to hold information but also to process that information.
>
> — Sternberg & Sternberg, Cognitive Psychology 7e, Ch5

## 框架全景

Baddeley和Hitch（1974）提出的工作记忆模型是对Atkinson-Shiffrin多存储模型中短时记忆概念的实质性扩展。工作记忆不仅是被动存储信息的"容器"，而且是主动加工信息的系统。

```mermaid
graph TD
    CE[中央执行 Central Executive<br/>注意分配与调控] --> PL[语音回路 Phonological Loop<br/>言语信息暂存/复述]
    CE --> VS[视空模板 Visuospatial Sketchpad<br/>视觉空间信息暂存]
    CE --> EB[情景缓冲器 Episodic Buffer<br/>多源信息整合]
    PL --> LTM[长时记忆]
    VS --> LTM
    EB --> LTM
```

## 核心构成要素

### 1. 中央执行（Central Executive）

中央执行是工作记忆的核心，负责注意分配和资源调控（Sternberg & Sternberg, 2016: Ch5）。它协调语音回路、视空模板和情景缓冲器的活动，决定哪些信息应被注意、加工或忽略。神经科学研究表明中央执行功能主要依赖前额叶皮层。

### 2. 语音回路（Phonological Loop）

语音回路主要负责短暂存储言语信息，用于言语理解和声学复述（Sternberg & Sternberg, 2016: Ch5）。它由两个子成分组成：语音存储（phonological store）保持记忆痕迹约1-2秒，发音控制过程（articulatory control process）通过复述防止记忆衰退。语音回路的神经基础涉及左侧额叶外侧、顶下叶和颞叶。

### 3. 视空模板（Visuospatial Sketchpad）

视空模板负责短暂保持视觉图像和空间信息（Sternberg & Sternberg, 2016: Ch5）。例如，回忆朋友的面孔或在心理上导航一个房间。它处理视觉（what）和空间（where）两个维度的信息。

### 4. 情景缓冲器（Episodic Buffer）

情景缓冲器是模型后来增加的组件，解释工作记忆如何整合来自不同来源的信息——工作记忆内部的信息、长时记忆、视空模板和语音回路（Sternberg & Sternberg, 2016: Ch5）。它的运作涉及双侧额叶和颞叶（包括左侧海马）。

## 工作原理

工作记忆的各组件协同工作：中央执行分配注意力，决定哪些信息进入加工；语音回路和视空模板分别处理言语和视觉信息；情景缓冲器将这些信息整合为有意义的整体。工作记忆的容量有限——语音回路约2秒的语音信息，视空模板约3-4个物体的空间信息。工作记忆与长时记忆之间存在双向交互：长时记忆中的知识可被激活进入工作记忆，而工作记忆中经过加工的信息可通过巩固进入长时记忆。

## 适用条件

1. **培训设计** — 工作记忆容量有限，培训内容应分批呈现，避免认知超载
2. **工作设计** — 多任务工作需要考虑工作记忆不同组件的局限性
3. **绩效评估** — 复杂任务需要同时使用工作记忆的多个组件

## 局限性

1. 中央执行的功能描述较为抽象，对其内部运作机制的说明不够精确
2. 情景缓冲器的加入虽然弥补了信息整合的解释缺陷，但其具体运作机制仍在研究中
3. 模型对个体差异（如工作记忆容量的高低差异）的解释力有限

## 支撑概念

- [[wiki/concepts/short-term-memory.md|Short-Term Memory]] — 工作记忆的前身概念
- [[wiki/concepts/attention-definition.md|Attention]] — 中央执行的核心功能是注意分配

## 常见误区

- **误区：将工作记忆等同于短时记忆**：Baddeley模型的核心创新在于工作记忆不仅是存储信息，更是主动加工信息的系统。培训设计如果仅考虑"信息暂存"容量而忽略中央执行的注意分配和情景缓冲器的信息整合需求，容易导致学员认知过载。
- **误区：培训内容一次性灌输，忽视工作记忆容量限制**：工作记忆的语音回路仅能保持约2秒的语音信息，视空模板仅能处理3-4个物体。一次性呈现大量内容的培训方式违背了工作记忆的基本限制——内容需要分批、间隔呈现并预留加工时间。
- **误区：将多任务培训视为高效——忽视中央执行的瓶颈**：要求学员同时处理听觉（语音回路）和视觉（视空模板）信息时，虽然两个子系统可以并行，但中央执行的注意分配能力有限。培训中需要控制信息呈现的通道和节奏，避免注意力争夺降低学习效果。


## 实践含义

在培训课程设计中，HR应当充分依据工作记忆模型来优化学习效率。语音回路和视空模板分别对应处理言语和视觉信息，因此在复杂技能的学习中，采用双通道编码（同时呈现文字和图示）可以减轻单一记忆子系统的负荷。中央执行系统的容量限制决定了信息呈现应分段、清晰且连续。例如在线上模块中，将内容分成5-7分钟的迷你单元，并适时提供总结，避免认知超载。

情景缓冲器负责整合多模态信息为统一心理表征，因此培训设计要包含案例和模拟情景，帮助学习者将碎片知识构建成有意义的结构。在岗位辅导中，管理者应回应新手的信息加工能力，避免一次性给太多指令，而应一步步示范并让员工复述。此外，HR在设计绩效支持工具（如速查表、数字辅助）时，将其视为工作记忆的"外部化"，确保在高压任务中能快速提取关键信息。理解工作记忆的这一模型，可以帮助HR显著提升培训的迁移效果和员工胜任力发展效率。

## 参考文献

- Sternberg, R. J., & Sternberg, K. (2016). *Cognitive Psychology* (7th ed.). Cengage Learning, Ch5.
- Baddeley, A. D., & Hitch, G. (1974). Working memory. *Psychology of Learning and Motivation*, 8, 47–89.
