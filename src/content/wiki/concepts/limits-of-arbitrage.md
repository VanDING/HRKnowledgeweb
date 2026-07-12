---
type: concept
title: 套利限制 (Limits of Arbitrage)
aliases:
  - limits of arbitrage
  - 套利限制
  - arbitrage limits
description: 现实世界中'聪明钱'无法完全纠正错误定价的约束条件
domains: ["decision-making", "behavioral-economics", "finance"]
tags: ["behavioral-economics", "finance", "arbitrage", "market-efficiency"]
sources:
  - "Thaler, R. H. (2015). Misbehaving: The Making of Behavioral Economics. W. W. Norton, Ch24-Ch26"
source_lines: [7709, 8523]
status: draft
created: 2026-07-05
updated: 2026-07-05
related_concepts:
  - "[[wiki/concepts/behavioral-economics.md]]"
  - "[[wiki/concepts/behavioral-finance.md]]"
  - "[[wiki/concepts/narrow-framing.md]]"
  - "[[wiki/concepts/overreaction-effect.md]]"
---
# 套利限制 (Limits of Arbitrage)

## 书中定义（原文）

> The LTCM example illustrates what Andrei Shleifer and his frequent coauthor Robert Vishny call the 'limits of arbitrage.' When prices start to move against a money manager and investors start to ask for some of their money back, prices will be driven further against them, which can cause a vicious spiral. The key lesson is that prices can get out of whack, and smart money cannot always set things right.

套利限制是指即使市场价格明显偏离基本面，专业套利者也因各种约束无法完全纠正错误定价的现象。这是行为金融学的核心概念之一，解释了为什么有效市场假说（EMH）的第一支柱——"价格总是正确的"——在现实中无法成立。

## 核心逻辑/机制

1. **基础风险（Fundamental Risk）**：套利者不能确定偏离基本面是否会在短时间内回归。价格可能继续偏离——而且经常如此——导致套利者被迫在亏损时平仓。

2. **噪音交易者风险（Noise Trader Risk）**：非理性交易者（噪音交易者）的情绪可能进一步恶化，使错误定价在短期内更加严重。套利者可能被迫在错误定价加剧时退出市场。

3. **代理问题（Principal-Agent Problem）**：专业套利者管理的是别人的钱。当套利头寸出现亏损时，投资者（委托人）可能要求赎回，迫使基金经理在错误定价最大时平仓，造成"恶性螺旋"。

4. **实施成本（Implementation Costs）**：卖空受限、交易成本、法律限制等现实约束阻止了套利者建立纠正错误定价所需的头寸。

## 关键引用

> "Prices can get out of whack, and smart money cannot always set things right."
>
> — Thaler, Misbehaving, Ch26

## 案例

**Palm / 3Com 套利故事**（Ch24）：这是套利限制的经典案例。2000 年，3Com 将其持有的 Palm 股份通过 IPO 出售，随后计划将剩余股份分配给股东。在 Palm 上市后，其股价飙升到使 3Com 的市值（扣除 Palm 股份后）为负数的程度——即，市场在说 3Com 的核心业务价值是负数。根据一价定律，同一资产不能有两个不同的价格，套利者本应卖出 Palm、买入 3Com 锁定差价。但卖空 Palm 的困难和高成本阻止了这一套利，使价差持续数月。

**LTCM 崩溃**（Ch26）：长期资本管理公司（LTCM）的案例展示了代理问题如何放大套利限制。当 LTCM 的套利头寸开始出现亏损（尽管其模型认为是暂时偏离），投资者的赎回要求迫使 LTCM 平仓，将价格进一步推向错误方向，最终导致整个基金崩溃。

## 实践含义

1. **市场效率的再思考**：HR 在制定薪酬基准时，"市场决定价格"的假设需要审慎——市场可能因套利限制而长时间偏离合理估值。薪酬基准调查只应作为参考，而非绝对标准。

2. **人才套利的限度**：组织试图通过招聘"聪明人"来解决战略问题的假设常常落空——因为"人才套利"同样受限于信息不对称、文化适应成本和组织政治。高薪挖角不是万能的。

## 常见误区

1. **"如果市场存在错误定价，套利者会迅速纠正"** — 现实中，套利者面临基础风险、噪音交易者风险和代理问题等多重约束，使得错误定价可以持续多年。

2. **"套利限制只适用于金融"** — 类似的机制适用于任何存在"价格错配"但纠正受约束的领域：内部劳动力市场定价、培训投资回报评估、内部晋升价值判定。

## 关联概念

- [[wiki/concepts/behavioral-finance.md|Behavioral Finance]] — 套利限制是行为金融学的核心基石
- [[wiki/concepts/overreaction-effect.md|Overreaction Effect]] — 过度反应创造套利机会
- [[wiki/concepts/narrow-framing.md|Narrow Framing]] — 窄框定解释了为什么噪音交易者犯错

## 书中案例

- 暂未提取（待从原书补充）

## 参考文献

- Thaler, R. H. (2015). *Misbehaving: The Making of Behavioral Economics*. W. W. Norton, Ch24-Ch26.
- Shleifer, A., & Vishny, R. W. (1997). The limits of arbitrage. *The Journal of Finance*, 52(1), 35-55.