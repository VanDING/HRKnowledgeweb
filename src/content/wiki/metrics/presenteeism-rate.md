---
type: metric
title: 出勤主义率（Presenteeism Rate）
aliases:
  - Presenteeism Rate
  - 带病工作率
  - Sickness Presenteeism Rate
description: 员工在健康状态不佳时仍坚持工作出勤的比例——衡量组织出勤主义文化的隐性成本
domains:
  - wellbeing
  - hr-analytics
  - performance
tags:
  - presenteeism
  - health-metrics
  - productivity-loss
  - absenteeism-alternative
sources:
  - "Armstrong, Armstrong's Handbook of Strategic HRM 8e, Ch27"
  - "Spector, I-O Psychology 7e, Ch11"
  - "Robbins & Judge, Organizational Behavior 18e, Ch17"
status: draft
created: 2026-07-09
updated: 2026-07-09
has_misinterpretations: true
related_concepts:
  - "[[wiki/concepts/presenteeism.md]]"
  - "[[wiki/concepts/employee-wellbeing.md]]"
  - "[[wiki/concepts/absenteeism.md]]"
  - "[[wiki/concepts/employee-absenteeism.md]]"
  - "[[wiki/concepts/burnout.md]]"
related_frameworks:
  - "[[wiki/frameworks/comprehensive-wellbeing-model.md]]"
  - "[[wiki/frameworks/job-demands-resources-model.md]]"
related_metrics:
  - "[[wiki/metrics/absenteeism-rate.md]]"
  - "[[wiki/metrics/wellbeing-index.md]]"
  - "[[wiki/metrics/engagement-score.md]]"
  - "[[wiki/metrics/employee-healthcare-cost-per-capita.md]]"
related_templates:
  - "[[wiki/templates/employee-wellbeing-survey.md]]"
---

# 出勤主义率（Presenteeism Rate）

## 指标定义

出勤主义率衡量员工在健康状态不佳时仍坚持工作出勤的普遍程度。与缺勤率相反，出勤主义反映的是"应该请假但未请假"的现象——而这往往比缺勤本身造成更大的生产力损失。

## 计算公式

### 基础公式

```
出勤主义率 = (过去12个月中带病工作天数 / 总工作天数) × 100%
```

### 调查法公式（更常用）

```
出勤主义率 = (过去12个月中至少1次带病工作的人数 / 调查总人数) × 100%
```

### 成本计算公式

```
出勤主义生产力损失 = 出勤主义天数 × 平均日生产力损失率 × 平均日薪 × 人数

其中：
- 平均日生产力损失率因疾病类型而异，通常估算为 30-60%
- 具体可通过 Work Limitations Questionnaire (WLQ) 或 Health and Work Performance Questionnaire (HPQ) 测量
```

## 数据来源

| 方法 | 说明 | 优势 | 劣势 |
|:-----|:------|:-----|:------|
| **自评调查** | 询问员工在给定时期内是否带病工作 | 最简单，成本最低 | 回忆偏差，可能低估 |
| **WLQ 问卷** | Work Limitations Questionnaire | 可量化生产力损失程度 | 问卷较长 |
| **HPQ 问卷** | WHO Health and Work Performance Questionnaire | 标准化，可对标 | 成本较高 |
| **健康保险数据** | 用药模式、就医频率 vs 出勤记录 | 客观数据 | 隐私问题 |

## 基准参考

| 水平 | 出勤主义率 | 说明 |
|:----:|:----------:|:-----|
| 🟢 低 | <20% | 健康出勤文化，员工在需要时敢请假 |
| 🟡 中等 | 20-40% | 存在一定出勤文化压力 |
| 🟠 高 | 40-60% | 明显的出勤主义问题，需组织层面干预 |
| 🔴 危险 | >60% | 严重的出勤主义文化，需紧急文化干预 |

## 使用建议

- **与缺勤率配对使用**：出勤主义率 + 缺勤率同时监测，两者此消彼长的关系揭示组织健康状态
  - 低缺勤率 + 高出勤主义率 = 假性健康（最危险）
  - 中缺勤率 + 低出勤主义率 = 健康状态（员工敢请假）
- **匿名调查**：出勤主义测量必须匿名，否则员工出于顾虑可能不真实回答
- **关注趋势**：出勤主义率的上升趋势通常先于缺勤率上升（员工带病坚持 → 最终崩溃）

## 常见误读

### 误读一：出勤主义率高说明员工敬业

- **表现**：看到高出勤率——无论是正常出勤还是带病出勤——就理解为"员工敬业"
- **后果**：将出勤主义误评为敬业度，会强化出勤文化，反而增加了员工的长期健康风险
- **避免方法**：明确区分敬业度（投入、热情、承诺）和出勤主义（带病勉强工作），两者在本质上是互斥的
- **来源**：Robbins, Ch17; Armstrong, Ch27

### 误读二：缺勤率低就不需要关注出勤主义

- **表现**：组织缺勤率低于行业平均，管理层认为健康管理成效良好
- **后果**：如前所述，缺勤率低 + 出勤主义高是最危险的组合——健康问题尚未暴露但代价已经在积累
- **避免方法**：同时测量两率，计算"总生产力损失 = 缺勤损失 + 出勤主义损失"
- **来源**：Spector, Ch11

## 参考文献

- Armstrong, M. (2021). *Armstrong's Handbook of Strategic Human Resource Management* (8th ed.). Kogan Page, Ch27.
- Spector, P. E. (2017). *Industrial and Organizational Psychology: Research and Practice* (7th ed.). Wiley, Ch11.
- Robbins, S. P. & Judge, T. A. (2018). *Organizational Behavior* (18th ed.). Pearson, Ch17.
