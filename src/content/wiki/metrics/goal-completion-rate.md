---
type: metric
title: 目标完成率
aliases:
  - Goal Completion Rate
  - 目标达成率
  - Objective Achievement Rate
description: 在指定周期内员工完成既定目标的比例——用于衡量目标设定质量和执行效果
formula: 目标完成率 = (已达标目标数 ÷ 总设定目标数) × 100%
domains:
  - performance
tags:
  - goal
  - OKR
  - goal-setting
sources:
  - Noe, Strategic HRM 2ce, Ch9
  - Armstrong, SHRM Handbook 8e, Ch16
status: stable
created: 2026-07-08
updated: 2026-07-08
has_misinterpretations: true
related_concepts:
  - "[[wiki/concepts/goal-setting-pitfalls.md]]"
  - "[[wiki/concepts/goal-setting-theory-core.md]]"
  - "[[wiki/concepts/stretch-goals.md]]"
related_metrics:
  - "[[wiki/metrics/performance-rating-distribution.md]]"
related_playbooks:
  - "[[wiki/playbooks/okr-cycle.md]]"
---

# 目标完成率 (Goal Completion Rate)

## 指标定义

目标完成率是衡量在特定绩效周期内，员工实际达成的目标数与设定目标总数的比例。这一指标表面上反映了目标的达成程度，但深入分析需要考虑目标的难度、质量和设定过程。

> "The size and frequency of pay increases are determined by two factors: the individual's performance rating and the individual's position in a range." — Noe, Strategic HRM 2ce, Ch9

目标的完成率必须放在目标设定的质量语境中解读——过于容易的目标导致虚高的完成率，过于困难的目标导致偏低的完成率，两者都无法反映真实的绩效水平。

## 计算公式

```
目标完成率 = (已达标目标数 ÷ 总设定目标数) × 100%
```

## 分类计算

| 类型 | 计算方式 | 适用场景 |
|:-----|:---------|:---------|
| **简单完成率** | 达标目标 ÷ 总目标 × 100% | 日常运营目标追踪 |
| **加权完成率** | Σ(目标i权重 × 达成率i) ÷ Σ权重 | 目标重要性不同的场景 |
| **挑战目标完成率** | 含延伸目标（Stretch Goals）的完成评估 | OKR 框架下的目标追踪 |
| **周期同比完成率** | 本周期完成率 − 上周期完成率 | 趋势分析 |

## 数据来源
- 目标管理系统（如 OKR 工具）
- 绩效管理系统的目标追踪模块
- 管理者年度评估记录

## 基准参考
- 典型年度目标完成率：70-80%（含延伸目标）
- OKR 框架推荐：60-70%（完成率过高说明目标不够挑战）
- 运营型目标（非延伸目标）：85-95%

## 解读指南
- **完成率 > 90%**：可能表明目标设定过于保守，缺乏挑战性；也可能表明执行力优秀——需结合目标难度判断
- **完成率 < 50%**：可能表明目标设定过于激进，或执行障碍严重；需要区分是目标质量问题还是执行能力问题
- **趋势变化**：连续周期完成率上升但如果业绩没有同步提升，可能是目标"通胀"的信号

## 常见误读

### 误读一：目标完成率越高越好

- **问题**：将高目标完成率直接等同于高绩效，鼓励员工设定容易达成的安全目标
- **后果**：目标失去了牵引提升的功能——员工追求的是"确保完成"而非"突破自我"。Noe 指出，激励强度（incentive intensity）的设计需要平衡：太弱的激励无法驱动绩效，但太强且绑定容易达成的目标，会鼓励短期主义和安全行为
- **正确解读**：目标完成率必须与目标难度联合解读。OKR 理念下 60-70% 的完成率可能是健康的信号——说明目标有足够的挑战性。需要引入目标难度评级作为完成率的调节变量
- **关联概念**：[[wiki/concepts/stretch-goals.md|延伸目标]]

### 误读二：只看整体完成率忽略目标质量

- **问题**：只统计完成率数字，不审核目标本身的质量（是否符合 SMART 原则、是否与战略对齐、是否可衡量）
- **后果**：Armstrong 指出，目标设定的核心问题在于战略目标向个体目标的"瀑布式"转化远比理论描述困难——组织目标可能定义不清或与员工工作相差太远。在这种情况下，完成率衡量的是"做了多少"，而非"做对了什么"
- **正确解读**：在使用目标完成率之前，先审计目标质量——每个目标是否符合 SMART 标准？是否与部门/公司目标对齐？完成率应与目标质量评分同时呈现
- **关联概念**：[[wiki/concepts/goal-setting-theory-core.md|目标设置理论核心]]

### 误读三：所有目标的完成率应当统一衡量

- **问题**：对日常运营目标、发展目标和延伸目标使用统一的完成率标准
- **后果**：不同类型的本质差异被掩盖。运营目标追求高完成率（95%+），延伸目标天然完成率低（50-60%），混在一起使指标失去解释力
- **正确解读**：按目标类型分层计算完成率，分别设定基准线。对延伸目标，关注"完成质量"和"学到什么"而非单纯的"是否完成"
- **关联概念**：[[wiki/concepts/goal-setting-pitfalls.md|目标设定的潜在陷阱]]

## 参考文献
- Noe, R.A., Hollenbeck, J.R., Gerhart, B., & Wright, P.M. (2016). *Strategic Human Resource Management* (2nd Canadian ed.). McGraw-Hill Ryerson. Ch9.
- Armstrong, M. (2021). *Armstrong's Handbook of Strategic Human Resource Management* (8th ed.). Kogan Page. Ch16.
