---
type: concept
title: 检察官谬误 (Prosecutor's Fallacy)
related_concepts:
  - "[[wiki/concepts/base-rate-fallacy.md]]"
  - "[[wiki/concepts/confirmation-bias.md]]"
  - "[[wiki/concepts/base-rate-fallacy.md]]"
  - "[[wiki/concepts/conditional-probability-inversion.md]]"
  - "[[wiki/concepts/confirmation-bias.md]]"
  - "[[wiki/concepts/decision-making-biases.md]]"
provenance: mined
source_kb: Abilityai/cornelius — Brain/Books
confidence: confirmed
mining_date: 2026-07-05
status: stable
created: 2026-07-05
updated: 2026-07-05
---

# 检察官谬误 (Prosecutor's Fallacy)
## 书中定义(原文)

> The prosecutor's fallacy is the mistake of assuming that the probability of the evidence given that the defendant is innocent is equal to the probability that the defendant is innocent given the evidence.
>
> — Mlodinow, *The Drunkard's Walk*, 2008

检察官谬误是指将"证据在无罪条件下出现的小概率"误当作"无罪的小概率"——1/1200 万的 DNA 匹配概率不等于 1/1200 万的无辜概率。

## 核心机制

一个 DNA 匹配概率是 1/1200 万，但这不等于"无罪概率是 1/1200 万"——不等于。正确的问题是：在总人口中有多少**其他人**也会匹配？如果城市有 1200 万人，大约另有 1 个人也匹配，所以当前被告不是唯一的。

## 实践含义

1. **内部调查中的谬误**：HR 调查中使用"证据匹配"（如考勤记录、邮件模式）时，容易落入检察官谬误——一个员工的异常模式与某种行为匹配的小概率被呈现为该员工有问题的"确定性"。正确做法是计算在全体员工中，相同模式会匹配多少其他人。

2. **纪律处分决策**：证人证言或间接证据看起来"有 99% 的可能性是指向某人的"，但该证据如果在 200 人公司中，意味着另有约 2 人也匹配。对薄弱的间接证据，在只有 1 人匹配前，需要更多甄别性证据。

## 常见误区

**误区：检察官谬误只由检察官犯。**澄清：任何人在统计推理中都可能犯。
**误区：检察官谬误就是混淆条件概率。**澄清：具体是将P(证据|无罪)等同于P(无罪|证据)。
**误区：只有法律专业人士才会犯。**澄清：记者律师陪审员都可能陷入。

## 关联概念

- [[wiki/concepts/base-rate-fallacy.md|Base Rate Fallacy]] — 检察官谬误是基率谬误的特例
- [[wiki/concepts/confirmation-bias.md|Confirmation Bias]] — 确认偏差可能加剧检察官谬误

## 参考文献
- Mlodinow, L. (2008). The Drunkard's Walk. Pantheon.


