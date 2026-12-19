---
type: concept
title: 均值回归 (Regression to the Mean)
related_concepts:
  - "[[wiki/concepts/hindsight-bias.md]]"
  - "[[wiki/concepts/performance-management-cycle.md]]"
  - "[[wiki/concepts/performance-management.md]]"
  - "[[wiki/concepts/halo-effect.md]]"
  - "[[wiki/concepts/hindsight-bias.md]]"
  - "[[wiki/concepts/confirmation-bias.md]]"
  - "[[wiki/frameworks/cognitive-bias-codex.md]]"
provenance: mined
source_kb: Abilityai/cornelius — Brain/Books
confidence: confirmed
mining_date: 2026-07-05
validated_against: Kahneman 2011
status: stable
created: 2026-07-05
updated: 2026-07-05
---

# 均值回归 (Regression to the Mean)
## 共识定义

> **英文原文**
>
> Regression to the Mean is a statistical phenomenon where an extreme measurement on a variable is likely to be followed by a measurement that is closer to the average of that variable. This natural tendency can lead to misinterpretation of cause and effect, as people often mistakenly attribute the regression to some intervention rather than recognizing it as a statistical inevitability.
>
> — Galton (1886); Kahneman, Thinking, Fast and Slow (2011)

均值回归是指在存在随机误差的重复测量中，极端观测值之后的观测值倾向于向均值靠近——这不是因果的机制而是统计的必然。

## 完整定义

Galton (1886) 在身高遗传研究中首次发现：父母身高过高的孩子平均而言比父母矮一些，而过矮的父母的孩子平均比父母高一些——"回归到平庸"。Kahneman 将均值回归描述为"一个可以被数学解释但无法被理解的现象"——人们知道它存在，但永远无法在直觉中接受它。

**关键机制：** 当两个变量之间存在不完全相关时（如两次绩效评级之间的相关系数通常为 0.4-0.6），一次高分在下一次更大概率是较低分——不是因为"奖励导致了松懈"，而是因为高分中包含的运气/随机成分不会重复。这就是为什么对"惩罚后的改善"和"表扬后的退步"的因果解读（惩罚有效/表扬有害）几乎总是错的。

## 实践含义

1. **绩效管理的最大陷阱**：在绩效管理中，均值回归是**被误解最深**的统计现象。员工在一个周期表现极好（超出平均水平 2 个标准差），在下一周期几乎自动回落到均值附近——不是"因为表扬让他懈怠了"，而是随机波动的必然结果。管理者将回归误解为"惩罚有效，奖励有害"是绩效系统中最顽固的认知偏差。

2. **培训效果评估**：送低绩效者参加培训后对其评估改善——改善可能来自均值回归（上次太差，即使什么都不做这次也会好一些），而非培训效果。培训效果评估必须使用控制组设计，而非前-后比较。

3. **Kahneman 的建议**：在做任何预测时，从"相关系数"出发回归。如果认知测试与工作绩效的相关性为 0.3，那么测试成绩高 2 个标准差的候选人，预测绩效应调整为均值方向 +2×0.3 = +0.6 标准差，而非 +2。

## 常见误区

**误区：均值回归是统计现象非心理学。**澄清：在心理学中常误解极端结果后回归。
**误区：均值回归意味着永远平庸。**澄清：指后续测量更接近平均值。
**误区：均值回归是惩罚或补偿。**澄清：是统计自然不应过度解释。

## 关联概念

- [[wiki/concepts/performance-management-cycle.md|Performance Management Cycle]] — 均值回归对绩效周期的影响
- [[wiki/concepts/hindsight-bias.md|Hindsight Bias]] — 事后偏见让回归看起来有原因

## 参考文献
- Galton, F. (1886). Regression towards mediocrity in hereditary stature. Journal of the Anthropological Institute, 15, 246-263.
- Kahneman, D. (2011). Thinking, Fast and Slow. Farrar, Straus and Giroux.


