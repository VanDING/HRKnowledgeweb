---
type: metric
title: 人均医疗成本（Employee Healthcare Cost Per Capita）
aliases:
  - Employee Healthcare Cost Per Capita
  - 人均医疗保健成本
  - Healthcare Cost Per Employee
description: 组织为每位员工平均支出的医疗健康相关成本——衡量健康福利投入水平和健康风险的财务影响
domains:
  - wellbeing
  - compensation
  - hr-analytics
tags:
  - healthcare-cost
  - benefits-cost
  - health-metrics
  - cost-management
sources:
  - "Armstrong, Armstrong's Handbook of Strategic HRM 8e, Ch27"
status: draft
created: 2026-07-09
updated: 2026-07-09
has_misinterpretations: true
related_concepts:
  - "[[wiki/concepts/employee-wellbeing.md]]"
  - "[[wiki/concepts/health-promotion.md]]"
  - "[[wiki/concepts/benefits-determination.md]]"
  - "[[wiki/concepts/employee-assistance-program.md]]"
related_frameworks:
  - "[[wiki/frameworks/comprehensive-wellbeing-model.md]]"
  - "[[wiki/frameworks/total-worker-health.md]]"
related_metrics:
  - "[[wiki/metrics/wellbeing-index.md]]"
  - "[[wiki/metrics/presenteeism-rate.md]]"
  - "[[wiki/metrics/absenteeism-rate.md]]"
  - "[[wiki/metrics/benefits-cost-per-employee.md]]"
related_templates:
  - "[[wiki/templates/employee-wellbeing-survey.md]]"
---

# 人均医疗成本（Employee Healthcare Cost Per Capita）

## 指标定义

人均医疗成本衡量组织为每位员工平均支出的医疗健康相关费用。它是评估健康福利投入水平和员工健康风险财务影响的核心指标，也是计算健康促进计划 ROI 的关键参考。

## 计算公式

### 基础公式

```
人均医疗成本 = 全年医疗健康总支出 / 平均在职员工人数
```

### 全口径公式

```
人均医疗成本(全口径) = (健康保险费 + 自付医疗费用 + EAP成本 + 健康促进计划成本 + 工伤赔偿费用) / 平均在职员工人数
```

### 分项分解

| 成本构成 | 说明 | 占比参考 |
|:---------|:-----|:--------:|
| 健康保险费 | 组织支付的健康保险/医疗保险费用 | 55-65% |
| 自付医疗费用 | 员工报销/自付部分中的组织补贴 | 15-20% |
| EAP 成本 | 员工帮助计划（咨询、辅导） | 3-5% |
| 健康促进成本 | 体检、健身补贴、健康教育等 | 5-10% |
| 工伤/职业病成本 | 工伤赔偿、职业病治疗 | 5-15% |

## 数据来源

1. **健康保险理赔数据**（匿名化处理）
2. **EAP 使用数据**（不识别个体）
3. **HR 运营数据**（工伤记录、病假统计）
4. **预算数据**（健康福利预算执行情况）

## 使用建议

- **与福祉指数关联分析**：人均医疗成本上升 + 福祉指数下降 = 健康风险累积的预警信号
- **分群分析**：按年龄、岗位、部门细分，发现高风险人群
- **趋势监测**：季度追踪，识别异常波动
- **ROI 计算**：健康促进计划的效果通过"成本节约 = 基线成本 - 干预后成本"衡量

## 常见误读

### 误读一：成本越低越好

- **表现**：管理层将人均医疗成本作为单纯的成本控制指标，追求持续降低
- **后果**：过低的人均医疗成本可能意味着员工在"压缩"自己的健康需求（不去就医、不做检查），长期看会导致更高的出勤主义成本
- **避免方法**：将人均医疗成本与健康结果指标（福祉指数、缺勤率、出勤主义率）关联分析，而非孤立看待
- **来源**：Armstrong, Ch27

### 误读二：相同成本等于相同健康

- **表现**：用行业均值对标来判断自身人均医疗成本是否"正常"
- **后果**：不同行业、地域、人口结构的健康成本基线差异巨大——简单对标无视了员工平均年龄、行业风险等变量
- **避免方法**：控制人口结构变量后的成本比（如年龄标准化后的人均医疗成本）更可比
- **来源**：Armstrong, Ch27

## 参考文献

- Armstrong, M. (2021). *Armstrong's Handbook of Strategic Human Resource Management* (8th ed.). Kogan Page, Ch27.
