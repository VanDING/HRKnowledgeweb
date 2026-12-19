---
type: case
title: "Palm / 3Com 套利失败案例"
book_source: "Thaler, R. H. (2015). Misbehaving: The Making of Behavioral Economics. W. W. Norton, Ch24"
source_lines: [8185, 8214]
status: stable
created: 2026-07-05
description: "Palm / 3Com 套利失败案例"
domains:
  - hr
tags:
  - case-study
sources:
  - "Thaler, R. H. (2015). Misbehaving: The Making of Behavioral Economics. W. W. Norton, Ch24"
updated: 2026-07-05
related_concepts:
  - "[[wiki/concepts/limits-of-arbitrage.md]]"
  - "[[wiki/concepts/behavioral-finance.md]]"
  - "[[wiki/concepts/behavioral-economics.md]]"
---

# Palm / 3Com 套利失败案例

## 背景

2000 年 3 月，网络设备公司 3Com 将其持有的 Palm（Palm Pilot 制造商）股份通过 IPO 方式出售。3Com 计划在 IPO 中出售 Palm 5% 的股份，并在稍后将剩余 95% 的股份分配给现有 3Com 股东（预计 2000 年年底前完成，每持有 1 股 3Com 可获得约 1.5 股 Palm）。

## 过程

Palm 于 2000 年 3 月 2 日上市，IPO 发行价为 $38。上市当天股价飙升至 $95，收盘价为 $76。此时，3Com 持有 Palm 约 95% 的股份，按 Palm 股价计算，3Com 仅持有的 Palm 股份价值就超过每股 $100（按 1.5 股 Palm 计算）。

由于 3Com 除 Palm 之外还有核心业务（网络设备、软件、服务），3Com 的每股价值理论上应至少等于其持有的 Palm 股份价值——再加上其核心业务的正价值。然而，Palm 上市后不久，3Com 的股价约为 $80。这意味着市场认为 3Com 的**核心业务价值为负数**（约 -$20/股）。

这是一个**一价定律**的明显违反：同样的资产（3Com 未来将收到的 Palm 股份）在 Palm 市场被视为价值约 $50/股，在 3Com 市场被视为价值约 -$20/股。套利者应卖出 Palm、买入 3Com 锁定巨额差价。

## 结果

套利并未发生（或未能有效纠正价差），价差持续了数月。原因包括：
- 卖空 Palm 股票非常困难（IPO 后供给不足，卖空费率极高）
- 卖空者面临噪音交易者继续推高 Palm 价格的风险
- 分配时间的不确定性

该价差最终在 3Com 实际分配 Palm 股份前的几个月内逐步收敛，但显著的时间窗口证明了套利限制的有效性。

## 理论映射

- **一价定律的违反**（Ch24）：同一资产不能有两个价格——但现实中 Palm 和 3Com 清楚地展示了这种情况
- **套利限制**（Ch26）：噪音交易者风险 + 卖空限制 + 代理问题，套利者无法纠正明显错误定价
- **行为金融的证据**：金融数据如此清晰的条件下仍无法否定传统理论，说明套利限制是真实存在的系统性力量

## 引用于

- [[wiki/concepts/limits-of-arbitrage.md|Limits of Arbitrage]]
- [[wiki/concepts/behavioral-finance.md|Behavioral Finance]]
## 参考文献

- Thaler, R. H. (2015). Misbehaving: The Making of Behavioral Economics. W. W. Norton, Ch24
