---
type: concept
title: 多重比较谬误 (Multiple Comparisons Problem)
related_concepts:
  - "[[wiki/concepts/clustering-illusion.md]]"
  - "[[wiki/concepts/survivorship-bias.md]]"
  - "[[wiki/concepts/clustering-illusion.md]]"
  - "[[wiki/concepts/survivorship-bias.md]]"
  - "[[wiki/concepts/skill-outcome-detachment.md]]"
  - "[[wiki/concepts/law-of-small-numbers.md]]"
  - "[[wiki/concepts/confirmation-bias.md]]"
provenance: mined
source_kb: Abilityai/cornelius — Brain/Books
confidence: confirmed
mining_date: 2026-07-05
status: stable
created: 2026-07-05
updated: 2026-07-05
---

# 多重比较谬误 (Multiple Comparisons Problem)
## 书中定义(原文)

> When you look at the thousands of fund managers and the many overlapping 15-year periods, it becomes almost inevitable that some manager would have a连胜 like Bill Miller's. The probability that *someone* would achieve this feat is close to 75% — not a miracle, but a near certainty. The multiple comparisons problem arises when we fail to account for the many opportunities for such extreme outcomes to occur by chance.
>
> — Mlodinow, *The Drunkard's Walk*, Ch6

多重比较谬误是指在大量候选者/假设中搜索时，一定会有一些达到统计显著——不是因为真正有效，而仅仅因为测试次数足够多。

## 关键案例

**Bill Miller 的 15 年击败标普 500**：媒体报道的"击败概率为 22 亿分之一"。但正确计算是：在 6,000+ 个活跃基金经理和大量重叠的 15 年窗口内，**某个人**实现这样胜利的概率约 75%——不是奇迹，而是近乎必然。

## 实践含义

1. **招聘与高潜挖掘的多重比较**：当筛选了大量候选人后，有人"看起来特别成功"——这个人可能是"他们中必然出现的那个"，而不是特别优秀的信号。同样，在选拔高潜人才时，如果初始候选池很大，一些人脱颖而出很可能是随机波动。

2. **培训项目评估的数据挖掘陷阱**：在评估培训效果时，如果对许多独立的 KPI 分项逐一做显著性检验（生产率、满意度、离职率、出错率……），必然有一些显著性达到 p<0.05 的结果——但不代表培训有效。需要多重比较校正（Bonferroni 校正或 FDR 控制）。

## 常见误区

**误区：多重比较时不需要做任何校正。**澄清：多重比较会增加I类错误概率必须使用校正方法。
**误区：校正后显著性水平越低越好。**澄清：过度校正可能导致II类错误增加。

## 关联概念

- [[wiki/concepts/survivorship-bias.md|Survivorship Bias]] — 幸存者偏差是多重比较的结果表现
- [[wiki/concepts/clustering-illusion.md|Clustering Illusion]] — 两者同源：在大量空白中必然出现聚集

## 参考文献
- Mlodinow, L. (2008). The Drunkard's Walk. Pantheon.


