---
type: framework
title: 表征理论（Representation as Projection）
aliases:
  - Project Representation
  - 表征作为投影
  - 投影原则
  - 表征铁律
  - T-A-K-E-M 空间
description: 项目表征是项目本体论结构到更低维空间的投影——必然非单射非满射，投影由所丢弃的与所保留的一样多来定义
domains:
  - project-theory
  - knowledge-management
tags:
  - cognition
sources:
  - "Project Theory Initiative (2026), Paper 4"
source_lines:
  - 964
  - 1135
status: stable
created: 2026-07-21
updated: 2026-07-21
related_concepts:
  - "[[wiki/concepts/t-a-k-e-m-space.md]]"
  - "[[wiki/concepts/representation-iron-law.md]]"
related_frameworks:
  - "[[wiki/frameworks/project-ontology.md]]"
  - "[[wiki/frameworks/project-governance.md]]"
  - "[[wiki/frameworks/project-dynamics.md]]"
---

# 表征理论（Representation as Projection）

## 书中定义（原文）

> 一个项目的表征是一个操作性制品——一个计划、一块看板、一个仓库、一份文档、一个仪表板——它选择性地将项目本体论元素的一个子集映射到某个媒介（数字的或物理的）上，为特定目的（协调、记忆、分析、沟通）服务。
>
> 这一区分是本体论的，而非实践性的。表征不是项目的"不完美"或"不完整"版本——仿佛一个更好的工具最终能够完整捕捉项目。表征是一种不同类别的事物：它是一种投影，而投影由它所丢弃的与它所保留的一样多来定义。
>
> — Project Theory Initiative (2026), Paper 4, §3.1

> 投影原则。项目 P 的每一种表征 R 都是一个函数 f: P → R，将 P 的本体论元素与关系的某个子集映射到一个表征媒介上。函数 f 对于 P 的完整本体论结构必然是非单射的、非满射的。f 的像是表征；f 的核（被丢弃的部分）是表征的盲点。
>
> 盲点不是缺陷。它是表征的代价。一个试图保留一切的表征将是项目本身——而这已不是表征，而是被表征之物。
>
> — Project Theory Initiative (2026), Paper 4, §3.3

## 核心洞见

### 表征 ≠ 项目

这是表征理论的根本区分。项目是关系性结构（本体论实体），表征是操作性制品（认知/协调工具）。混淆两者导致了一个普遍的范畴错误：认为更好的工具最终能完整捕捉项目。

### 投影的几何学

一个三维球体的照片是二维投影。它保留了轮廓和阴影，但丢弃了深度和背面。没有任何单一的二维投影能捕捉完整的三维物体。

项目表征同理。一个项目是多维关系性结构（7 元素 + 关系），任何表征都将其投影到更低维空间。每一种投影保留某些关系并丢弃其他关系。

### 表征不完整性的三个结构原因

1. **维度性**：项目状态空间≥7 维，人类认知和计算可处理性限制同时可表征的维度数
2. **关系密度**：项目元素间关系数量庞大、动态性强，无法穷尽表征
3. **观察者依赖性**：不同观察者关心不同方面（投资者→约束，贡献者→活动，用户→可交付物）

## T-A-K-E-M 空间

项目表征沿至少五个不可还原的维度变化。**参见：[[wiki/concepts/t-a-k-e-m-space.md]]**

| 维度 | 焦点 | 范式案例 | 强项 | 弱项 |
|:-----|:------|:---------|:-----|:-----|
| **T** (Time) | 历史与演化 | Git | 可追溯性、问责性 | 当前工作、未来方向 |
| **A** (Action) | 执行与工作流 | Linear | 协调、可见性 | 历史、知识、涌现 |
| **K** (Knowledge) | 信息与连接 | Notion | 检索、组织、可查找性 | 工作流、时间动力学 |
| **E** (Emergence) | 共同创造 | Figma | 创造性、探索 | 过程、治理、完成 |
| **M** (Meaning) | 理解与洞见 | Obsidian | 个人理解、偶然发现 | 行动、协调、治理 |

## 表征铁律

**参见：[[wiki/concepts/representation-iron-law.md]]**

> 产品可以通过实证压力测试来证伪或加强项目理论，但产品不能引入新的本体论原语。

铁律建立了正确的推理方向：**理论 → 表征 → 产品**，而非产品 → 模式 → 理论。

## 理论来源

Paper 4 将项目本体论与表征理论分离，建立了独立于具体工具的表征理论。核心结论：表征多样性不是市场失灵，而是本体论必然。

## 关联概念

- [[wiki/concepts/t-a-k-e-m-space.md]] — 五个表征维度的详细展开
- [[wiki/concepts/representation-iron-law.md]] — 表征铁律的详细陈述
- [[wiki/frameworks/project-ontology.md]] — 被表征的本体论基础
- [[wiki/frameworks/project-governance.md]] — 治理循环的表征性需求（Paper 7）
- [[wiki/frameworks/project-dynamics.md]] — 项目在状态空间中的演化
