---
type: metric
id: cost-per-hire
title: 人均招聘成本
aliases:
  - Cost per Hire
  - 招聘成本
  - Cost per Recruitment
  - 单次招聘成本
description: 填补一个职位的平均总成本——包括内部成本, 外部成本和招聘人员时间成本
formula: 人均招聘成本 = (内部招聘成本 + 外部招聘成本) ÷ 总招聘人数
domains:
  - recruitment
  - hr-analytics
tags:
  - recruitment
  - efficiency
sources:
  - "Dessler, HRM 16e, Ch5"
  - "Armstrong, SHRM Handbook 8e, Ch41"
status: stable
created: 2026-07-03
updated: 2026-07-03
related_concepts:
  - "[[wiki/concepts/recruiting.md]]"
  - "[[wiki/concepts/selection.md]]"
  - "[[wiki/concepts/job-analysis.md]]"
related_metrics:
  - "[[wiki/metrics/time-to-fill.md]]"
  - "[[wiki/metrics/quality-of-hire.md]]"
---

# 人均招聘成本 (Cost per Hire)

## 指标定义

填补一个空缺职位的平均总成本。该指标帮助组织评估招聘职能的效率并优化资源配置。

## 计算公式

```
人均招聘成本 = (内部招聘成本 + 外部招聘成本) ÷ 总招聘人数
```

**典型成本构成**：

| 成本类别 | 包含项目 |
|:---------|:---------|
| **内部成本** | 招聘人员薪资分摊、面试官时间、系统维护 |
| **外部成本** | 猎头费、招聘广告、背景调查、测评费用 |
| **行政成本** | 差旅费、搬迁费、入职相关费用 |

## 数据来源
- 招聘系统（ATS）
- 财务记录
- 猎头和供应商发票

## 基准参考
- 行业差异大：蓝领 $500-2000，专业岗位 $3000-10000，高管 $10000+
- 同一组织内比较比跨组织比较更有意义
- 应分岗位层级计算（而非一个统一数字）

## 解读指南
- **高人招成本**：可能使用过多外部渠道，或招聘流程低效
- **低人招成本**：可能效率高，也可能因依赖低成本渠道导致候选人质量不足
- **趋势分析**：持续上升可能反映劳动力市场紧缺或渠道组合问题

## 常见陷阱
- 忽略人力时间成本（面试官的时间是最大隐形开支）
- 将 offer 未接受的成本计入分母
- 未区分不同岗位类型和层级计算

## 参考文献
- Dessler, G. (2020). *Human Resource Management* (16e). Pearson, Ch5.
- Armstrong, M. (2020). *Armstrong's Handbook of SHRM* (8e). Kogan Page, Ch41.
