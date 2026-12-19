---
type: framework
title: 决策树 (Decision Trees)
description: 以树状分支结构建模规划、预测和战略思考中的复杂性的决策工具
domains:
  - strategic-hrm
  - decision-making
  - hrm-foundation
sources:
  - "Cambridge IfM, Decision Trees"
status: stable
created: 2026-07-07
updated: 2026-07-07
related_concepts:
  - "[[wiki/concepts/decision-making.md]]"
---

# 决策树 (Decision Trees)

## 来源原文

> A generic decision tree is rooted in the past, with events and data coming to a node at the present and then branching into multiple possibilities in the future. The decision tree can be used as a model to explain the complexity inherent in planning, prediction and strategic thought.

一个通用决策树扎根于过去，事件和数据汇集到当前节点，然后分支到未来的多种可能性。决策树可用于解释规划、预测和战略思维中固有的复杂性。

## 核心组件

### 节点
代表决策点或机会点，是分支的交汇处。

### 分支
从节点延伸出的路径，代表不同的选择或结果。

### 概率和收益
每个分支可附上发生概率和对应的收益/损失值。

## 运作机制

从根节点（当前决策点）开始，向前推演各种可能的选择路径及其结果。通过后向归纳（backward induction）计算每个决策的预期值，选择最优路径。

## 优缺点

### 优势
- 可视化展示决策路径和可能结果
- 定量化处理不确定性和风险
- 支持战略思考的前瞻性推演

### 局限
- 大型决策树可能变得复杂
- 概率和收益的估算依赖主观判断

## 适用条件

- 包含不确定性的序列决策
- 投资决策和战略选择

## 相关概念

- [[wiki/concepts/decision-making.md|决策制定]]

## 实践含义

决策树通过树状分支将复杂决策拆解为多个选择节点与可能结果，帮助量化不同路径的风险与收益。使用时需明确决策目标、列出所有备选方案、评估概率与损益，并通过剪枝避免过拟合。常见误区是忽略概率的客观性、仅依赖直觉赋值、或树形过于简化。行动要点包括基于数据调整概率、进行敏感性分析、并持续迭代模型。

## 参考文献

- Cambridge IfM Decision Support Tools: [Decision Trees](https://www.ifm.eng.cam.ac.uk/research/dstools/decision-trees/)
- JL Riggs, Production Systems, Wiley, 1987. p208.
