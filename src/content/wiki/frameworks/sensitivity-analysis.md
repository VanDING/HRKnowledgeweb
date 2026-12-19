---
type: framework
title: 敏感性分析 (Sensitivity Analysis)
description: 研究模型或决策的输出如何随输入变量变化而变化，识别对结果影响最大的变量
domains:
  - hr-analytics
  - strategic-hrm
  - decision-making
sources:
  - "Cambridge IfM, Sensitivity Analysis"
status: stable
created: 2026-07-07
updated: 2026-07-07
related_concepts: []
related_frameworks:
  - "[[wiki/frameworks/robustness-analysis.md]]"
  - "[[wiki/frameworks/quantitative-decision-making.md]]"
  - "[[wiki/frameworks/cost-benefit-risk-analysis.md]]"
---

# 敏感性分析 (Sensitivity Analysis)

## 来源原文

> Sensitivity analysis examines how the output of a model or decision changes as input variables are varied. It helps identify which variables have the most influence on outcomes, supporting risk assessment and robust decision-making.
>
> - Cambridge IfM, Sensitivity Analysis

敏感性分析研究模型或决策的输出如何随输入变量的变化而变化，帮助识别哪些变量对结果影响最大，为风险评估和稳健决策提供支撑。

## 核心组件

### 变量识别 (Variable Identification)
确定模型中的所有输入变量及其可能的取值范围。

### 单因素分析 (One-at-a-time Analysis)
每次只改变一个输入变量，观察输出结果的变化程度，评估单个变量的影响权重。

### 多因素分析 (Multi-factor Analysis)
同时改变多个变量，分析变量间的交互效应对输出结果的影响。

### 临界点识别 (Threshold Identification)
确定各变量在多大量级的变化下会导致决策结果逆转的临界点。

## 运作机制

敏感性分析的核心是回答"如果某个因素变化了 X%，结果会变化多少？"。通过系统地变化输入参数并观测输出变化，可以绘制出"龙卷风图"（tornado chart）或"蛛网图"（spider chart）来直观展示各变量的敏感度排序。

## 优缺点

### 优势
- 识别对决策结果最关键的风险变量
- 帮助决策者集中注意力于高影响力因素
- 增强决策模型的透明度和可信度

### 局限
- 假设变量独立变化，未完全考虑变量间的相关关系
- 无法预测变量变化发生的概率
- 对复杂模型的计算量较大

## 适用条件

- 财务投资评估和项目经济分析
- 战略决策前的风险评估
- 模型验证和稳健性检查
- HR 中的人员分析模型（如离职成本模型、ROI 估算）

## 相关框架

- [[wiki/frameworks/robustness-analysis.md]] — 稳健性分析（关注不确定性下的选项开放）
- [[wiki/frameworks/quantitative-decision-making.md]] — 定量决策方法
- [[wiki/frameworks/cost-benefit-risk-analysis.md]] — 成本效益风险分析

## 实践含义

定义合理变量范围，逐一改变输入观察输出变化，识别最关键影响因素。常见误区是忽视变量交互作用。行动要点：结合情景分析考虑联动，优先管理高敏感性因素，用图表直观展示。

## 参考文献

- Cambridge IfM. Sensitivity Analysis. [Decision Support Tools](https://www.ifm.eng.cam.ac.uk/research/dstools/sensitivity-analysis/).
