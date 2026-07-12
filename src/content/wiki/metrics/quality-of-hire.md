---
type: metric
title: 招聘质量
aliases:
  - Quality of Hire
  - 招聘质量指数
  - Hiring Quality Index
  - New Hire Performance
  - 新员工绩效
description: 衡量新招员工的整体价值和贡献度的复合指标——通常结合留任率, 绩效评级和经理满意度
domains:
  - recruitment
  - performance
tags:
  - 招聘
  - 质量
  - 人才
sources:
  - "Becker et al., The HR Scorecard, 2001"
  - "Cascio, Investing in People 2e, Ch8"
status: draft
created: 2026-07-03
updated: 2026-07-03
related_concepts:
  - "[[wiki/concepts/recruiting.md]]"
  - "[[wiki/concepts/selection.md]]"
related_metrics:
  - "[[wiki/metrics/cost-per-hire.md]]"
  - "[[wiki/metrics/time-to-fill.md]]"
  - "[[wiki/metrics/retention-rate.md]]"
---

# 招聘质量 (Quality of Hire)

## 指标定义

衡量新招员工对组织的整体贡献度。这是招聘领域最难定义但也最重要的指标——成本和时间衡量效率，但质量衡量有效性。

## 常见构成

招聘质量通常是一个复合指数，包括以下维度：

| 维度 | 权重建议 | 测量时间点 |
|:-----|:--------:|:----------|
| 试用期绩效评级 | 30-40% | 3-6 个月 |
| 1 年留任 | 20-30% | 12 个月 |
| 经理满意度评分 | 15-20% | 3-6 个月 |
| 达产时间 | 10-15% | 3-6 个月 |

## 计算公式示例

```
招聘质量指数 = (绩效评级得分 × 0.35) + (留任率得分 × 0.25) + (经理满意度 × 0.20) + (达产速度得分 × 0.20)
```

## 数据来源
- 绩效管理系统
- 经理调查
- ATS + HRIS

## 解读指南
- 招聘质量应作为招聘效率指标的制衡——低质量+低招聘成本=浪费
- 与 Cost per Hire、Time to Fill 构成"铁三角"指标：
  - 高成本+高质量+快速度 = 理想但难以持续
  - 低成本+低质量 = 虚假效率
  - 高成本+高质量但慢速度 = 战略性

## 常见陷阱
- 在缺乏足够数据点前过早测量（新员工不足 3 个月的绩效评级不稳定）
- 未控制"管理者严苛度"差异（某些管理者天然评分偏低）
- 忽略招聘渠道与质量的关联分析

## 参考文献
- Becker, B.E. et al. (2001). *The HR Scorecard*. Harvard Business School Press.
