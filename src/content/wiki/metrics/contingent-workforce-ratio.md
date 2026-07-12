---
type: metric
id: contingent-workforce-ratio
title: 合约工比率
aliases:
  - 合约工占比
  - Contingent Workforce Ratio
  - 非正式用工比例
  - 灵活用工比率
description: 衡量非标准雇用(合约工, 临时工, 平台工作者)占总劳动力的比率
formula: 合约工比率 = 合约工总量(FTE折算) ÷ (员工总量 + 合约工总量(FTE)) × 100%
domains:
  - hranalytics
  - talent
tags:
  - 指标
  - 零工经济
  - 劳动力规划
sources:
  - "Dessler, HRM 16e, Ch18"
  - "Cascio & Boudreau, Investing in People 2e, Ch3"
status: draft
created: 2026-07-03
updated: 2026-07-03
related_concepts:
  - "[[wiki/concepts/gig-economy-and-contingent-workforce.md]]"
  - "[[wiki/concepts/hr-planning.md]]"
related_metrics:
  - "[[wiki/metrics/hr-metrics-overview.md]]"
  - "[[wiki/metrics/labor-cost-per-fte.md]]"
---
# 合约工比率

## 指标定义

合约工比率衡量组织中非标准雇佣方式工作者占全体工作者的比例。

## 计算公式

$$
\text{合约工比率} = \frac{\text{合约工总量（FTE折算）}}{\text{员工总量 + 合约工总量（FTE）}} \times 100\%
$$

其中合约工包括：独立承包商、平台工作者、临时工、劳务派遣人员。

## 解读

| 比率区间 | 典型特征 | 关注点 |
|:---------|:---------|:-------|
| **< 10%** | 以固定全职员工为主 | 成本结构刚性，灵活性不足 |
| **10-25%** | 适度灵活用工 | 平衡灵活性与合规性 |
| **25-40%** | 显著依赖合约工 | 关注分类合规和文化融合 |
| **> 40%** | 高度零工/合约导向 | 核心能力保留风险，法务风险高 |

## 使用场景

- **劳动力规划**：评估劳动力结构的灵活性和成本弹性
- **风险管理**：监控合约工占比过高导致的分类合规和知识流失风险
- **成本分析**：结合 `labor-cost-per-fte.md` 比较正式员工与合约工的全成本差异
- **人才策略**：评估企业在"获取 vs 拥有"人才天平上的位置

## 数据来源

- 薪酬管理系统（差旅费、采购系统中的合约工付款记录）
- HR系统中的正式员工数据
- VMS（供应商管理系统）中的临时工/合同工记录

## 相关指标

| 相关指标 | 关系 |
|:---------|:-----|
| `labor-cost-per-fte.md` | 以FTE折算比率结合人均成本进行劳动力成本分析 |
| `hr-metrics-overview.md` | 合约工比率属于劳动力结构类指标 |
| `retention-rate.md` | 关注正式员工留存率与合约工比率的相关性 |

## 注意事项

- **FTE折算**：合约工通常工时不同于全职员工，按总工时除标准工时应最为准确
- **分类准确性**：错误的分类（如将雇员误标为承包商）会严重扭曲此指标
- **行业差异**：某些行业（如科技、创意服务）天然有更高的合约工比率
- **趋势比绝对值更有价值**：纵比同一组织不同时期的趋势比单一横比更有意义

## 参考文献
- Dessler, G. (2020). Human Resource Management (16e). Pearson, Ch18: Managing HR in Small and Entrepreneurial Firms.
- Cascio, W.F. & Boudreau, J.W. (2011). Investing in People (2e). FT Press, Ch3.
