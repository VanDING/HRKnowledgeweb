---
type: concept
title: 五五开回应(Fifty–Fifty = 50%?)
aliases:
  - fifty-fifty
  - 50% blip
  - epistemic uncertainty
  - 认知不确定性
  - 50% 回应
  - 不知道替代
description: 在概率判断任务中,受访者在不确定时倾向于使用 50% 作为'不知道'的默认回应,反映的是认知不确定性而非真实信念
domains:
  - psychology
  - decision-making
  - HR-analytics
  - research-methods
tags:
  - probability
  - uncertainty
  - calibration
  - measurement
  - response bias
sources:
  - 'Fischhoff (2012): Chapter 10'
source_lines:
  - 2861
  - 3145
  - "[[wiki/concepts/calibration.md]]"
  - "[[wiki/concepts/overconfidence-effect.md]]"
  - "[[wiki/concepts/decision-making-biases.md]]"
  - "[[wiki/frameworks/normative-descriptive-prescriptive-loop.md]]"
status: draft
created: 2026-07-05
updated: 2026-07-05
related_concepts:
  - "[[wiki/concepts/calibration.md]]"
  - "[[wiki/concepts/mental-models-approach.md]]"
  - "[[wiki/concepts/overconfidence-bias.md]]"
  - "[[wiki/concepts/value-elicitation.md]]"
---
# 五五开回应(Fifty–Fifty = 50%?)
## 书中定义(原文)

> Several recent surveys have asked respondents to estimate the probabilities of relatively unlikely events... Examination of their response distributions reveals a seemingly inappropriate 'blip' at 50... the open-ended format leads some people to use the 50% option as 'fifty–fifty', an expression of having no idea as to the answer.
>
> — Fischhoff & Bruine de Bruin, *Judgment and Decision Making*, Ch10

"五五开"现象是指人们在概率判断任务中，当对答案不确定时倾向于回答 50%——这不是二分之一的信念，而是"我不知道"的代理回应。

## 完整定义

Fischhoff 与 Bruine de Bruin（2012, Ch10）的研究聚焦于概率判断中的一个特殊现象：在开放式概率估计中，50% 的回应频率异常高——远超过实际概率分布所期望的。这一 "50% blip"（五五开峰值）在有广泛知识背景问题（如"你 40 岁前患癌症的概率是多少"）中特别明显。

这一现象的关键问题在于：50% 回应究竟代表了**真实的 50% 概率信念**，还是**认知不确定性（不知道使用什么概率）** 的替代品？Fischhoff（2012, Ch10）通过两项研究系统性地检验了这一区分。

**研究 1**：比较了两种响应模式——空白框（自由填写）vs 刻度尺（101 个刻度点）。还提供了"完全不知道"选项以测试其是否能消除 50% 的异常凸起。结果发现：当提供"完全不知道"选项时，50% 的回应率下降，但并未完全消失。

**研究 2**：针对青少年进行的深度访谈，使用开放式问题询问艾滋病风险、癌症风险等健康相关概率。青少年在不确定时频繁使用"fifty-fifty"来表达认知不确定性。

## 核心逻辑/机制

### 为什么是 50%，而不是 0%、100% 或其他数字

Fischhoff（2012, Ch10）提出了几种可能的解释：

1. **拉普拉斯原则**（Laplacian）：在完全缺乏信息的情况下，"无差别原则"（principle of indifference）确实指向 50%——因为两个可能性（发生/不发生）之间没有任何可区分的信息。

2. **认知不确定性的替代品**（Epistemic uncertainty）：人们使用 50% 来表达"我处于不知道该怎么办的状态"。这不是一个精确的概率判断，而是**关于概率判断的不确定性**的元认知表达。

3. **社会期望**：回答极端值（0% 或 100%）在不确定时风险太高——如果出错看起来很不合理。50% 是一个"安全"的回答，既不会显得过于自信，也不会显得完全无知。

4. **量表居中偏好**：当人们对概率尺度不熟悉时，倾向于选择中间值作为默认回应。

### 对校准性的影响

"五五开"回应系统性地影响了校准曲线的形态。如果不适当地将 50% 回应视为真实的"0.5 概率"信念，校准曲线会在 50% 附近出现异常隆起——表面上看这些判断很"保守"，但实际上是混合了两种不同性质的判断（真实 50% 信念 vs "不知道"回应）。

## 关键引用

> "such usage might be called Laplacian ... Or it might be called epistemic uncertainty, reflecting not knowing what probabilities to use to express one's state of belief." — Fischhoff (2012), Chapter 10

> "a seemingly inappropriate 'blip' at 50" — Fischhoff (2012), Chapter 10

## 实践含义

1. **员工调查问卷设计的警示**：在 HR 调查中使用概率评估题（如"你认为自己未来一年离职的概率是多少"）时，50% 回应不应直接解读为"刚好五五开"。最好同时提供"不确定"选项，或通过开放式追问区分"真的 50%"和"不知道该填什么"。

2. **风险评估中的回应解读**：在风险识别和评估会议中，当管理者说项目失败的概率"大概 50%"时，这可能反映的是"我完全不知道"而非精确的 50% 判断。追问"是什么因素让你觉得是 50% 而不是 30% 或 70%"可以区分真实信念和认知不确定性。

3. **概率培训和沟通**：教员工使用概率化语言时，需要明确指出 50% 的两重含义——真实的等可能性和认知不确定性的替代品。提供"置信区间"而非单点概率、明确区分"知道"和"猜测"的范围，可以提高概率沟通的质量。

## 常见误区

1. **"50% 就是 1/2 的概率"** — 在概率判断的语境中，50% 可能是真实信念，也可能是认知不确定性的表达。不加区分地将所有 50% 回应计入频率计算会扭曲校准分析。

2. **"提供'不知道'选项就能消除 50% 异常"** — Fischhoff 的研究发现，"不知道"选项可以降低但不能完全消除 50% 回应。部分受访者即使不确定也倾向于给出具体数字而非承认不知道。

3. **"只有不聪明的人才用 50% 代替不知道"** — 五五开现象在各教育水平人群中均存在，反映了概率思维认知结构的普遍特征，而非智力差异。

## 关联概念

- [[wiki/concepts/calibration.md]] — 50% 异常对校准曲线的影响
- [[wiki/concepts/overconfidence-bias.md]] — 过度自信的另一端——表达不确定性的困难
- [[wiki/concepts/value-elicitation.md]] — 概率判断中的引出方法选择
- [[wiki/concepts/mental-models-approach.md]] — 通过开放式访谈理解概率信念的生态基础

## 书中案例

- 暂未提取（待从原书补充）

## 参考文献

- Fischhoff, B. (2012). *Judgment and Decision Making*. Earthscan.
- Fischhoff, B., & Bruine de Bruin, W. (1999). Fifty–fifty = 50%? *Journal of Behavioral Decision Making*, 12(2), 149-163.