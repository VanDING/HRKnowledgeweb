---
type: metric
title: 绩效评级分布
aliases:
  - Performance Rating Distribution
  - 评级分布
  - Forced Distribution
  - 强制分布
  - Rating Curve
  - 绩效曲线
description: 组织中绩效评级的统计分布(通常呈钟形曲线)——用于评估评级校准质量和识别评级偏差
domains:
  - performance
  - hranalytics
tags:
  - 绩效
  - 评级
  - 分布
  - 校准
sources:
  - "Edwards, Predictive HR Analytics 3e, Ch7"
  - "Dessler, HRM 16e, Ch10"
status: draft
created: 2026-07-03
updated: 2026-07-08
related_concepts:
  - "[[wiki/concepts/performance-management.md]]"
  - "[[wiki/concepts/continuous-performance-management.md]]"
related_metrics:
  - "[[wiki/metrics/engagement-score.md]]"
  - "[[wiki/metrics/goal-completion-rate.md]]"
has_misinterpretations: true
related_templates:
  - "[[wiki/templates/performance-appraisal-form.md]]"
---

# 绩效评级分布 (Performance Rating Distribution)

## 指标定义

员工绩效评级的统计分布形态。健康的分布通常呈现近似正态曲线（钟形），但受强制分布政策、管理者严苛度等因素影响。

## 计算公式

```
每个评级的占比 = 获得该评级的员工数 ÷ 总被评估员工数 × 100%
```

## 典型分布模式

| 分布类型 | 特征 | 含义 |
|:---------|:-----|:-----|
| **正态分布** | 中间多、两端少 | 评级校准有效的标志 |
| **偏左分布** | 多数评级偏左/低分 | 可能管理者评分过严 |
| **偏右分布** | 多数评级偏右/高分 | "好人效应"或宽松评分 |
| **双峰分布** | 两端高、中间低 | 可能缺乏校准或政治性评分 |

## 常见强制分布示例

| 评级 | 推荐占比 | 含义 |
|:----|:--------:|:-----|
| A（卓越） | 10-15% | 持续超出期望 |
| B（达标） | 60-70% | 满足期望 |
| C（待改进） | 10-20% | 部分未达期望 |
| D（不合格） | 3-5% | 严重不达标 |

## 数据来源
- 绩效管理系统
- 年度/季度绩效评分数据

## 解读指南
- **> 70% 的评级为"超出期望"**：可能是评级通胀或管理者严苛度差异
- **部门间分布差异**：可能反映真实绩效差异，也可能反映管理者校准缺失
- **连年趋势**：向高分漂移表明需要重新校准

## 常见误读

### 误读一：评级分布接近正态分布即代表评估有效

- **问题**：认为只要评级分布呈现漂亮的钟形曲线，就说明评分校准工作到位、评估体系健康
- **后果**：忽略了评级的**内容有效性**——分布再正态，如果评分标准本身主观、定义模糊，评估结果仍然不可靠。Armstrong强调，评分依赖判断，而判断本质上是主观的，将主观判断转化为数字并不能使其更客观
- **正确解读**：评级分布仅为表面指标，必须结合评分标准的信度和效度分析。先确认标准是否明确、行为锚定是否到位，再谈分布形态
- **关联概念**：[[wiki/concepts/performance-rating.md\|绩效评级]]

### 误读二：强制分布能确保评估的公平性

- **问题**：强制要求管理者按固定比例分布评级（如10%卓越、70%达标、20%待改进），认为这能消除评分宽松/严格倾向
- **后果**：Noe指出，强制分布可能鼓励过于个人主义和竞争性的行为，损害团队协作和知识分享。在团队规模小的部门，强制分布更是毫无统计意义。此外，Dessler指出强制分布可能有法律风险（如不利影响）
- **正确解读**：强制分布应仅作为校准辅助工具，而非硬性规定。优先通过校准会议统一评分标准，而非靠比例分配解决差异。对小于5人的团队，不应强制应用分布比例
- **关联概念**：[[wiki/concepts/performance-management.md\|绩效管理]]

### 误读三：管理者严苛度差异可以通过评分校准自动消除

- **问题**：认为只要有校准会议，管理者的评分习惯差异（宽松vs严格）就会自然抹平
- **后果**：Dessler的研究表明，管理者的个性特征（尽责性高的更严格、亲和性高的更宽松）会系统性地影响评分，校准会议不足以完全消除这种偏差
- **正确解读**：除校准会议外，还需要使用统计标准化方法（如z-score转换）对不同管理者的评分分布进行归一化处理；同时在评估系统中嵌入多源反馈机制（如360°反馈）作为交叉验证
- **关联概念**：[[wiki/concepts/performance-rating.md\|绩效评级]]

## 参考文献
- Edwards, K. & Edwards, M. (2022). *Predictive HR Analytics* (3e). Kogan Page, Ch7.
- Dessler, G. (2020). *Human Resource Management* (16e). Pearson, Ch10.
