---
type: metric
title: 人力经济增加值 (HEVA)
aliases:
  - HEVA
  - Human Economic Value Added
  - 人力经济利润
  - Human Capital Value Added
description: 在扣除人力资本成本后的剩余经济利润——衡量人力资本创造的真实经济价值
domains:
  - strategy
  - hr-analytics
  - finance
tags:
  - human-capital
  - value-creation
sources:
  - "Nyberg, Ulrich et al., The Age of HR, 2026, Ch56"
  - "Cascio, Investing in People 2e, Ch5"
status: stable
created: 2026-07-03
updated: 2026-07-03
related_concepts:
  - "[[wiki/concepts/human-capital-narrative.md]]"
  - "[[wiki/concepts/people-analytics.md]]"
related_metrics:
  - "[[wiki/metrics/hr-roi.md]]"
  - "[[wiki/metrics/revenue-per-employee.md]]"
---

# 人力经济增加值 (HEVA)

## 指标定义

HEVA 衡量扣除全部人力相关成本（薪资、福利、培训等）后的剩余经济利润。与 HCROI（比率指标）不同，HEVA 是绝对值指标，表示人力资本创造的"净财富"。

## 计算公式

```
HEVA = 调整后营业利润 - (人力资本总成本 × 资本成本率)
```

或简化版（HCVA）：
```
HCVA = (收入 - 非人力运营成本) ÷ 员工人数(FTE)
```

## HCROI vs HEVA vs HCVA

| 指标 | 类型 | 表达方式 | 核心问题 |
|:-----|:-----|:---------|:---------|
| **HCROI** | 比率 | 回报:投入 | 每投入一元获多少利润？ |
| **HEVA** | 绝对值 | 剩余利润（$） | 扣除人力资本成本后剩多少？ |
| **HCVA** | 绝对值 | 人均增加值（$） | 每人创造多少净价值？ |

## 数据来源
- 财务报表（损益表、利润分析）
- 薪酬与福利数据
- 运营成本数据

## 解读指南
- **正 HEVA**：人力资本投资产生的收益超过资本成本，创造了经济价值
- **负 HEVA**：人力资本组合的成本超过其产生的价值——即使会计利润为正
- **趋势更重要**：HEVA 的持续增长表明人力资本配置在改善
- **结构分析**：不同业务单元/地区的 HEVA 对比可能揭示资源配置的问题

## 常见陷阱
- 忽略资本成本或使用不合理的资本成本率
- 将 HEVA 与 HCROI 混淆使用（比率与绝对值的差异对决策影响不同）
- 在跨行业比较中使用 HEVA（行业资本结构差异可能导致误导）

## 参考文献
- Nyberg, A.J., Ulrich, D. et al. (2026). *The Age of HR*. Center for Executive Succession, Ch56.
- Cascio, W. (2022). *Investing in People* (2e). SHRM, Ch5.
