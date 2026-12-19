---
type: framework
title: 遗忘曲线（Forgetting Curve）
aliases:
  - Ebbinghaus Forgetting Curve
  - 艾宾浩斯遗忘曲线
description: Ebbinghaus 1885 年发现的记忆衰减规律：信息遗忘的速度在最初最快，随后逐渐放缓
domains:
  - training-development
  - psychology-foundation
sources:
  - "Ebbinghaus, H. (1885). Über das Gedächtnis. Leipzig: Duncker & Humblot."
  - "learning-theories.com, Retrieval Practice"
related_concepts:
  - "[[wiki/concepts/retrieval-practice.md]]"
  - "[[wiki/concepts/forgetting.md]]"
  - "[[wiki/concepts/memory-consolidation.md]]"
related_frameworks:
  - "[[wiki/frameworks/desirable-difficulties.md]]"
  - "[[wiki/frameworks/blocked-practice.md]]"
status: stable
created: 2026-07-09
updated: 2026-07-09
---

# 遗忘曲线（Forgetting Curve）

## 来源原文

> The forgetting curve is a mathematical formula that describes the decline of memory retention over time. Discovered by Hermann Ebbinghaus in 1885 through experiments on himself, it shows that memory declines exponentially—most forgetting occurs shortly after learning, and the rate of forgetting then gradually slows down.
>
> — Ebbinghaus, H. (1885). Über das Gedächtnis.

## 核心组件

### 遗忘曲线的关键特征
| 特征 | 描述 | 数值（Ebbinghaus 原始数据） |
|:-----|:-----|:--------------------------|
| **初始急剧下降** | 学习后第一小时内遗忘最快 | 1小时后仅保留约44% |
| **逐渐放缓** | 随时间推移遗忘速度减慢 | 1天后约33%，6天后约25% |
| **稳定残留** | 被充分编码的信息保留稳定长期记忆 | 1个月后约21% |
| **材料影响** | 有意义材料遗忘速度显著慢于无意义材料 | 诗歌比无意义音节慢2-3倍 |

### 影响遗忘速度的因素
- **编码深度**：深层加工（语义编码）比浅层加工遗忘更慢
- **重复间隔**：间隔重复比集中重复更有效对抗遗忘
- **意义关联**：与已有知识联系越丰富，遗忘越慢
- **睡眠**：睡眠期间的记忆巩固可显著减缓遗忘
- **提取练习**：主动回忆比被动重读更有效减缓遗忘

## 运作机制
遗忘曲线揭示了记忆的幂律衰减模式：信息被编码后的最初几小时是记忆保存的关键窗口，此后曲线趋于平缓。有效的学习设计应该在遗忘曲线的"陡峭段"进行干预，通过间隔提取、睡眠巩固和精细加工来减缓遗忘。

## 优缺点

### 优势
- 基础性的实验发现，跨材料类型和跨文化稳定复现
- 对教育、培训、技能保持有直接且实用的指导价值
- 数据驱动：有精确的数学模型支持（幂律/指数函数拟合）

### 局限
- 使用无意义音节作为材料可能会低估有意义材料的保持率
- 不同记忆类型（程序性/语义性/情景性）的遗忘曲线形状不同
- 个体差异（工作记忆容量、元认知能力）未被充分纳入模型

## 相关案例
- 暂无

## 参考文献
- Ebbinghaus, H. (1885). Über das Gedächtnis. Duncker & Humblot.
- learning-theories.com. "Retrieval Practice." Retrieved from learning-theories.com.
- Murre, J.M.J. & Dros, J. (2015). Replication and analysis of Ebbinghaus' forgetting curve. PLoS ONE, 10(7), e0120644.
