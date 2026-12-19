---
type: metric
title: 不利影响率
aliases:
  - Adverse Impact Ratio
  - 4/5 Rule
  - 四分之五规则
  - Disparate Impact Ratio
  - 差别影响比
  - Selection Rate Ratio
description: 受保护群体与被保护群体的甄选率之比——EEOC 四分之五规则的量化判定标准
domains:
  - hr-compliance
  - legal
  - recruitment
  - hr-analytics
  - deib
tags:
  - compliance
  - EEO
  - discrimination
sources:
  - "Dessler, HRM 16e, Ch2"
  - "EEOC Uniform Guidelines"
status: stable
created: 2026-07-03
updated: 2026-07-03
related_concepts:
  - "[[wiki/concepts/equal-employment-opportunity.md]]"
  - "[[wiki/concepts/disparate-treatment-vs-impact.md]]"
  - "[[wiki/concepts/selection.md]]"
  - "[[wiki/concepts/affirmative-action.md]]"
related_metrics:
  - "[[wiki/metrics/selection-ratio.md]]"
  - "[[wiki/metrics/eeo-complaint-rate.md]]"
---

# 不利影响率 (Adverse Impact Ratio)

## 指标定义

不利影响（Adverse Impact）指表面上中立的雇佣实践对受保护群体产生非比例的不利结果。四分之五规则（4/5 Rule）是 EEOC 的实用判定标准。

## 计算公式

```
不利影响率 = (受保护群体的甄选率) ÷ (最高甄选率群体的甄选率)
```

**四分之五规则的判定标准**：
- **不利影响率 ≥ 0.80 (80%)** → 通常被认为无不利影响
- **不利影响率 < 0.80** → 可能需要进一步调查是否存在差别影响

## 示例

假设男性申请人通过某个测试的比例为 50%，女性为 35%：

```
不利影响率 = 35% ÷ 50% = 0.70 (70%)
```

0.70 < 0.80 → 该测试可能对女性产生不利影响。

## 数据来源
- 招聘系统（按群体分类的筛选阶段数据）
- EEO-1 报告数据
- 员工人口统计记录

## 适用领域
不利影响率可应用于 HR 的全流程：
- **招聘筛选**：面试通过率、测试通过率的群体间比较
- **晋升**：不同群体在晋升决策中的比例
- **裁员**：不同群体在裁员中被选中的比例
- **绩效评级**：绩效评级分布的群体差异

## 解读指南
- **不利影响率 < 80%**：触发 EEOC 审查的初步阈值，需要进一步分析
- **不利影响率 > 80%**：技术上"安全"，但应持续监控趋势
- **小样本需谨慎**：当某个群体的候选人数量<5时，比率可能因随机波动而失真
- **业务必要性**：即使存在不利影响，若可证明该实践是"业务必要"的，仍可能合法

## 常见陷阱
- 小样本导致错误结论（5/10 vs 4/5 的比率差异可能只是随机波动）
- 忽略申请池的"预筛选"阶段（招聘广告发布位置本身可能导致不同群体的申请比例差异）
- 将四分之五规则视为法律标准而非实用筛查工具

## 参考文献
- Dessler, G. (2020). *Human Resource Management* (16e). Pearson, Ch2.
- EEOC, Uniform Guidelines on Employee Selection Procedures (1978), 29 CFR Part 1607.
