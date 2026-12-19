---
type: metric
title: 招聘周期
aliases:
  - Time to Fill
  - 招聘周期
  - Days to Fill
  - 补员周期
  - Time to Hire
description: 从职位申请批准到候选人接受 offer 的平均天数——衡量招聘流程速度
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
related_metrics:
  - "[[wiki/metrics/cost-per-hire.md]]"
  - "[[wiki/metrics/quality-of-hire.md]]"
---

# 招聘周期 (Time to Fill)

## 指标定义

从招聘需求正式批准到候选人接受 offer 的平均日历天数。

## 计算公式

```
招聘周期 = 所有填补职位(offer接受日期 - 需求批准日期)的总天数 ÷ 填补职位数
```

**注意**：有时使用 **Time to Start**（入职日期）替代 offer 接受日期，将入职前准备周期也纳入考量。

## 数据来源
- 招聘系统（ATS）
- HRIS

## 基准参考
- 行业平均：30-45 天
- 专业/技术岗位：45-60 天
- 高管岗位：60-90 天
- 校园招聘：90-120 天（按学期节奏）

## 解读指南
- **短周期**：高效的招聘流程，但也可能表明筛选不充分
- **长周期**：可能因候选人评估标准不清晰、决策流程过慢或劳动力市场紧缺
- **应与招聘质量联合解读**：单独看周期可能误导优化方向

## 常见陷阱
- 未区分主动招聘与被动候选人来源（渠道差异极大）
- 未按岗位层级和类型分层计算
- 忽略季节性因素（年末、假期期间自然延长）

## 参考文献
- Dessler, G. (2020). *Human Resource Management* (16e). Pearson, Ch5.
- Armstrong, M. (2020). *Armstrong's Handbook of SHRM* (8e). Kogan Page, Ch41.
