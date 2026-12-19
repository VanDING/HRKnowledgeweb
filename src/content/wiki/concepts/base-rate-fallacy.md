---
type: concept
title: 基率谬误 (Base Rate Fallacy)
related_concepts:
  - "[[wiki/concepts/regression-to-mean.md]]"
  - "[[wiki/concepts/representativeness.md]]"
  - "[[wiki/concepts/representativeness.md]]"
  - "[[wiki/concepts/conjunction-fallacy.md]]"
  - "[[wiki/concepts/law-of-small-numbers.md]]"
  - "[[wiki/concepts/selection.md]]"
description: "人在做概率判断时忽视总体基率,只关注眼前的个别证据——一个罕见疾病的阳性检测结果(99%准确)意味着什么？多数人答错"
provenance: mined
source_kb: Abilityai/cornelius — Brain/Books
confidence: confirmed
mining_date: 2026-07-05
status: stable
created: 2026-07-05
updated: 2026-07-05
---

# 基率谬误 (Base Rate Fallacy)
## 共识定义

> **英文原文**
>
> The Base Rate Fallacy is a cognitive error in which people neglect the base rate (general probability) of an event and instead focus on specific, often anecdotal, information. This bias leads to incorrect probabilistic judgments, as individuals overweight case-specific data and underweight relevant statistical data.
>
> — Kahneman & Tversky, Judgment under Uncertainty (1982)

基率谬误是指在做概率判断时忽略总体的基础发生率（基率），只关注眼前具体证据——即使一个测试的假阳性率很低，如果疾病非常罕见，阳性结果仍然极大概率是假阳性。

## 经典数据

当疾病发病率为 1/10,000、检测假阳性率为 1/1,000 时，阳性结果的真实患病概率约 1/11（约 9%），而非绝大多数人以为的"99.9%"。10,000 人中约 1 个真患者 + 10 个假阳性 → 阳性结果中只有约 9% 是真的。**医生也经常算错。**

## 实践含义

1. **人才测评的基率问题**：任何筛选工具（测试、面试、评估中心）的预测有效性必须结合**岗位候选人的基率**来解读。如果岗位的成功率基率本身就很低（比如外部招聘高管的成功率约 30-50%），一个"90% 准确"的测评工具产生的结果需要贝叶斯校正。

2. **HR 数据的反直觉解读**：在绩效管理中，"高潜力人才识别工具"的阳性结果不等于该工具即有效——必须知道高潜力员工的真实基率（10%？20%？）来校正阳性预测值。

## 常见误区

**误区：基率谬误意味着人们从不使用基率信息。**澄清：人们有时会使用基率，尤其当基率信息突出或具体时；但在具体案例时容易忽略。
**误区：基率谬误只在统计新手出现。**澄清：专家也会犯此谬误，如医生忽视疾病发病率。
**误区：避免基率谬误只需关注基率。**澄清：正确推理需要结合基率和似然比（贝叶斯定理）。

## 关联概念

> **英文原文**
> - [[wiki/concepts/representativeness.md|Representativeness]] — 基率忽视是代表性启发的核心机制之一
- [[wiki/concepts/regression-to-mean.md|Regression to the Mean]] — 基率与回归的关系

## 参考文献
> **英文原文**
> - Mlodinow, L. (2008). The Drunkard's Walk. Pantheon.
- Tversky, A., & Kahneman, D. (1974). Heuristics and biases. Science, 185.


