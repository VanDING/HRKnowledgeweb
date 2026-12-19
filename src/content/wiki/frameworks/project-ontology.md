---
type: framework
title: 项目本体论（7 元素）
aliases:
  - Project Ontology
  - 关系性项目本体论
  - 七元素本体论
  - 7 Elements of Project Ontology
description: 项目是动态维持的组织模式，由四种原语（主体、意图、活动、约束）构成、由边界框定、以涌现的模式为结构、通过观察者的识别而被承认
domains:
  - project-theory
  - project-management
sources:
  - "Project Theory Initiative (2026), Paper 1, §3"
source_lines:
  - 82
  - 128
status: stable
created: 2026-07-21
updated: 2026-07-21
related_concepts:
  - "[[wiki/concepts/project-configurations.md]]"
related_frameworks:
  - "[[wiki/frameworks/project-dynamics.md]]"
  - "[[wiki/frameworks/project-governance.md]]"
  - "[[wiki/frameworks/systems-theory.md]]"
  - "[[wiki/frameworks/complex-adaptive-systems.md]]"
---

# 项目本体论（7 元素）

## 书中定义（原文）

> 项目是一种动态维持的组织模式，由四种原语——主体、意图、活动、约束——构成，由边界框定，以涌现的模式为结构，并通过观察者的识别而被承认为项目。
>
> 这是一种关系性本体论。七种元素中没有一种是被孤立定义的。每种元素都通过与他者的关系来定义。主体是意图的承担者和活动的执行者。意图是导向活动的方向性。活动是实现意图的"做"。约束塑造了活动展开的空间。边界区分了项目之内与项目之外。模式是诸元素之间涌现的关系结构。识别是观察者依赖的判断——"这个配置构成了一个项目"。
>
> — Project Theory Initiative (2026), Paper 1, §3.1

## 结构概览

```mermaid
graph TD
    subgraph 四种原语
        A[主体<br/>Actor] --- I[意图<br/>Intention]
        A --- AC[活动<br/>Activity]
        I --- C[约束<br/>Constraint]
        AC --- C
    end

    B[边界<br/>Boundary] --- 原语组
    subgraph 原语组
        A; I; AC; C
    end
    
    P[模式<br/>Pattern] -.->|涌现于| 原语组
    R[识别<br/>Recognition] -.->|观察者依赖| P
```

## 七种元素的定义

### 四种原语（不可还原）

| 元素 | 定义 | 关键区分 |
|:-----|:------|:---------|
| **主体（Actor）** | 意图的承担者与活动的执行者。不由"是人类"定义——AI 代理、团队、企业均可为主体。重要的是关系性位置，而非基底层属性。 | 主体是人、AI 还是组织不影响其本体论地位 |
| **意图（Intention）** | 朝向期望状态的方向性加上追求它的承担。区分**明示意图**（方向显式表达）与**感受意图**（内在动机状态）。AI 拥有明示意图但可能缺少感受意图。 | 动机对意图是否必要？不——显式方向+有约束力的承担即足够 |
| **活动（Activity）** | 工作的执行——改变项目状态的"做"。在四种原语中活动具有特殊地位：它是唯一在所有工具中被普遍视为第一性原语的原语。主体、意图、约束可以是隐含的；活动不能被移除。 | 活动是 perdurant（通过时间展开） |
| **约束（Constraint）** | 对可能行动空间的限制。可以是内部（自设规则、预算）或外部（物理法则、法规）。约束对项目存在来说并非定义上必要——某些项目（如知识工作）可在几乎零显式约束下运作。 | 约束不是必需的；但只要有，就在本体论上属于约束 |

### 结构性条件与涌现

| 元素 | 类型 | 定义 |
|:-----|:-----|:------|
| **边界（Boundary）** | 结构性条件 | 系统与环境之间的自创生区分——项目之内 vs 项目之外。不是第四种原语。边界并不仅仅是主体和活动的集合；一个空仓库即使内部没有任何活动时仍然有边界。 |
| **模式（Pattern）** | 涌现结构 | 从主体、活动和约束的互动中随时间涌现的关系结构。模式不是被直接设计的。是忒修斯之船悖论中持续存在的东西——只要组织关系（模式）保持连续性，项目就保持其同一性。 |
| **识别（Recognition）** | 观察者依赖 | "这个配置构成了一个项目"的判断。识别是外在于项目的——项目作为有组织的模式客观存在，无论是否有人识别它。客观存在与社会识别之间的区分：一个孤立进行的秘密研究项目确实是一个项目，即使没有外部观察者将其识别为项目。 |

## 关系性本体论

> 七种元素中没有一种是被孤立定义的。每种元素都通过与他者的关系来定义。

- 主体 = 意图的承担者 + 活动的执行者
- 意图 = 导向活动的方向性
- 活动 = 实现意图的"做"
- 约束 = 塑造活动展开的空间
- 边界 = 区分项目之内与之外
- 模式 = 诸元素之间涌现的关系结构
- 识别 = 观察者依赖的判断

## 理论来源

该本体论源自规范源 `_Project Theory v1.0 Canonical.md`，是 Project Theory Initiative 的核心贡献。它建立了项目管理历史上一直缺乏的本体论基础。

## 关联概念

- [[wiki/concepts/project-dynamics.md]] — 项目在状态空间中的演化（Paper 2 直接扩展本体论）
- [[wiki/concepts/project-governance.md]] — 作为调节的治理（Paper 3 应用本体论治理）
- [[wiki/frameworks/systems-theory.md]] — 系统论提供了整体/部分/反馈的词汇
- [[wiki/frameworks/complex-adaptive-systems.md]] — CAS 理论中的涌现和适应
