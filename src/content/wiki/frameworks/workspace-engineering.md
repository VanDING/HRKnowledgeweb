---
type: framework
title: 工作空间工程（Workspace Engineering）
aliases:
  - Three-Layer Model
  - 三层模型
  - 理论-规范-工程
  - Theory-Spec-Engineering
  - 实施基底层
  - 工程约束
description: 工作空间理论、规范与工程之间的正式三层分离——理论不变、规范可检验、工程偶然——以及AI时代五项工程假设的转变
domains:
  - project-theory
  - software-engineering
sources:
  - "Project Theory Initiative (2026), Paper 8"
source_lines:
  - 2100
  - 2374
status: stable
created: 2026-07-21
updated: 2026-07-21
related_concepts:
  - "[[wiki/concepts/representation-fidelity.md]]"
  - "[[wiki/concepts/project-ai-validation.md]]"
  - "[[wiki/concepts/project-configurations.md]]"
related_frameworks:
  - "[[wiki/frameworks/workspace-theory.md]]"
  - "[[wiki/frameworks/project-representation.md]]"
  - "[[wiki/frameworks/project-ontology.md]]"
---

# 工作空间工程（Workspace Engineering）

## 书中定义（原文）

> 工作空间理论回答了"必要条件是什么？"。规范回答了"一个符合规范的实现必须满足什么？"。工程回答了"规范如何被实现？"。依赖是严格向下的。工程不能改变规范。规范不能改变理论。
>
> — Project Theory Initiative (2026), Paper 8, §2.1

## 三层模型

```mermaid
graph TD
    subgraph 抽象层级
        T[**工作空间理论**<br/>Papers 6–7<br/>必要条件是什么？<br/>跨领域·跨技术·跨时代不变]
        S[**工作空间规范**<br/>MUST / SHOULD / MAY<br/>可验证要求<br/>独立于实施方式]
        E[**工作空间工程**<br/>GUI/CLI/API/AI 原生<br/>偶然性实现选择<br/>工程模式]
    end

    T -->|推导| S
    S -->|实现| E
    
    E -.->|不能改变| S
    S -.->|不能改变| T
```

### 各层的成功标准

| 层级 | 回答的问题 | 评估标准 |
|:-----|:-----------|:---------|
| **理论** | 必要条件是什么？ | 逻辑可靠性 |
| **规范** | 实现必须满足什么？ | 可验证性 |
| **工程** | 规范如何被实现？ | 有效性 |

混淆这些标准产生范畴错误——以可用性评估理论，或以逻辑优雅性评估实现。

## 工程约束分类

每一种实施基底层施加的约束，不决定工作空间必须提供什么，而决定提供它有多困难或昂贵。

| 约束类型 | 人类工作空间 | AI 原生工作空间 |
|:---------|:-------------|:----------------|
| **认知约束** | 注意力、记忆、阅读速度、工作时间限制 | Token 上下文窗口、推理延迟 |
| **计算约束** | 人工处理，低吞吐量 | API 速率限制、模型能力上限 |
| **系统约束** | 存储、延迟、安全、规模 | 同上，参数不同 |

> 约束在演化，而规范保持稳定。当存储昂贵时，持久性通过选择性归档来实现。当存储变得便宜时，持久性可以通过全面事件日志来实现。持久性条件没有改变。持久性的工程改变了。

## 工程模式（按 NC 分类）

模式是实施策略，而非理论要求。

| 条件 | 人类基底层模式 | AI 基底层模式 |
|:-----|:---------------|:--------------|
| NC1 使能变化 | GUI 编辑、拖拽、表单 | 结构化 API、状态转换接口 |
| NC2 保持边界 | 工作空间成员、仓库权限 | 系统提示词、代理范围定义 |
| NC3 保持持久性 | 数据库、版本控制历史 | 事件日志、不可变序列 |
| NC4 表征活动 | 看板、列表、时间线 | 活动流、结构化查询接口 |
| NC5 提供准则 | 规则引擎、核对清单 | 准则版本化、可编程策略 |

## AI 时代的五项工程假设转变

> AI 移除了人类认知阈值，改变了工程实现的基本假设，但不改变规范或理论。

| 基底层 | 人类工程假设 | AI 工程转变 | 影响 |
|:-------|:------------|:------------|:-----|
| **协作基底层** | 协调需要通信 → 隐形成本 | 零边际成本协调 | 状态共享取代消息传递 |
| **时间模型** | 工作日/周末/假期 | 24/7/365 持续 | 永久活跃态成为默认 |
| **身份模型** | 1身份=1主体 | N:1 和 1:N 多重性 | 代理分叉和聚合 |
| **记忆模型** | 文档补偿遗忘 | 近乎完美上下文记忆 | 持久性可全面实现 |
| **问责模型** | 个体人类问责 | 分布式问责 | 可追溯性工程变得关键 |

## 理论来源

Paper 8 不扩展项目理论。它桥接理论（Papers 1-7）与工程实现——证明三层分离的重要性，防止理论成为技术的附庸这一常见错误。

## 关联概念

- [[wiki/frameworks/workspace-theory.md]] — 被工程化的规范来源（5 必要条件）
- [[wiki/concepts/representation-fidelity.md]] — 被工程化的表征分类法
- [[wiki/concepts/project-ai-validation.md]] — AI 时代工程假设转变的验证
- [[wiki/frameworks/project-ontology.md]] — 工程不能改变的本体论基础
