---
type: concept
title: 古德哈特定律 (Goodhart's Law)
aliases:
  - Goodhart's law
  - 古德哈特定律
  - 指标异化
  - measurement theory
description: 当一个指标成为目标时,它就不再是一个好的指标——指标在压力下会失真
domains:
  - HR-analytics
  - performance-management
  - compensation
  - strategy
tags:
  - measurement
  - performance
  - indicator-design
  - behavioral
sources:
  - 'Goodhart, C. A. E. (1975). Problems of monetary management: The UK experience.'
  - 'Strathern, M. (1997). ''Improving ratings'': Audit in the British University system.'
  - "[[wiki/concepts/performance-measurement-methods.md]]"
  - "[[wiki/metrics/hr-metrics-overview.md]]"
  - "[[wiki/frameworks/pay-for-performance.md]]"
  - "[[wiki/concepts/selection.md]]"
  - "[[wiki/concepts/compensation.md]]"
  - "[[wiki/frameworks/hr-scorecard.md]]"
  - "[[wiki/frameworks/balanced-scorecard.md]]"
status: draft
created: 2026-07-05
updated: 2026-07-05
related_concepts:
  - "[[wiki/metrics/hr-metrics-overview.md]]"
  - "[[wiki/frameworks/hr-scorecard.md]]"
  - "[[wiki/frameworks/pay-for-performance.md]]"
  - "[[wiki/concepts/performance-measurement-methods.md]]"
---
# 古德哈特定律 (Goodhart's Law)
## 共识定义

古德哈特定律指出：当一个指标被用作目标来驱动决策时，人们会操纵该指标的表现，使其失去反映真实状况的能力——"当一杆尺子变成标靶，它就再也不是好尺子了。"

## 完整定义

古德哈特定律最初由英国经济学家 Charles Goodhart（1975）在货币政策领域提出。后来被人类学家 Marilyn Strathern（1997）精炼为广为人知的表述："当一项指标成为目标时，它就不再是一项好的指标。"（When a measure becomes a target, it ceases to be a good measure.）

其核心洞见是：人类会对指标体系做出适应性反应。如果A被用来衡量绩效，人们会找到在A上表现更好的方法——不一定是通过真正改善A衡量的底层现象，而可能是通过操纵A本身。当指标变成目标，指标与底层现象之间的统计关系就崩塌了。

## 核心逻辑/机制

| 阶段 | 描述 |
|:-----|:------|
| 指标设定 | "提高员工敬业度分数"成为HR目标 |
| 行为适应 | 管理者采取措施让调查看起来更好（如填写前鼓励员工打高分） |
| 指标失真 | 敬业度分数上升，但真实敬业度未变或下降 |
| 系统性崩塌 | 组织决策基于错误信号，资源分配恶化 |

这一机制在绩效管理中的运作路径：
- **阈值效应**：设定了特定指标阈值后，刚好达到阈值的行为大量出现（如刚好达标而不再努力）
- **博弈行为**：人们学会"玩指标"——做出优化指标而非优化绩效的行为
- **多指标权衡**：当多个指标存在时，低权重指标被牺牲以换取高权重指标的提升

## 关键引用

> "Any observed statistical regularity will tend to collapse once pressure is placed upon it for control purposes." — Goodhart (1975)

> "When a measure becomes a target, it ceases to be a good measure." — Strathern (1997)

## 多书视角

**Deming (1986)** 在《Out of the Crisis》中提出了深刻的质量管理洞察："用数字目标管理而不理解过程是徒劳的。" Deming 的观点比 Goodhart 更激进——他认为数字目标本身就会摧毁系统，因为它让人们关注数字而非过程改进。Deming 的这一思想影响了后来的 OKR 和 KPI 设计。

**Muller (2018)** 在《The Tyranny of Metrics》中系统性地分析了古德哈特定律在现代组织中的广泛表现：从大学排名到警察考核，从医疗质量指标到 HR 绩效系统。Muller 的结论是：指标不是本质上有害的，但必须作为决策的"输入"而非"目标"。

## 实践含义

1. **指标组合优于单一指标**：用3-5个成组的指标而非单一KPI来评估绩效。如果一个人只对一个数字负责，他会优化那个数字。多个指标的相互制约可以缓解操纵行为。

2. **区分"考察指标"与"目标指标"**：收集监控用的"考察指标"（如员工敬业度调查结果）和公开设定为"目标指标"（如仅将敬业度调查的完成率而非分数作为目标）。目标指标引导行为，考察指标用于真实诊断。

3. **绩效评估中的多源验证**：在绩效评估中，采集来自多个来源的数据，交叉验证单一指标的可靠性。如果指标上上下级评分有系统性偏差，引入同事反馈和客观产出数据。

4. **定期轮换指标重点**：当组织成员对某一指标体系产生"对策"后，周期性地调整重点指标——不是为了惩罚，而是为了重新锚定注意力。Goodhart 效应在一个指标被盯上约6-12个月后开始变得显著。

## 常见误区

1. **"有了好的指标就能管理好"** — 指标只是简化的现实表征。管理需要数字，但数字不能替代对底层现象的理解判断。

2. **"更多指标=更好管理"** — 指标过多会导致：a) 各指标之间权重不明确，b) 人们不知道优先做什么，c) Gaming 行为在多指标间转移而非消失。

3. **"OKR/KPI 不受 Goodhart 效应影响"** — 任何作为目标的数字指标都会受 Goodhart 效应影响，无论它叫 KPI、OKR 还是任何其他名字。

## 关联概念

- [[wiki/concepts/performance-measurement-methods.md|Performance Measurement Methods]] — 指标设计与方法选择
- [[wiki/concepts/hr-metrics-overview.md|HR Metrics Overview]] — HR 指标体系中的 Goodhart 效应
- [[wiki/concepts/pay-for-performance.md|Pay for Performance]] — 薪酬指标如何被博弈
- [[wiki/concepts/hr-scorecard.md|HR Scorecard]] — 指标组合设计

## 书中案例

- 暂未提取（待从原书补充）

## 参考文献
- Goodhart, C. A. E. (1975). Problems of monetary management: The UK experience.
- Strathern, M. (1997). 'Improving ratings': Audit in the British University system.