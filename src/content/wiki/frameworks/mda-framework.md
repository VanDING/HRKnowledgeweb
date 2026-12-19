---
type: framework
title: MDA 框架（Mechanics-Dynamics-Aesthetics Framework）
aliases:
  - MDA Model
  - Mechanics Dynamics Aesthetics
description: Hunicke, LeBlanc & Zubek 2004 年提出的游戏设计分析框架，区分设计师视角（机制→动态→审美）与玩家视角（审美→动态→机制）
domains:
  - training-development
  - technology-management
sources:
  - "Hunicke, R., LeBlanc, M. & Zubek, R. (2004). MDA: A Formal Approach to Game Design and Game Research. AAAI Workshop."
  - "Kapp, K.M. (2012). The Gamification of Learning and Instruction. Pfeiffer, Ch2-Ch3."
  - "learning-theories.com, Kapp's Three-Layer Gamification Model"
related_concepts:
  - "[[wiki/concepts/gamification.md]]"
  - "[[wiki/concepts/learning-motivation.md]]"
related_frameworks:
  - "[[wiki/frameworks/kapp-gamification-three-layers.md]]"
status: stable
created: 2026-07-09
updated: 2026-07-09
---

# MDA 框架（Mechanics-Dynamics-Aesthetics Framework）

## 框架定位

MDA 框架由 Hunicke、LeBlanc 和 Zubek（2004）在游戏设计研究社区提出，为理解游戏和游戏化系统中的设计-体验关系提供了统一的语言。该框架的核心洞见是：设计师和体验者的视角是镜像的。

## 核心组件

### 三层结构

| 层次 | 定义 | 设计师视角 | 玩家视角 |
|:-----|:-----|:-----------|:---------|
| **机制（Mechanics）** | 系统的规则和数据模型 | 设计的起点 | 最后感知 |
| **动态（Dynamics）** | 机制在运行中涌现的行为模式 | 设计的中间层 | 中间感知 |
| **审美（Aesthetics）** | 玩家体验到的情感反应 | 设计的目标 | 直接感知 |

### 八类游戏审美（Eight Kinds of "Fun"）
| 审美类型 | 体验描述 | 应用于培训的示例 |
|:---------|:---------|:----------------|
| 感觉（Sensation） | 感官刺激 | 模拟器的真实感 |
| 幻想（Fantasy） | 想象的世界 | 角色扮演类学习 |
| 叙事（Narrative） | 驱动的情节 | 情节驱动的案例学习 |
| 挑战（Challenge） | 克服障碍 | 难度逐级上升的练习 |
| 伙伴（Fellowship） | 社交框架 | 团队竞赛 |
| 发现（Discovery） | 探索未知 | 探索式学习路径 |
| 表达（Expression） | 自我表达 | 创建个性化方案 |
| 臣服（Submission） | 进入另一个世界 | 工作模拟的"沉浸感" |

## 运作机制

```mermaid
graph LR
    subgraph 设计师视角
        M[Mechanics<br>机制] --> D[Dynamics<br>动态] --> A[Aesthetics<br>审美]
    end
    subgraph 玩家视角
        A2[Aesthetics<br>审美] --> D2[Dynamics<br>动态] --> M2[Mechanics<br>机制]
    end
```

核心供需关系：设计师通过设计"机制"来创造"动态"（运行时的行为模式），最终目标是为玩家营造期望的"审美"（情感体验）。玩家则反过来从"审美"开始感知游戏，通过体验"动态"来理解（甚至推导出底层的"机制"。

## 优缺点

### 优势
- 为游戏化学习设计提供了从意图到落地的完整分析路径
- 强调了体验设计（审美）作为终端目标，而非技术或功能
- 可跨领域应用于培训、UX、激励设计

### 局限
- 机制→审美间的推导关系缺乏工程化的设计方法
- 同一机制引出的动态在不同玩家群体中可能产生完全不同审美
- 在培训场景中，"娱乐性"与"学习目标的干扰"之间需要进一步平衡

## 相关案例
- 暂无

## 参考文献
- Hunicke, R., LeBlanc, M. & Zubek, R. (2004). MDA: A formal approach to game design and game research. AAAI Workshop.
- Kapp, K.M. (2012). The Gamification of Learning and Instruction. Pfeiffer, Ch2-Ch3.
- learning-theories.com. "Kapp's Three-Layer Gamification Model." Retrieved from learning-theories.com.
