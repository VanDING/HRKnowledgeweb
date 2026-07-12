---
type: concept
title: 绩效货币价值标准差 (SDy)
aliases:
  - SDy
  - SDp
  - Standard Deviation of Performance in Dollars
  - 绩效的货币价值
  - 绩效标准差
  - Dollar Value of Performance
description: 员工年度工作绩效的标准差以货币表达的值,是效用分析中最关键的参数,表示"最好和最差员工之间经济价值的差异程度"
domains:
  - hr-analytics
  - measurement
  - staffing
tags:
  - SDy
  - 效用分析
  - 绩效价值
  - 选拔效用
  - 培训ROI
sources:
  - 'Cascio & Boudreau (2011): Chapter 9'
source_lines:
  - 275
  - 474
status: draft
created: 2026-07-05
updated: 2026-07-05
related_concepts:
  - "[[wiki/concepts/hrm-and-performance.md]]"
  - "[[wiki/concepts/selection.md]]"
  - "[[wiki/concepts/training-and-development.md]]"
related_frameworks:
  - "[[wiki/frameworks/utility-analysis.md]]"
  - "[[wiki/frameworks/lamp-framework.md]]"
related_playbooks:
  - "[[wiki/playbooks/crepid-method.md]]"
  - "[[wiki/playbooks/performance-review-meeting.md]]"
  - "[[wiki/playbooks/performance-review-process.md]]"
related_metrics:
  - "[[wiki/metrics/performance-rating-distribution.md]]"
---

# 绩效货币价值标准差 (SDy)

## 书中定义(原文)

员工年度工作绩效在组织中产生的经济价值的标准差，是将统计分析中"绩效效应量"转化为"美元价值"的核心桥梁参数。

## 完整定义

SDy（Standard Deviation of Performance in Dollars，本书亦记为 SDp）是效用分析的三个核心参数之一（另两个是效度系数 r 和选拔比率 SR）。它将"一个标准差绩效改进"这种统计表述转化为管理层可以理解的语言——美元。

> "In a job that is purely sales, it may be reasonable to say that each person's sales level, minus the cost of the infrastructure and remuneration, would be a reasonable estimate of the economic value of his or her performance."

(Cascio & Boudreau, Investing in People 2e, Chapter 9)

SDy 的核心洞察是：不是所有岗位的绩效 variability 都同等有价值。某些岗位（如外科医生、投资经理、关键销售岗位）的最好与最差员工之间的经济价值差异可能达到数十万美元，而其他岗位的差异可能微乎其微。SDy 捕捉的就是这个差异的大小。

## 核心逻辑/机制

### SDy 在效用分析中的位置

在 BCG 效用模型中，SDy 是连接统计效度系数与实际美元回报的转换因子：

```
ΔU = N × t × SDy × r(xy) × (λ/φ)(i) - C
```

如果 SDy 被低估 50%，效用估计也会被低估 50%。因此 SDy 的准确性是整个效用分析质量的关键决定因素。

### 五种 SDy 估计方法

Cascio & Boudreau 系统介绍了五种方法，按精度递增：

| 方法 | 描述 | 精度 | 适用性 |
|:----|:------|:----:|:------|
| **40%/60% 法则** (Hunter & Schmidt) | SDy ≈ 年薪的 40%（简单工作）至 60%（复杂工作） | 低 | 快速估计，需要保守假设 |
| **全局估计法** | 请主管估计第 85、50、15 百分位绩效者的美元价值 | 中 | 适合大多数岗位 |
| **CREPID 法** (Cascio-Ramos) | 将工资按关键绩效维度权重分解，再评估每个维度上的绩效变异 | 高 | 最通用，操作最复杂 |
| **成本会计法** | 直接计算每个员工产出的货币价值减去成本 | 高 | 仅适合产出可独立量化的岗位（如销售） |
| **系统效能法** | 用产出单位的 SD × 每个单位的系统成本 | 高 | 适合薪资相对系统成本较小的岗位 |

### 40%/60% 法则的实证修正

> "SDp varies by job complexity: 15% for low complexity, 25% for medium, 46% for high, 39% for sales."

(Cascio & Boudreau, Investing in People 2e, Chapter 9)

Cascio & Boudreau 后续的实证研究修正了原始的 40% 规则：低复杂度工作 SDp 可能仅为年薪的 15%，高复杂度工作可达 46%，销售岗位约 39%。

### 绩效-收益曲线

书中提出了"绩效-收益曲线"（Performance-Yield Curve）概念来说明 SDy 的岗位特异性。以迪士尼为例：清洁工与游客有大量互动，其绩效 variability 产生的战略性价值变化远大于按脚本表演的米老鼠扮演者。这说明 SDy 的大小由两个因素决定：工作复杂性和自主性，以及岗位的战略支点性。

## 关键引用

> "In a job that is purely sales, it may be reasonable to say that each person's sales level, minus the cost of the infrastructure and remuneration, would be a reasonable estimate of the economic value of his or her performance."
> (Cascio & Boudreau, Investing in People 2e, Chapter 9)

> "SDp varies by job complexity: 15% for low complexity, 25% for medium, 46% for high, 39% for sales."
> (Cascio & Boudreau, Investing in People 2e, Chapter 9, citing Hunter, Schmidt & Judiesch 1990)

## 关联案例

### 路线销售员成本会计法示例 (Ch9)

使用成本会计法（贡献毛利法），某路线销售员的平均年价值为 $93,522（2010 美元），SDy 约为 $32,982。这意味着：该岗位上比平均水平高一个标准差的员工，每年多创造约 $33,000 的价值。详见 [[wiki/frameworks/utility-analysis.md]]。

### 计算机程序员全局估计法示例 (Ch9)

使用全局估计法（主管估计第 85、50、15 百分位），计算机程序员的 SDy 估计为 $38,583（2010 美元）。

## 实践含义

1. **不要对全部岗位使用统一的 SDy 百分比**：用 40% 年薪一刀切会严重低估或高估不同岗位的绩效价值差异。应根据工作复杂性和战略支点性选择估计方法。

2. **保守估计 SDy 比激进估计更明智**：SDy 是效用分析中最容易被挑战的参数。使用保守的 SDy 估计（如 40%/60% 法）配合敏感性分析，比使用一个看似精确但可能被推翻的点估计更有说服力。

3. **SDy 是选拔和培训 ROI 分析的关键输入**：在 BCG 模型中，SDy 对最终效用的影响是线性的。理解 SDy 的大小和不确定性，是判断"改进选拔/培训是否值得"的前提。

## 常见误区

1. **误区：SDy 就是工资**。澄清：工资是劳动力的成本，而 SDy 是绩效产生的经济价值。二者不相。CREPID 法假设平均绩效者的经济价值等于其工资加福利，这本身是一个保守假设。

2. **误区：SDy 越大越好**。澄清：SDy 本身不表明好坏，仅描述绩效差异的幅度。一个高 SDy 的岗位意味着选拔质量极为重要（因为选错人的代价很大），但也意味着更好的选拔系统可以产生更大的投资回报。

## 关联概念

- [[wiki/concepts/hrm-and-performance.md]] — SDy 是将"HRM 如何影响绩效"这个定性问题转化为定量分析的关键工具
- [[wiki/concepts/selection.md]] — 选拔的质量直接取决于选拔工具能否有效预测 SDy 衡量的绩效差异
- [[wiki/concepts/training-and-development.md]] — 培训的效用分析同样依赖 SDy 作为绩效改进的货币转化因子

## 关联框架

- [[wiki/frameworks/utility-analysis.md]] — SDy 是 BCG 效用模型的核心参数
- [[wiki/frameworks/lamp-framework.md]] — SDy 估计体现了 Measures（精确的数字）和 Logic（绩效如何创造经济价值）的结合

## 参考文献
- Cascio & Boudreau (2011): Chapter 9
