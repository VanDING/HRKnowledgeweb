---
type: concept
title: 条件概率倒置
aliases:
  - Conditional Probability Inversion
  - Inverse Fallacy
  - 逆概率谬误
  - 条件概率混淆
description: "将 P(A|B) 与 P(B|A) 混为一谈的统计推理错误——将条件概率的条件与结果互换导致的系统性认知偏差"
domains:
  - decision-making
  - judgment
  - research-methods
tags:
  - 概率
  - 统计推理
  - 认知偏差
  - 贝叶斯
sources:
  - "外部研究: Kahneman, D. (2011). Thinking, Fast and Slow. Farrar, Straus and Giroux."
  - "外部研究: Mlodinow, L. (2008). The Drunkard's Walk: How Randomness Rules Our Lives. Pantheon."
status: draft
created: 2026-07-09
updated: 2026-07-09
related_concepts:
  - "[[wiki/concepts/prosecutors-fallacy.md]]"
  - "[[wiki/concepts/base-rate-fallacy.md]]"
  - "[[wiki/concepts/confirmation-bias.md]]"
  - "[[wiki/concepts/decision-making-biases.md]]"
---

# 条件概率倒置

## 共识定义

> Conditional probability inversion is the error of equating the probability of A given B with the probability of B given A. In formal terms, it is the mistaken assumption that P(A|B) = P(B|A). While these two probabilities are mathematically related through Bayes' theorem, they are rarely equal and often differ substantially. This inversion is at the root of many common statistical fallacies, including the prosecutor's fallacy and the base rate fallacy.
>
> — Kahneman, D. (2011). Thinking, Fast and Slow.

条件概率倒置是将 P(A|B) 与 P(B|A) 视为相等的推理错误。虽然两者通过贝叶斯定理数学相关，但很少相等，且常常相差悬殊。这种倒置是许多常见统计谬误（包括检察官谬误和基率谬误）的根源。

## 数学基础

### 贝叶斯定理

P(A|B) = P(B|A) × P(A) / P(B)

其中：
- P(A|B)：在 B 发生的条件下 A 发生的概率（后验概率）
- P(B|A)：在 A 发生的条件下 B 发生的概率（似然）
- P(A)：A 的基率（先验概率）
- P(B)：B 的概率（证据概率）

### 直观理解

条件概率倒置的错误在于忽略了基率（先验概率）的影响。P(A|B) 与 P(B|A) 之间的差异取决于基率比 P(A)/P(B)：

- 当 P(A) 远小于 P(B) 时，P(A|B) 远小于 P(B|A)
- 只有 P(A) = P(B) 时两者才相等

### 典型示例

**疾病检测**：某项检测对某种罕见病（发病率 1/1000）的准确率为 99%。你的检测结果为阳性。你患病的概率是多少？

很多人直觉回答 99%，但实际计算为：
- P(患病|阳性) = P(阳性|患病) × P(患病) / P(阳性)
- = 0.99 × 0.001 / (0.99 × 0.001 + 0.01 × 0.999)
- ≈ 0.09 = 9%

这就是条件概率倒置的典型结果——将"检测阳性时患病概率"与"患病时检测阳性概率"混为一谈。

## 在 HR 中的应用

### 人才选拔
- 将"高绩效者使用某种特质"与"拥有该特质者高绩效"混为一谈
- 选拔测试的有效性分析需要避免条件概率倒置

### 纪律调查
- 将"违规者留下的证据"与"留下证据者违规"混为一谈
- 内部调查中的统计证据解读需谨慎

### 员工分析
- 离职预测模型的解读中容易混淆预测准确率与实际离职率
- 基线概率（离职率）是正确解读预测结果的关键

## 常见误区

**误区：条件概率倒置只发生在数学初学者身上。**澄清：研究表明医学专业人士、法官和律师等专家同样频繁犯此错误。
**误区：条件概率倒置就是基率谬误。**澄清：基率谬误是忽视先验概率；条件概率倒置是混淆条件方向。两者高度相关但不等同。
**误区：直觉比公式更可靠。**澄清：贝叶斯推理反直觉，正是需要系统计算而非依赖直觉的典型领域。

## 参考文献
- Kahneman, D. (2011). *Thinking, Fast and Slow*. Farrar, Straus and Giroux.
- Mlodinow, L. (2008). *The Drunkard's Walk: How Randomness Rules Our Lives*. Pantheon.
- Gigerenzer, G. (2002). *Reckoning with Risk: Learning to Live with Uncertainty*. Penguin.
