---
type: framework
title: AI Agent 矩阵（AI Agent Matrix）
aliases:
  - AI Agent 分类矩阵
description: 按自主性与复杂度对 AI Agent 类型进行分类的二维矩阵框架
domains:
  - technology-management
  - strategic-hrm
  - hr-analytics
  - training-development
sources:
  - "AI人力资源转型模块 模块5：AI信息雷达"
related_frameworks:
  - "[[wiki/frameworks/information-alchemy-pipeline.md]]"
  - "[[wiki/frameworks/ai-info-radar.md]]"
  - "[[wiki/frameworks/human-ai-collab-mechanism.md]]"
related_concepts:
  - "[[wiki/concepts/ai-in-hr.md]]"
status: stable
created: 2026-07-09
updated: 2026-07-09
---

# AI Agent 矩阵（AI Agent Matrix）

## 来源原文

> AI Agent 矩阵从两个维度对智能代理进行分类：自主性（Autonomy）和复杂度（Complexity）。自主性衡量 Agent 在无需人工干预下完成任务的能力；复杂度衡量 Agent 能够处理的任务类型和环境适应能力。

AI Agent 矩阵为组织选择和设计 AI Agent 提供了分类框架，帮助 HR 和技术团队理解不同 Agent 类型的能力边界和适用场景。

## 核心组件

### 二维分类轴
| 维度 | 低端 | 高端 | 关键区分 |
|:-----|:-----|:-----|:---------|
| **自主性** | 规则驱动、被动响应 | 自学习、主动决策 | 是否需要人类批准每一步 |
| **复杂度** | 单任务、确定性环境 | 多任务、动态环境 | 能否处理未预定义的场景 |

### Agent 类型象限

| 象限 | 低复杂度 | 高复杂度 |
|:----|:---------|:---------|
| **低自主性** | 脚本机器人 | 半自主智能助手 |
| **高自主性** | 专业 Agent | 通用自主 Agent |

## 运作机制

```mermaid
quadrantChart
    title AI Agent Matrix
    x-axis 低复杂度 --> 高复杂度
    y-axis 低自主性 --> 高自主性
    quadrant-1 专业Agent
    quadrant-2 通用自主Agent
    quadrant-3 脚本机器人
    quadrant-4 半自主智能助手
```

## 优缺点

### 优势
- 为技术选型提供直观的分类框架
- 统一组织内部对 Agent 类型理解的语言

### 局限
- 自主性与复杂度并非完全独立维度
- 新型 Agent 可能模糊象限边界

## 相关案例
- 暂无

## 参考文献
- AI人力资源转型模块：模块5：AI信息雷达
