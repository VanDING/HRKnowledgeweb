---
type: case
title: 光速测量——物理学专家判断中的过度自信与偏差
book_source: Fischhoff (2012), Chapter 9
source_lines: [2647, 2751]
status: draft
description: 通过分析物理常数（特别是光速）的历史测量数据，发现物理学家们对其测量不确定性的评估存在系统性的过度自信，这与心理学实验室研究中发现的偏差模式高度一致
domains:
  - decision-making
  - philosophy-of-science
  - cognitive-psychology
  - physics
tags:
  - case-study
  - overconfidence
  - calibration
  - expert-judgment
  - measurement-uncertainty
sources:
  - Fischhoff (2012), Chapter 9
created: 2026-07-07
updated: 2026-07-07
related_concepts:
  - "[[wiki/concepts/overconfidence-effect.md]]"
  - "[[wiki/concepts/calibration.md]]"
  - "[[wiki/concepts/heuristics-and-biases.md]]"
related_frameworks:
  - "[[wiki/frameworks/judgment-decision-making.md]]"
---
## 背景

物理基本常数的精确估计是科学事业的核心。像任何测量一样，它们受到来自各种来源的不确定性影响。可靠的不确定性评估对于比较不同测量的精度、评估导出的其他量的准确性以及检验物理理论与当前最佳测量的一致性至关重要。

一个典型例子是R. A. Millikan在1912年的油滴实验（测定电子电荷e），15年后发现结果偏差了0.6%或三个标准差，原因在于使用了空气粘度的错误值。

## 过程

**光速（c）的测量历史**：光速是最广泛测量的基本物理常数之一，从伽利略不成功的尝试开始。图9.1展示了1875年至1958年间所有有报告不确定度的测量结果。

Birge比（衡量测量间一致性的指标）用于评估一组测量中报告的不确定性是否恰当。如果不确定性评估是独立的且准确定标，Birge比的期望值为1。若远大于1，则表明某些实验低估了其不确定性。

**分析发现**：
- 27个光速测量的总Birge比为1.42（相对于1984年标准值）
- 偶然出现如此大变异性的概率小于0.005
- 在1941年前的测量（Birge比1.47）和1947年后的测量（Birge比1.32）之间没有显著改善
- 两个时期的测量变异性都显著大于预期，表明不确定性估计过紧

**"追随效应"（bandwagon effect）**：已有推荐值可能特别鼓励研究者丢弃或调整意外结果，在看似独立的实验中诱导出相关误差。这导致初始Birge比偏小、置信区间过窄，以及将后来被证明更准确的数据排除在外。

**测量误差的方向变化**：1876-1902年间，测量值平均高估了约70 km/s；1905-1950年间，平均低估了约15 km/s。这种均值变化甚至导致有人提出光速在变化（在降低/在增加/和正弦波动）。

## 结果

物理常数测量中的系统性过自信与实验室研究中的发现高度一致，表明了以下偏差机制的共同作用：

1. **难以想到"为什么自己的最佳猜测可能出错"的理由**——支持性理由比反驳性理由更容易浮现
2. **对确认性和否定性证据的不平等处理**——人们有能力"解释掉"与先验信念不一致的事件
3. **"追随效应"**——已有推荐值诱导新实验者不自觉地使结果与之保持一致

## 理论映射

- **专家判断的过度自信**：物理学家——世界一流的专家——在判断不确定性时同样表现出过度自信，这与实验室中被试的表现性质一致
- **校准偏差**：主观置信区间（声称98%的把握）与实际准确率之间的系统性差距
- **偏差的普遍性**：认知偏差并非仅存在于大学生被试或日常推理中，也存在于高训练、高智力的专业科学判断中
- **不确定性的低估**：系统性误差的评估高度依赖主观判断，而人类倾向于低估未知因素

该案例对组织决策有深远启示：当专家给出"90%的把握"时，实际准确的概率可能远低于此——不仅在主观概率判断中如此，在看似客观的科学测量中也是如此。

## 引用于

- [[wiki/concepts/overconfidence-effect.md]] — 专家判断中的过度自信
- [[wiki/concepts/calibration.md]] — 物理常数测量中的校准分析
- [[wiki/concepts/heuristics-and-biases.md]] — 启发式与偏差在科学判断中的应用

## 参考文献

- Fischhoff, B. (2012). *Judgment and Decision Making*. Earthscan, Chapter 9.
- Henrion, M. & Fischhoff, B. (1986). Assessing uncertainty in physical constants. *American Journal of Physics*, 54(9), 791–798.
- Franklin, A. (1984). The bandwagon effect in high-energy physics. *Proceedings of the 1984 Biennial Meeting of the Philosophy of Science Association*, 1, 95–108.
