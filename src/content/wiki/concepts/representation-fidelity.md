---
type: concept
title: 表征忠实性（Representation Fidelity）
aliases:
  - 显式-可推断-外部
  - Explicit-Inferable-External
  - 表征分类法
  - 表征需求分类法
  - 表征完整性
description: 项目本体论七种元素在工作空间中必须被表征的三种类别——显式（必须直接表示）、可推断（可从显式元素推导）、外部（不能在工作空间内表示）
domains:
  - project-theory
  - knowledge-management
sources:
  - "Project Theory Initiative (2026), Paper 7"
source_lines:
  - 1873
  - 2047
status: stable
created: 2026-07-21
updated: 2026-07-21
related_concepts:
  - "[[wiki/concepts/t-a-k-e-m-space.md]]"
  - "[[wiki/concepts/representation-iron-law.md]]"
related_frameworks:
  - "[[wiki/frameworks/project-representation.md]]"
  - "[[wiki/frameworks/workspace-theory.md]]"
  - "[[wiki/frameworks/project-ontology.md]]"
  - "[[wiki/frameworks/project-governance.md]]"
---

# 表征忠实性（Representation Fidelity）

## 书中定义（原文）

> 一个工作空间，如 Paper 6 所确立的，是一种衍生的操作环境，满足五个必要条件。这些条件中的两个——表征活动和提供准则——是显式表征性的。其他三个——使能变化、保持边界、保持持久性——是需要表征来被验证的操作性条件，但本身并非表征性要求。
>
> — Project Theory Initiative (2026), Paper 7, §3.2

## 表征分类法

对于七种本体论元素中的每一种，推导问道：项目可以在一个不显式表征该元素的工作空间中被忠实支持吗？

| 类别 | 定义 | 包含元素 |
|:-----|:------|:---------|
| **显式（Explicit）** | 必须被直接表示——否则治理或演化无法运作，且没有其他元素可以替代 | 活动、准则 |
| **可推断（Inferable）** | 不需要被直接表示——可以从显式表示的元素中推导出来 | 主体、模式、边界、约束 |
| **外部（External）** | 不能在工作空间中被直接表示——观察者依赖、不同本体论领域 | 识别 |

### 显式元素

**活动**。在所有表征系统中被普遍视为第一性原语的唯一原语。没有活动的显式表示，没有任何东西可以从中推导出任何其他东西。

**准则**。治理的判断阶段据以评估的标准。为了使工作空间支持集成治理，准则必须在其内被表示。

### 可推断元素

| 元素 | 推断方式 | 不完美性 |
|:-----|:---------|:---------|
| **主体** | 从活动中推断——实施活动的代理即主体 | 不活跃主体不可见（沉默的所有者） |
| **模式** | 从活动和主体关系中随时间推断 | 涌现属性不可还原 |
| **边界** | 从被表示的活动与主体范围中推断 | 边界可被工作空间实例化 |
| **约束** | 从活动失败和准则比较中部分推断 | 显式表示增加治理能力 |

### 外部元素

**识别**（《Paper 1, D8》）：观察者依赖的判断——不能在工作空间内被表示，因为工作空间不能包含观察者本身。

## 忠实性

> 完整表征既不可能也不可取（Paper 7, §5.2）。

```mermaid
graph LR
    subgraph 项目本体论
        A[活动] --- R[准则]
        A --- S[主体]
        A --- P[模式]
        A --- B[边界]
        A --- C[约束]
        ID[识别] --- R
    end

    subgraph 工作空间表征
        EX[显式] --> A
        EX --> R
        IN[可推断] --> S
        IN --> P
        IN --> B
        IN --> C
        EXT[外部] -.->|不可表征| ID
    end
```

## 表征与治理的关系

> 活动与准则是共同充分闭合治理循环的（Paper 7, §6.2）。

治理循环的感知阶段需要活动（感知对象），判断阶段需要准则（评估标准）。当且仅当活动与准则都被显式表示时，工作空间原生地支持完整的治理循环。

## 四个能力层级

层级不改变本体论。能力层级是工程选择，而非理论要求。

| 层级 | 描述 | 表征能力 |
|:-----|:------|:---------|
| 1 | 仅显式 | 活动+准则 |
| 2 | 显式+可推断 | 主体、模式从数据中推导 |
| 3 | 显式+可推断+显式扩展 | 边界和约束也被显式表示 |
| 4 | 自适应表征 | 根据观察者需求调整投影 |

## 关联概念

- [[wiki/frameworks/project-representation.md]] — 表征作为投影的完整框架
- [[wiki/concepts/t-a-k-e-m-space.md]] — T-A-K-E-M 是表征沿哪些维度变化
- [[wiki/concepts/representation-iron-law.md]] — 表征铁律约束工具设计
- [[wiki/frameworks/workspace-theory.md]] — NC4 和 NC5 是显式表征条件
- [[wiki/frameworks/project-governance.md]] — 活动与准则共同充分闭合治理循环
