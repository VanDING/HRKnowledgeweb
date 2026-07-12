---
type: playbook
title: CREPID 绩效货币价值估计法 (CREPID Method)
aliases:
  - CREPID
  - Cascio-Ramos Estimate of Performance in Dollars
  - CREPID 方法
description: 通过将岗位工资按关键绩效维度权重分解,再评估每个维度上的绩效变异,系统估算绩效货币价值标准差 (SDy) 的六步操作法
domains:
  - hr-analytics
  - measurement
  - performance-management
tags:
  - CREPID
  - SDy
  - 绩效价值
  - 效用分析
sources:
  - "Cascio & Boudreau (2011): Chapter 9"
source_lines: [289, 318]
status: draft
created: 2026-07-05
updated: 2026-07-05
related_concepts:
  - "[[wiki/concepts/hrm-and-performance.md]]"
  - "[[wiki/concepts/sdy-performance-value.md]]"
related_frameworks:
  - "[[wiki/frameworks/utility-analysis.md]]"
---
# CREPID 绩效货币价值估计法

## 书中定义(原文)

- 需要估计非销售岗位的 SDy（岗位的产出无法直接用美元量化）
- 需要一种系统化、可防御的方法向管理层沟通绩效的货币价值
- 为 BCG 效用模型提供 SDy 输入值
- 与 40%/60% 法相比需要更高的精度和可信度

## 前置条件

- 该岗位的工作描述或关键绩效维度列表
- 岗位的年工资（CREPID 假设平均绩效者的经济价值 = 工资 + 福利）
- 至少一位对岗位有深入了解的主管或 SME（主题专家）
- 对该岗位每个绩效维度上"卓越""平均""不合格"表现的描述

## 计算步骤

### Step 1: 识别关键绩效维度

列出该岗位的主要活动或绩效维度。每个维度应是独立的、可区分的绩效领域。

**检查点**：维度数通常在 5-10 个之间。如果超过 10 个，考虑合并相似的维度。每个维度应覆盖至少 5% 的岗位职责。

### Step 2: 分配维度权重

对每个绩效维度按其时间投入或对整体绩效的重要性分配权重（百分比），权重之和必须等于 100%。

**检查点**：使用岗位分析数据或主管/在岗者的共识来分配权重。避免让任何单个维度权重超过 40%（否则岗位定义可能过于狭窄）。

### Step 3: 将年工资按权重分解到各维度

```
维度年薪 = 岗位年工资 × 维度权重(%)
```

Cascio & Boudreau 示例（会计主管，年薪 $50,000）：

| 维度 | 权重 | 维度年薪 |
|:-----|:----:|:---------|
| 财务报告编制 | 30% | $15,000 |
| 预算分析 | 25% | $12,500 |
| 账户对账 | 20% | $10,000 |
| 内部控制 | 15% | $7,500 |
| 团队管理 | 10% | $5,000 |
| **合计** | **100%** | **$50,000** |

### Step 4: 评估每个维度上的绩效水平

对每个维度，请主管或 SME 按 0-200 或 0-100 量表评价被评估员工的绩效水平：
- **0** = 完全不合格/无产出
- **100** = 平均水平（产出价值 = 工资）
- **200** = 卓越水平（产出价值 = 2 × 工资）

### Step 5: 计算每个员工的美元估值

```
员工总经济价值 = Σ (维度年薪 × 绩效评分/100)
```

### Step 6: 计算 SDy

对全部员工的美元估值计算标准差，得到 SDy。

Cascio & Boudreau 示例结果（会计主管岗位）：平均经济价值 $57,902.50，SDy ≈ $23,791。

## 关键假设与限制

1. **工资 = 平均绩效者的经济价值**：CREPID 的核心假设是平均绩效者创造的价值恰好等于其工资加福利。这是一个保守假设——在大多数组织中，平均绩效者创造的价值应高于其薪资。
2. **维度可独立评估**：CREPID 假设各绩效维度可以独立评估和估值。如果维度之间存在高度相互依赖，聚合估值可能失真。
3. **不适用于按资历/级别付薪的岗位**：对于工资主要由资历决定的岗位（如某些政府或工会岗位），工资可能不能反映绩效价值差异，CREPID 不适合。

## 常见问题

**Q: CREPID 与 40%/60% 法相比如何？**
A: CREPID 更精确但操作成本更高。40%/60% 法仅需岗位年薪和一个假设百分比；CREPID 需要完整的岗位分析和主管评估。通常建议：对关键人才池使用 CREPID，对次要岗位使用 40%/60% 法。

**Q: 如何应对"主管不愿给出差异化的绩效评分"？**
A: 不要求主管对全体员工评分——可以请主管评估"卓越水平"和"不合格水平"的假想员工在每个维度上的产出价值（相对于"平均水平"的 100）。这降低了主管对被评估员工个人感情的干扰。

**Q: 如果员工在各维度上的表现不是线性叠加的怎么办？**
A: CREPID 的线性加权假设在大多数情况下是合理的近似。如果存在强烈的非线性关系（如某个维度失败导致整个岗位失败），考虑使用修正的 CREPID 或选择其他 SDy 估计方法。

## 理论基础

- [[wiki/concepts/sdy-performance-value.md]] — SDy 概念的五种估计方法
- [[wiki/frameworks/utility-analysis.md]] — BCG 效用模型和 SDy 在其中的位置
- [[wiki/concepts/hrm-and-performance.md]] — 绩效货币价值与组织绩效的关系

## 参考文献
- Cascio, W.F. & Ramos, R.A. (1986). Development and application of a new method for assessing job performance in behavioral/economic terms. *Journal of Applied Psychology*, 71, 20-28.
