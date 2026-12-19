---
type: framework
title: 认知偏见法典 (Cognitive Bias Codex)
aliases:
  - cognitive bias codex
  - 认知偏见法典
  - Benson bias taxonomy
description: Buster Benson 对 200+ 认知偏见的系统分类框架——将偏见归纳为4大元问题(信息过多, 意义不足, 需快速行动, 记忆限制)
domains:
  - organizational-behavior
  - decision-making
  - hr-analytics
  - performance-management
  - selection
tags:
  - cognitive-bias
  - decision-making
sources:
  - Benson, B. (2016). Cognitive bias cheat sheet. Better Humans.
  - Benson, B. (2019). Pocket Biases.
  - Kahneman, D. (2011). Thinking, Fast and Slow. FSG, Ch1-Ch10(系统 1 与系统 2 的认知偏差)
  - Tversky, A. & Kahneman, D. (1974). Judgment under Uncertainty. Science, 185(启发式与偏差研究纲领)
  - Ariely, D. (2008). Predictably Irrational. HarperCollins, Ch1-Ch6(可预测的非理性行为)
provenance: mined
source_kb: busterbenson.com/piles/cognitive-biases
source_kb_url: https://busterbenson.com/piles/cognitive-biases
confidence: confirmed
mining_date: 2026-07-05
status: stable
created: 2026-07-05
updated: 2026-07-09
related_concepts:
  - "[[wiki/concepts/anchoring-bias.md]]"
  - "[[wiki/concepts/confirmation-bias.md]]"
  - "[[wiki/concepts/decision-making-biases.md]]"
  - "[[wiki/concepts/dunning-kruger-effect.md]]"
  - "[[wiki/concepts/fundamental-attribution-error.md]]"
  - "[[wiki/concepts/halo-effect.md]]"
  - "[[wiki/concepts/heuristics.md]]"
related_frameworks:
  - "[[wiki/frameworks/attribution-theory.md]]"
  - "[[wiki/frameworks/prospect-theory.md]]"
---
# 认知偏见法典 (Cognitive Bias Codex)

## 框架定位

认知偏见法典 (Cognitive Bias Codex) 是 Buster Benson (2016) 开发的系统性分类框架，将 200+ 已知认知偏见归纳为 4 大元问题和 13 种应对策略的层级结构，揭示了偏见并非随机错误而是认知捷径的系统性副产品。

## 框架结构

```mermaid
graph TD
    A[4 大元问题] --> B1[信息过多]
    A --> B2[意义不足]
    A --> B3[需快速行动]
    A --> B4[记忆限制]
    B1 --> C1[重复/突显的内容被注意]
    B1 --> C2[怪异内容更显眼]
    B1 --> C3[变化被注意]
    B1 --> C4[确认信念的细节]
    B1 --> C5[他人的缺陷]
    B2 --> C6[在稀疏数据中找故事]
    B2 --> C7[信息缺口被泛化]
    B2 --> C8[熟悉的事物被想象]
    B2 --> C9[概率被简化]
    B2 --> C10[对他人想法的主观推断]
    B2 --> C11[心智投射过去与未来]
    B3 --> C12[优先做"重要的"]
    B3 --> C13[即时优于延迟]
    B3 --> C14[兴趣驱动完成]
    B3 --> C15[维护自主与地位]
    B3 --> C16[简单完整优于复杂模糊]
    B4 --> C17[事后强化记忆]
    B4 --> C18[丢弃具体以形成概括]
    B4 --> C19[事件简化为关键要素]
    B4 --> C20[通过差异化存储记忆]
```

## 元框架: 四元问题

### 问题 1：信息过多 — 过滤机制
关注重复和突显的内容、怪异内容、变化、确认信念的细节、他人的缺陷。

### 问题 2：意义不足 — 填补机制
在稀疏数据中找故事、泛化信息缺口、想象熟悉的事物、简化概率、推断他人想法、心智投射过去/未来。

### 问题 3：需要快速行动 — 跳结论机制
优先做"重要"的事、即时优于延迟、兴趣驱动完成、维护自主与地位、简单完整优于复杂模糊。

### 问题 4：记忆限制 — 强化机制
事后强化记忆、丢弃具体以形成概括、将事件简化为关键要素、通过差异化存储记忆。

## 学派分歧

### Benson 的分类学路径：元问题驱动的偏见法典

Benson（2016, 2019）的认知偏见法典是一个**元框架**——它不是提出新的偏见，而是将 200+ 已知偏见归纳为 4 个根本的认知限制（信息过多、意义不足、需快速行动、记忆限制）。Benson 的核心洞见是：**偏见不是大脑的"bug"，而是"feature"**。每种偏见都是认知捷径，在大多数情况下节省时间和能量，只是在某些特定情境下导致系统性偏离理性。这一分类法为 HR 和教育领域提供了实用的偏见诊断工具。

### Kahneman & Tversky 的双系统路径：系统 1 与系统 2

Kahneman（2011）在《Thinking, Fast and Slow》中从**认知心理学**的角度提出了不同的解释框架：偏见来源于**系统 1**（快速、直觉、自动）和**系统 2**（缓慢、理性、分析）之间的互动。Kahneman 认为，偏见不是因为信息过载或时间压力，而是因为系统 1 在无意识中自动运作——我们甚至不知道自己正在使用启发式推理。

与 Benson 的分类不同，Kahneman 不将偏见按"认知问题"分类，而是按**启发式类型**分类：可用性启发、代表性启发、锚定与调整。Kahneman 更关注偏见的**心理机制**而非其功能来源。他还提出了"认知放松"（cognitive ease）、"峰终定律"（peak-end rule）等独特概念，这些都是 Benson 框架中未涵盖的。

### Ariely 的行为经济学路径：可预测的非理性

Ariely（2008）在《Predictably Irrational》中从**行为经济学**出发，关注偏见在**经济决策和市场行为**中的表现。他通过精妙的实验揭示了消费者和员工在金钱、激励、所有权等领域的系统性非理性行为——如"免费的诱惑"、"所有权效应"、"社会规范的边界"等。Ariely 的独特贡献在于展示了偏见不是实验室现象，而是日常经济行为中的普遍模式。

与 Benson 的抽象分类和 Kahneman 的认知机制不同，Ariely 更强调偏见的**情境特征**——同样的偏见在不同情境下可能产生相反的效应。他的研究为 HR 提供了具体场景化的洞察（如薪酬设计中的锚定效应、激励设计中的社会规范 vs 市场规范）。

### 三视角对比

| 视角 | 偏见的本质 | 分类方式 | 实践应用方向 |
|:-----|:----------|:---------|:------------|
| **Benson（分类学）** | 认知捷径的系统性副产品 | 4 大元问题（功能导向） | 培训、流程设计 |
| **Kahneman & Tversky（认知心理学）** | 系统 1 的自动启发式 | 启发式类型（机制导向） | 决策干预、nudge 设计 |
| **Ariely（行为经济学）** | 可预测的非理性行为模式 | 情境/实验类型 | 薪酬、激励、消费场景优化 |

## 实践含义

1. **绩效评估中的偏见管控**：了解偏见法典的 4 大来源，针对每个来源设置防范机制——信息过多（结构化评估表）、意义不足（多源证据）、行动过快（强制延迟评估）、记忆限制（持续记录制度）

2. **面试官培训的框架**：将 4 元框架作为面试偏差培训的底层逻辑

3. **变革沟通设计**：变革沟通中发出的信息面临所有 4 类偏见过滤。有效的沟通策略需要突破信息过滤、提供足够的背景、给出明确的行动路径、利用记忆规律

4. **nudge 设计**：Kahneman 的系统 1/系统 2 框架提醒我们，最有效的偏见干预不是消除偏见（不可能），而是利用偏见的可预测性设计选择架构来引导更优决策

## 关联概念

- [[wiki/concepts/decision-making-biases.md|Decision Making Biases]]
- [[wiki/concepts/anchoring-bias.md|Anchoring Bias]]
- [[wiki/concepts/halo-effect.md|Halo Effect]]
- [[wiki/concepts/fundamental-attribution-error.md|Fundamental Attribution Error]]

## 常见误区

- **误区：认知偏见 = 可以完全消除的思维错误** — 偏见法典的核心洞见是偏见是认知捷径的副产品，无法被"消除"，只能被识别和管理
- **误区：偏见培训可以消除面试偏见** — 研究表明单纯提高偏见认知对改变行为的效果极为有限
- **误区：更多数据 = 更少偏见** — 当信息量过大时，大脑启动"信息过多"过滤策略，反而强化确认偏见
- **误区：认知偏见主要影响他人** — 偏见盲点（bias blind spot）本身就在偏见法典中

## 参考文献
- Benson, B. (2016). Cognitive bias cheat sheet. Better Humans.
- Benson, B. (2019). Pocket Biases.
- Kahneman, D. (2011). Thinking, Fast and Slow. Farrar, Straus and Giroux, Ch1-Ch10.
- Tversky, A. & Kahneman, D. (1974). Judgment under Uncertainty: Heuristics and Biases. *Science*, 185(4157), 1124-1131.
- Ariely, D. (2008). Predictably Irrational. HarperCollins, Ch1-Ch6.
- Kahneman, D. (2011). *Thinking, Fast and Slow*. Farrar, Straus and Giroux.

## 相关案例
- 暂无（本卡为理论性概念，尚未提取关联案例）
