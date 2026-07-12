---
type: metric
title: 问题解决有效性
aliases:
  - Problem-Solving Effectiveness
  - 问题解决效率
  - 方案实施成功率
  - Solution Implementation Success Rate
description: 评估问题解决方案从制定到实施全过程的综合有效性——衡量解决方案是否成功解决问题且未产生不可接受的副作用
domains:
  - decision-making
  - hr-analytics
  - organization-development
tags:
  - 问题解决
  - 有效性
  - 方案评估
  - 实施
sources:
  - "Robbins & Judge, OB 18e, Ch5"
  - "Edwards & Edwards, Predictive HR Analytics 3e, Ch7"
  - "Fischhoff, Judgment and Decision Making, 2012"
  - "Simon, Administrative Behavior, 1947"
status: draft
created: 2026-07-09
updated: 2026-07-09
related_concepts:
  - "[[wiki/concepts/problem-solving.md]]"
  - "[[wiki/concepts/creative-problem-solving.md]]"
  - "[[wiki/concepts/decision-making.md]]"
  - "[[wiki/concepts/reflective-thinking.md]]"
related_frameworks:
  - "[[wiki/frameworks/design-thinking.md]]"
  - "[[wiki/frameworks/evidence-based-management.md]]"
related_metrics:
  - "[[wiki/metrics/decision-quality-index.md]]"
  - "[[wiki/metrics/decision-speed.md]]"
has_misinterpretations: true
---

# 问题解决有效性

## 指标定义

问题解决有效性衡量从问题诊断到方案实施全链条的综合效果——不仅评估解决方案是否"解决了原问题"，还评估方案实施过程中是否产生了不可接受的副作用、成本超支或利益相关者冲突。它区别于决策质量指数的核心在于：决策质量关注"选择路径"的正确性，问题解决有效性关注"从诊断到执行"的完整性。

## 计算公式

```
PSE = (问题解决程度 × w₁) + (方案可持续性 × w₂) - (副作用成本 × w₃) + (利益相关者接受度 × w₄)

各要素说明：
- 问题解决程度（0-100）：原问题被解决的程度（后验评估）
- 方案可持续性（0-100）：解决方案的长期稳定性和可维护性
- 副作用成本（0-100）：方案引入的新问题的严重程度（扣分项）
- 利益相关者接受度（0-100）：受影响方对方案的支持程度

默认权重：w₁=0.4, w₂=0.25, w₃=0.15, w₄=0.2
```

## 数据来源

- 问题解决前后对比数据（KPI 变化、偏差消除率）
- 利益相关者反馈调查
- 实施后审计报告
- 方案维护成本跟踪
- 副作用事件记录

## 基准参考

- PSE ≥ 80：问题被有效解决，方案可持续且副作用可控
- PSE 60-79：问题基本解决，存在可接受的折中
- PSE 40-59：问题部分解决，但存在显著副作用或可持续性担忧
- PSE < 40：解决方案未能有效解决问题，或产生了不可接受的副作用

## 解读指南

- **高值（PSE ≥ 80）**：问题解决流程健康。建议将解决方案的方法论记录为最佳实践。检查是否因为问题本身简单而非流程有效。
- **中值（PSE 40-79）**：识别失分维度是关键。常见模式：方案解决了表层问题但未触及根因（问题解决程度高但可持续性低），或者方案有效但利益相关者抵制（接受度低）。
- **低值（PSE < 40）**：通常源于问题诊断不充分——"解决错误的问题"是最常见且成本最高的失败模式。建议回到问题定义阶段重新诊断。
- **对比分析**：同一类型问题的多次 PSE 比较可以揭示组织的问题解决能力是否在提升。若重复出现同类问题，说明解决方案是"治标"而非"治本"。

## 常见误读

### 误读一：问题解决了 = 方案有效

- **问题**：仅关注原问题是否消失，忽视方案的成本和副作用。
- **后果**："解决了问题但制造了更大问题"的典型案例——如裁员解决短期成本问题但导致长期人才断层。
- **正确解读**：真正有效的问题解决需要满足三个条件：问题消除或显著缓解、未产生不可接受的副作用、方案在合理资源约束内可持续。
- **关联概念**：[[wiki/concepts/creative-problem-solving.md]]

### 误读二：问题解决越快越有效

- **问题**：用解决速度代替效果评估。
- **后果**：鼓励"快速修补"而非"根因分析"，短期好转但问题反复出现。
- **正确解读**：速度与有效性的关系是非线性的。应区分"第一时间响应速度"和"根本解决速度"。优秀的组织两者兼备：快速遏制损害（止损），系统分析根因（治本）。
- **关联概念**：[[wiki/concepts/problem-solving.md]]

## 参考文献

- Robbins, S. P. & Judge, T. A. (2019). *Organizational Behavior* 18e, Ch5. Pearson.
- Edwards, M. R. & Edwards, K. (2019). *Predictive HR Analytics* 3e, Ch7. Kogan Page.
- Simon, H. A. (1947). *Administrative Behavior*. Free Press.
- Fischhoff, B. (2012). *Judgment and Decision Making*. Routledge.
