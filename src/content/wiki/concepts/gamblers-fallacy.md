---
type: concept
title: 赌徒谬误 (Gambler's Fallacy)
aliases:
  - gambler's fallacy
  - 赌徒谬误
  - 蒙特卡罗谬误
description: "错误地认为独立随机事件过去的频率会影响未来的概率——'已经连续出5次正面了,下一次该出反面了吧'"
domains: ["OB", "decision-making", "HR-analytics"]
tags: ["cognitive-bias", "statistical-thinking", "decision-making", "probability"]
sources:
  - "Tversky, A., & Kahneman, D. (1971). Belief in the law of small numbers. Psychological Bulletin, 76(2), 105-110."
status: draft
created: 2026-07-05
updated: 2026-07-05
related_concepts:
  - "[[wiki/concepts/behavioral-economics.md]]"
  - "[[wiki/concepts/decision-making-biases.md]]"
  - "[[wiki/concepts/recency-bias.md]]"
  - "[[wiki/concepts/selection.md]]"
  - "[[wiki/concepts/survivorship-bias.md]]"
---
# 赌徒谬误 (Gambler's Fallacy)
## 书中定义(原文)

> People view a random sequence as self-correcting: deviations from the expected distribution are expected to be corrected by subsequent events. This is the gambler's fallacy.
>
> — Tversky & Kahneman (1971)

赌徒谬误是指错误地认为独立随机事件之间存在补偿性依赖关系——过去的偏离会在未来被"平衡"回来。

## 完整定义

赌徒谬误（Gambler's Fallacy）源于人对随机性的直觉误解。在抛硬币这样的独立事件序列中，每一次抛掷的概率都是独立的——之前的10次"正面"不影响第11次抛掷的概率（仍为50%）。但直觉告诉我们，"应该"出现一次反面来"平衡"了。这就是赌徒谬误：将独立事件误认为非独立。

蒙特卡罗赌场（1913年）的著名事件是这一谬误的生动例证：轮盘赌连续26次出现黑色，赌徒们确信下一次一定是红色而大量押注红色——但第27次仍然是黑色。赌徒们输掉了数百万法郎，因为他们相信随机需要"平衡"——但随机没有记忆。

## 核心逻辑/机制

赌徒谬误源于大脑的**模式检测本能**——人类大脑进化出在混乱中寻找模式的能力，这在大多数情况下是有利的，但在独立随机事件中系统性地产生错误。Tversky & Kahneman（1971）将此归因于"小数定律"信念——人们错误地认为从少量样本中观察到的分布应接近总体分布。

在组织管理中的表现：
1. **招聘中的"缘分"思维**："前三个候选人都不行，下一个肯定好"——但候选人的质量是独立分布，不存在补偿关系。
2. **绩效波动误读**："John 连续两个季度表现不佳，下个季度一定反弹"——绩效可能有趋势性，但赌徒谬误的"补偿反弹"思维是错误推理。

## 关键引用

> "People view a random sequence as self-correcting: deviations from the expected distribution are expected to be corrected by subsequent events. This is the gambler's fallacy." — Tversky & Kahneman (1971)

## 实践含义

1. **招聘中的独立候选人评估**：每个候选人应独立评估，不受之前候选人顺序的影响。"前三个都很好，这个应该差点"和"前三个都差，这个应该好"都是赌徒谬误的变体。使用结构化评分和独立评估确保每个候选人的判断独立。

2. **人才盘点的统计意识**：一个部门连续出现高绩效者或在某年集中离职，不一定是需要"平衡"的信号——可能只是随机波动。在假设趋势存在前，先检查是否有实际机制（而非随机）导致这些结果。

3. **绩效考核中的周期性警觉**：当"这个季度轮到他拿好评级了"的思维出现时，就是赌徒谬误在发挥影响。绩效评估应该基于实际表现而非对"公平分配"的直觉。

## 常见误区

1. **"赌徒谬误告诉我长期应该平衡"** — 长期平衡是通过大量独立事件的大数定律实现的，不是通过短期的补偿。过去的偏差不会"被修正"，只是在大样本中被稀释。

2. **"赌徒谬误只发生在赌博中"** — 任何涉及独立决策的场景（招聘、项目选择、投资）都受其影响。

## 关联概念

- [[wiki/concepts/decision-making-biases.md|Decision-Making Biases]] — 决策偏差谱系中的位置
- [[wiki/concepts/selection.md|Selection]] — 招聘筛选中如何避免赌徒谬误
- [[wiki/concepts/recency-bias.md|Recency Bias]] — 两种偏差可能协同作用扭曲序列判断

## 参考文献
- Tversky, A., & Kahneman, D. (1971). Belief in the law of small numbers. Psychological Bulletin, 76(2), 105-110.
