---
type: metric
title: "薪酬区间渗透率(Range Penetration)"
aliases: ["Range Penetration", "Pay Range Penetration", "薪酬渗透率"]
description: "衡量员工在薪酬等级区间内的相对位置——渗透率 = (实际薪资 - 区间最小值) / (区间最大值 - 区间最小值) × 100%"
domains: ["compensation"]
tags: ["compensation"]
sources:
  - "Milkovich, Newman & Gerhart (2014): Chapter 8"
source_lines: [327, 356]
status: stable
created: 2026-07-05
updated: 2026-07-05
related_concepts:
  - "[[wiki/concepts/external-competitiveness.md]]"
related_frameworks:
  - "[[wiki/frameworks/pay-structure-design.md]]"
related_metrics:
  - "[[wiki/metrics/compa-ratio.md]]"
---

## 书中定义(原文)

> "Range penetration is a measure of where an employee's salary falls within the entire pay range, calculated as the employee's salary minus the range minimum, divided by the range maximum minus the range minimum."
>
> — Milkovich, G.T., Newman, J.M. & Gerhart, B. (2014). Compensation, 11e, Ch8

Milkovich (2014)定义

# 薪酬区间渗透率(Range Penetration)
## 指标定义

区间渗透率（Range Penetration）衡量员工实际薪酬在其薪酬等级区间内的具体位置——从最小值到最大值的百分比位置。与 Compa-Ratio（以中点为基准）互补，区间渗透率更适合用于薪酬规划和绩效加薪决策。

## 计算公式

$$\text{Range Penetration} = \frac{\text{实际薪资} - \text{区间最小值}}{\text{区间最大值} - \text{区间最小值}} \times 100\%$$

**示例**：某等级区间为 $40,000–$60,000，员工薪资为 $48,000：
$$\text{Penetration} = \frac{48{,}000 - 40{,}000}{60{,}000 - 40{,}000} \times 100\% = 40\%$$

## 数据来源

- **实际薪资**：HRIS/薪资系统
- **区间最小值/最大值**：组织的薪酬结构——通常最小值 = 中点 × (1 - 区间宽度的50%)，最大值 = 中点 × (1 + 区间宽度的50%)

## 基准参考

| 渗透率 | 含义 | 典型场景 |
|:------:|:-----|:---------|
| 0% | 正好在区间最小值 | 新入职、刚晋升、Green Circle 以下 |
| 25%-50% | 区间中低段 | 学习成长期员工 |
| 50% | 区间中点 | 完全胜任的合格员工 |
| 50%-75% | 区间中高段 | 经验丰富的绩效稳定者 |
| 75%-100% | 接近顶端 | 资深专家、长期高绩效者 |
| > 100% | Red Circle（超出区间最大值） | 需特别处理 |

## 解读

**区间渗透率 vs Compa-Ratio**：
- Compa-Ratio 回答："相对于市场，我们付了多少？"
- 区间渗透率回答："相对于我们自己的薪酬结构，这个员工还有多少增长空间？"
- 两者结合使用：一名 Compa-Ratio 为100%（在市场中点）但渗透率为80%（接近区间顶端）的员工——说明该等级区间宽度较小

**绩效加薪决策应用**：
- 低渗透率 + 高绩效 → 较大加薪幅度（加速追赶）
- 高渗透率 + 高绩效 → 较小加薪幅度或一次性奖金（防止 Red Circle）
- 无论渗透率 → 低绩效 → 不加薪或最小加薪

## 常见陷阱

1. **忽视区间宽度的差异**——不同等级区间宽度可能不同（低等级20-30%，高等级40-60%）。同样50%的渗透率在不同等级中代表完全不同的薪资水平和增长空间。

2. **将渗透率与 Compa-Ratio 混淆**——两者在区间不对称时可能显著分歧。例如中点偏向低端的等级中，Compa-Ratio 可能为110%而渗透率仅50%。始终同时参考两个指标。

## 参考文献
- Milkovich, Newman & Gerhart (2014): Chapter 8
