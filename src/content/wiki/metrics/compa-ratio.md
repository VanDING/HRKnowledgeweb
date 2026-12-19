---
type: metric
title: "薪酬比较比率(Compa-Ratio)"
aliases: ["Compa-Ratio", "Compa Ratio", "薪酬比率"]
description: "衡量员工实际薪酬相对于薪酬等级中点的位置——compa-ratio = 实际薪资 / 等级中点 × 100%"
domains: ["compensation"]
tags: ["compensation"]
sources:
  - "Milkovich, Newman & Gerhart (2014): Chapter 8"
source_lines: [641, 670]
status: stable
created: 2026-07-05
updated: 2026-07-05
related_concepts:
  - "[[wiki/concepts/external-competitiveness.md]]"
  - "[[wiki/concepts/internal-alignment.md]]"
related_frameworks:
  - "[[wiki/frameworks/pay-structure-design.md]]"
---

## 书中定义(原文)

> "The compa-ratio compares an employee's actual pay rate to the midpoint of the pay range, computed by dividing the employee's pay rate by the midpoint. A compa-ratio of 1.0 (or 100 percent) means the employee is paid exactly at the market rate."
>
> — Milkovich, G.T., Newman, J.M. & Gerhart, B. (2014). Compensation, 11e, Ch8

Milkovich (2014)定义

# 薪酬比较比率(Compa-Ratio)
## 指标定义

薪酬比较比率（Compa-Ratio）是衡量员工实际基本工资相对于其所在薪酬等级中点（midpoint）位置的指标，用于评估个体薪酬在市场中的定位以及组织整体薪酬水平的竞争力。

## 计算公式

$$\text{Compa-Ratio} = \frac{\text{员工实际基本工资}}{\text{薪酬等级中点值}} \times 100\%$$

**变体**：
- **个体 Compa-Ratio**：单个员工薪资 / 所在等级中点
- **部门 Compa-Ratio**：部门员工平均薪资 / 各部门等级中点的加权平均值
- **组织 Compa-Ratio**：全体员工的平均实际薪资 / 各等级中点的加权平均值

## 数据来源

- **实际薪资**：来自HRIS/薪资系统
- **等级中点**：来自组织的薪酬结构——通常基于市场调查数据和薪酬政策线设定
- **目标对比**：市场调查数据（第三方调查或自行调查）

## 基准参考

| Compa-Ratio | 含义 | 典型场景 |
|:----------:|:-----|:---------|
| < 80% | 显著低于市场 | 新入职员工、培训期、绩效不佳 |
| 80%-90% | 低于市场 | 学习期员工、Green Circle 新员工 |
| 90%-100% | 接近市场中点 | 合格绩效的在岗员工 |
| 100% | 正好在市场 | "完全合格"员工的定位标准 |
| 100%-110% | 高于市场中点 | 高绩效/高经验员工 |
| > 110% | 显著高于市场 | 资深专家、Red Circle 员工 |

**组织层面的目标值**：
- **领先策略（Lead）**：Compa-Ratio ≥ 105%
- **匹配策略（Match）**：Compa-Ratio ≈ 100%
- **滞后策略（Lag）**：Compa-Ratio < 95%

## 解读

**高 Compa-Ratio（> 105%）的含义**：
- 正面：员工经验丰富、绩效卓越、长期留住关键人才
- 负面：薪酬成本高于市场、可能存在 Red Circle 问题（冻结加薪风险）
- 行动：评估是否应晋升至更高等级、或转为一次性奖金而非基本工资增长

**低 Compa-Ratio（< 90%）的含义**：
- 正面：新员工在学习期、薪酬成本低于市场
- 负面：员工可能感知不公平、存在流失风险
- 行动：制定加速追赶计划、或评估 Green Circle 调整

## 常见陷阱

1. **将 Compa-Ratio 等同于绩效指标**——Compa-Ratio 反映的是薪酬定位，不是绩效水平。一名高 Compa-Ratio 员工可能绩效一般但资历深厚；一名低 Compa-Ratio 员工可能是高绩效新员工。必须结合绩效评估数据综合判断。

2. **忽视等级中点的准确性**——如果薪酬等级中点本身已偏离市场（因过时的调查数据或错误的政策线设定），Compa-Ratio 的计算就失去了意义。定期更新市场调查数据和等级中点至关重要。

3. **仅关注个体而忽略群体模式**——单看个体 Compa-Ratio 容易错失系统性偏差。应按性别、种族、年龄分组分析 Compa-Ratio 分布，以识别潜在的歧视性模式（合规风险）。

## 关联概念

- **薪酬等级中点（Pay Grade Midpoint）**：Compa-Ratio 的分母——通常基于市场线和薪酬政策设定
- **Green Circle / Red Circle**：Green = 低于区间最小值，Red = 高于区间最大值——Compa-Ratio 可辅助识别这些状态
- **外部竞争力（External Competitiveness）**：Compa-Ratio 是衡量组织薪酬外部竞争力的核心指标之一
- **区间渗透率（Range Penetration）**：与 Compa-Ratio 互补——衡量员工在区间内的具体位置

## 参考文献
- Milkovich, Newman & Gerhart (2014): Chapter 8
