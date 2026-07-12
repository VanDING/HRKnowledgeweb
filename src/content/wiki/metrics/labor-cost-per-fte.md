---
type: metric
title: 人均劳动力成本
aliases:
  - Labor Cost per FTE
  - 人均人工成本
  - 劳动力成本率
  - Labor Cost Ratio
  - 人工成本占比
description: 每名全职员工的平均总雇佣成本——含薪资, 福利, 培训, 招聘分摊等全部人力支出
domains:
  - hranalytics
  - compensation
  - finance
tags:
  - 劳动力成本
  - 人工成本
  - 运营效率
sources:
  - "Cascio, Investing in People 2e, Ch5"
  - "Edwards, Predictive HR Analytics 3e, Ch6"
status: draft
created: 2026-07-03
updated: 2026-07-03
related_concepts:
  - "[[wiki/concepts/hrm-functions.md]]"
related_metrics:
  - "[[wiki/metrics/revenue-per-employee.md]]"
  - "[[wiki/metrics/benefits-cost-per-employee.md]]"
  - "[[wiki/metrics/hr-roi.md]]"
---

# 人均劳动力成本 (Labor Cost per FTE)

## 指标定义

每名全职员工的总雇佣成本——这是分析劳动生产率的基础数据，也是战略成本管理的关键输入。

## 计算公式

```
人均劳动力成本 = 劳动力总成本 ÷ 平均员工数(FTE)
```

**劳动力总成本包含**：
- 基本薪资 + 奖金 + 佣金
- 法定福利 + 企业福利
- 培训与招聘分摊
- 其他员工相关费用

**劳动力成本占比**：
```
劳动力成本率 = 劳动力总成本 ÷ 运营总收入 × 100%
```

## 数据来源
- 财务/成本核算系统
- 薪资系统
- HRIS

## 基准参考
- 劳动力成本占收入比例（行业差异显著）
  - 知识密集型（科技/金融）：15-30%
  - 劳动密集型（零售/制造）：30-50%
  - 服务业：40-60%

## 解读指南
- **高人均成本**：高薪资策略或高福利投入——需验证是否带来相应生产力
- **低人均成本**：低成本策略或低竞争力——需关注人才吸引与保留
- **劳动力成本率上升**：如果同时伴随营收增长放缓，这是利润压缩信号
- **单位劳动力成本(UCL)**：将劳动力成本与生产力挂钩的最有效方式

## 常见陷阱
- 将承包商/临时工成本从劳动力成本中排除（实际工作中应包含）
- 劳动力成本率在不同行业间直接比较
- 忽略劳动力成本的结构（固定 vs 变动）对决策的影响差异

## 参考文献
- Cascio, W. (2022). *Investing in People* (2e). SHRM, Ch5.
