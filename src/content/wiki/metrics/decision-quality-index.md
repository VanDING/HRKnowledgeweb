---
type: metric
title: 决策质量指数
aliases:
  - Decision Quality Index
  - 决策质量评分
  - 决策效能指数
description: 综合评估决策结果有效性的多维度指数——衡量决策在准确性、及时性、一致性和利益相关者满意度方面的整体表现
domains:
  - decision-making
  - hr-analytics
  - leadership
tags:
  - decision-making
  - assessment
sources:
  - "Edwards & Edwards, Predictive HR Analytics 3e, Ch7"
  - "Robbins & Judge, OB 18e, Ch5"
  - "Fischhoff, Judgment and Decision Making, 2012"
  - "Simon, Administrative Behavior, 1947"
status: stable
created: 2026-07-09
updated: 2026-07-09
related_concepts:
  - "[[wiki/concepts/decision-making.md]]"
  - "[[wiki/frameworks/bounded-rationality.md]]"
  - "[[wiki/concepts/decision-making-competence.md]]"
  - "[[wiki/concepts/decision-making-biases.md]]"
related_frameworks:
  - "[[wiki/frameworks/analytical-hierarchy-process.md]]"
  - "[[wiki/frameworks/decision-trees.md]]"
  - "[[wiki/frameworks/evidence-based-management.md]]"
related_metrics:
  - "[[wiki/metrics/decision-speed.md]]"
has_misinterpretations: true
---

# 决策质量指数

## 指标定义

决策质量指数是一个多维度的复合指标，用于评估组织决策的整体有效性。它超越单一结果层面的"成功/失败"二元判断，从过程的合理性、结果的准确性、决策的速度和利益相关者的满意度四个维度综合衡量。这一概念根植于 Simon（1947）的有限理性理论——在认知限制下，决策的"好"不仅取决于结果，还取决于决策过程的合理性。

## 计算公式

```
DQI = w₁ × 结果准确性 + w₂ × 过程合理性 + w₃ × 决策速度 + w₄ × 利益相关者满意度

各维度标准化为 0-100 分：
- 结果准确性：决策目标的达成程度（后验评估）
- 过程合理性：决策是否遵循结构化方法（如 AHP、决策树等）
- 决策速度：从问题识别到决策确定的时间效率
- 利益相关者满意度：受影响方对决策过程和结果的认可程度

默认权重：w₁=0.4, w₂=0.3, w₃=0.15, w₄=0.15
```

## 数据来源

- 决策后评估（Post-Decision Review）记录
- 利益相关者调查问卷
- 决策过程文档（会议记录、分析报告、备选方案清单）
- 结果追踪数据（KPI 达成情况、项目成功率）

## 基准参考

- DQI ≥ 80：决策质量优秀，可作为组织决策标杆
- DQI 60-79：决策质量良好，部分维度存在改善空间
- DQI 40-59：决策质量中等，需对薄弱维度进行干预
- DQI < 40：决策质量亟待改进，建议系统审查决策流程

## 解读指南

- **高值（DQI ≥ 80）**：决策在各维度均表现良好。建议分析"过程合理性"与"结果准确性"的相关性——高相关性意味着结构化决策流程确实有效，可作为最佳实践推广。
- **中值（DQI 40-79）**：识别"短板维度"是改进的关键方向。若过程合理性得分低但结果准确，可能是"运气好"而非决策能力强；若过程得分高但结果不佳，可能是分析方法有误或执行偏差。
- **低值（DQI < 40）**：建议先诊断流程问题而非结果问题。过程合理性得分低通常意味着缺乏结构化方法，改善后将系统性提升其他维度得分。
- **趋势分析**：单次 DQI 的意义有限，持续追踪同一决策类型/团队的 DQI 趋势才具备管理价值。上升趋势说明学习效果在累积。

## 常见误读

### 误读一：好结果 = 好决策（结果导向偏差）

- **问题**：仅根据决策结果的好坏判断决策质量，忽视决策过程。
- **后果**：鼓励"运气依赖"而非"方法论依赖"——低质量过程碰巧成功的决策被当作最佳实践，高质量过程却失败的决策被惩罚。
- **正确解读**：在不确定环境中，好决策可能产生坏结果（坏运气），坏决策也可能产生好结果（好运气）。决策质量评估应分离"过程质量"和"结果质量"两个维度。
- **关联概念**：[[wiki/concepts/decision-making-biases.md]]

### 误读二：DQI 越低越说明决策者能力差

- **问题**：将 DQI 直接等同于决策者个人能力评价。
- **后果**：导致决策者回避复杂决策（选择"安全但低价值"的问题）、篡改评估数据或拒绝参与评价。
- **正确解读**：DQI 反映的是"决策系统"（流程、信息、时间、资源、文化）的有效性，而非个体能力。将 DQI 用于系统改进而非个人考核，才能产生正向行为。
- **关联概念**：[[wiki/frameworks/bounded-rationality.md]]

### 误读三：所有决策应采用相同权重

- **问题**：对所有类型的决策使用统一的 DQI 权重。
- **后果**：战略性决策中"速度"权重过高会导致决策仓促；日常决策中"过程合理性"权重过高又会过度消耗资源。
- **正确解读**：权重应根据决策类型调整：战略决策（结果=0.5，过程=0.3，速度=0.1），运营决策（速度=0.3，结果=0.3，过程=0.2），危机决策（速度=0.5，结果=0.3，过程=0.1）。

## 参考文献

- Simon, H. A. (1947). *Administrative Behavior*. Free Press.
- Edwards, M. R. & Edwards, K. (2019). *Predictive HR Analytics* 3e, Ch7. Kogan Page.
- Robbins, S. P. & Judge, T. A. (2019). *Organizational Behavior* 18e, Ch5. Pearson.
- Fischhoff, B. (2012). *Judgment and Decision Making*. Routledge.
