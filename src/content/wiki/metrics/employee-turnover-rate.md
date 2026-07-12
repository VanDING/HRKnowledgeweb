---
type: metric
id: employee-turnover-rate
title: 员工流失率
aliases:
  - Turnover Rate
  - 离职率
  - Separation Rate
  - Separation Rate (Edwards)
  - Voluntary Turnover
  - Involuntary Turnover
description: 特定时期内离开组织的员工数占总员工数的比例——根据自愿/非自愿, 功能/失能分类计算
formula: 分离率 = (期间离职人数 ÷ 期间平均总员工数) × 100%
domains:
  - hranalytics
  - talent
  - performance
tags:
  - 离职
  - 流失
  - 人员流动
  - 保留
sources:
  - "Edwards, Predictive HR Analytics 3e, Ch6"
  - "Cascio, Investing in People 2e, Ch3"
  - "Dessler, HRM 16e, Ch10"
  - "Armstrong, SHRM Handbook 8e, Ch41"
status: draft
created: 2026-07-03
updated: 2026-07-08
related_concepts:
  - "[[wiki/concepts/turnover-analytics.md]]"
  - "[[wiki/concepts/hrm-and-performance.md]]"
  - "[[wiki/frameworks/employee-engagement.md]]"
  - "[[wiki/concepts/people-analytics.md]]"
has_misinterpretations: true
related_metrics:
  - "[[wiki/metrics/retention-rate.md]]"
---

# 员工流失率

## 指标定义

分离率（Separation Rate）是最常用的员工流失测量指标——特定时期内离开组织的员工数占平均总员工数的比例。

> "The most used turnover measure is 'separation rate', which involves the calculation of the 'number of members who left during period' divided by 'the average number of members during this period'." — Edwards Ch6

## 计算公式

```
分离率 = (期间离职人数 ÷ 期间平均总员工数) × 100%
```

## 分类计算

Edwards 强调需要对离职类型进行区分：

| 类型 | 定义 | 含义 |
|:-----|:-----|:-----|
| **自愿流失 (Voluntary)** | 员工主动辞职 | 通常反映组织吸引力问题 |
| **非自愿流失 (Involuntary)** | 裁员/解雇 | 反映组织决策或绩效管理 |
| **功能性流失 (Functional)** | 低绩效者离开 | 可能对组织有利 |
| **非功能性流失 (Dysfunctional)** | 高绩效者离开 | 损失最大，需特别关注 |

## 数据来源
- 人员统计表（员工进出记录）
- 离职面谈记录
- HRIS 系统

## 基准参考
- 行业平均：10-15%/年
- 高绩效企业：5-8%/年
- 关键岗位（技术人员、管理者）：应低于 5%

## 解读指南
- **高流失率**：可能表明薪酬竞争力不足、管理问题、文化问题或招聘不匹配
- **低流失率**：可能表明健康的人员保留，也可能表明无法淘汰低绩效者
- **非功能性流失 > 功能性流失**：预警信号——组织在流失优质人才

## 常见误读

### 误读一：离职率越低越好

- **问题**：将低离职率直接等同于健康的人力资源管理，认为组织应当追求最低的离职率
- **后果**：忽略必要的人员淘汰，低绩效者沉淀导致组织活力下降；为了压低数字而采取不加区分的留人策略，资源浪费在应淘汰者身上
- **正确解读**：健康的离职率包含合理的新陈代谢。需要区分功能性流失（低绩效者离开，对组织有利）与非功能性流失（高绩效者离开，损失最大）。关键岗位离职率比整体离职率更有决策意义
- **关联概念**：[[wiki/concepts/turnover-analytics.md\|离职分析]]

### 误读二：只看总体离职率而不区分离职类型

- **问题**：仅计算整体分离率（separation rate），不区分自愿离职与非自愿离职、功能性离职与非功能性离职
- **后果**：掩盖问题的真实性质——如果整体离职率很低但自愿离职率突然上升，可能意味着组织文化或管理问题正在恶化；如果整体离职率高但主要是非自愿离职（裁员），关注点应在组织战略而非员工保留
- **正确解读**：同时计算自愿离职率、非自愿离职率和功能性/非功能性离职率，分类解读才能准确诊断问题
- **关联概念**：[[wiki/concepts/turnover-analytics.md\|离职分析]]

### 误读三：高绩效者的离职无需特别关注

- **问题**：将所有离职等同看待，认为"有人进就有人出"是正常现象
- **后果**：高绩效者的流失（非功能性流失）对组织的知识资本、客户关系、团队士气的长期损害远远超过一般员工。Noe指出，高绩效者流失是组织竞争力的直接威胁
- **正确解读**：对离职数据进行分层分析——按绩效等级、岗位关键度、任职年限等维度分别计算离职率，重点关注高绩效和关键岗位的离职趋势
- **关联概念**：[[wiki/concepts/turnover-analytics.md\|离职分析]]

## 参考文献
- Edwards, K. & Edwards, M. (2022). *Predictive HR Analytics* (3e). Kogan Page, Ch6.
- Cascio, W. (2022). *Investing in People* (2e). SHRM, Ch3.
