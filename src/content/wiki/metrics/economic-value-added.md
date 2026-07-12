---
type: metric
title: 经济增加值 (Economic Value Added — EVA)
aliases:
  - Economic Value Added
  - EVA
  - 经济增加值
description: EVA 衡量企业在扣除全部资本成本后创造的价值——调整后会计利润减去加权平均资本成本与所用总资本之积,是评估多元化企业部门绩效的经济指标
domains:
  - strategy
  - finance
  - corporate-governance
tags:
  - metric
  - EVA
  - divisional-performance
  - Barney
sources:
  - "Barney, J.B. & Hesterly, W.S. (2012). Strategic Management and Competitive Advantage (4e). Pearson. Ch8."
source_lines: [13000, 13500]
status: draft
created: 2026-07-05
updated: 2026-07-05
related_concepts:
  - "[[wiki/concepts/competitive-advantage-barney.md]]"
related_frameworks:
  - "[[wiki/frameworks/m-form-structure.md]]"
---
# 经济增加值 (Economic Value Added — EVA)

## 指标定义

EVA 是衡量企业在扣除全部资本成本后所创造经济价值的指标。它调整会计利润以接近经济利润，然后减去企业所用资本的机会成本。

## 计算公式

$$\text{EVA} = \text{调整后会计利润} - (\text{WACC} \times \text{部门所用总资本})$$

其中：
- **调整后会计利润**：对标准会计利润进行调整（如将研发支出资本化并分期折旧，而非一次性费用化）
- **WACC**：企业加权平均资本成本
- **部门所用总资本**：部门运营中使用的资本总额

## 数据来源

| 组成部分 | 来源 |
|:--------|:------|
| 会计利润 | 损益表，经调整 |
| WACC | 企业财务计算（债务成本 + 权益成本加权） |
| 所用资本 | 资产负债表，部门级别 |

## 关键调整

Barney 提到的典型调整包括将研发支出从费用转为资本化资产并按合理期限折旧——因为研发投入具有长期收益，将其一次性费用化会扭曲当期绩效评估，导致部门总经理削减研发以美化短期利润。

## 基准参考

| EVA 值 | 含义 |
|:------|:------|
| EVA > 0 | 部门正在创造经济价值——回报率超过资本成本 |
| EVA = 0 | 部门赚取恰好等于资本成本的回报——竞争均势 |
| EVA < 0 | 部门正在破坏经济价值——回报率不足以覆盖资本成本 |

## 解读

- **高 EVA** 部门：确认其为经济价值创造者，值得继续投资
- **低/负 EVA** 部门：需要检查是否能通过战略变革提高回报，或是否应该剥离

## EVA vs 会计衡量

| 维度 | 会计衡量 (ROA, ROS等) | EVA |
|:-----|:---------------------|:----|
| 资本成本 | 不纳入 | 明确纳入 |
| 长期投资 | 可能惩罚（研发立即费用化） | 通过调整修正 |
| 与竞争优势的关系 | 间接 | 直接度量经济利润 |

## 常见陷阱

1. **在存在范围经济时 EVA 仍有局限性**：当多个部门共享研发、分销或品牌资源时，无法明确将联合收益分配给任何单一部门。EVA 不能突破范围经济造成的基本模糊性——此时需要定性的管理层判断补充定量分析。

2. **调整的选择影响显著**：哪些会计项目需要调整、如何调整可以显著改变 EVA 的计算结果。不统一的调整标准使跨企业比较困难。

## 关联概念

- [[wiki/concepts/competitive-advantage-barney.md|Competitive Advantage]] — EVA 衡量的是竞争优势的经济视角

## 关联框架

- [[wiki/frameworks/m-form-structure.md|M-form Structure]] — EVA 是 M-form 中部门绩效评估的核心工具

## 参考文献
- Barney, J.B. & Hesterly, W.S. (2012). Strategic Management and Competitive Advantage (4e). Pearson. Ch8.
