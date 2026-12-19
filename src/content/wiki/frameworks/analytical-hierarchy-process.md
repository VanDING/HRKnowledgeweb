---
type: framework
title: 层次分析法 (Analytical Hierarchy Process, AHP)
description: 通过层级结构和成对比较辅助复杂决策的多准则决策方法
domains:
  - strategic-hrm
  - decision-making
sources:
  - "Cambridge IfM, Analytical Hierarchy Process (AHP)"
status: stable
created: 2026-07-07
updated: 2026-07-07
related_concepts:
  - "[[wiki/concepts/decision-making.md]]"
---

# 层次分析法 (Analytical Hierarchy Process, AHP)

## 来源原文

> AHP is especially suitable for complex decisions which involve the comparison of decision elements which are difficult to quantify. It is based on the assumption that when faced with a complex decision the natural human reaction is to cluster the decision elements according to their common characteristics.
>
> It involves building a hierarchy (ranking) of decision elements and then making comparisons between each possible pair in each cluster (as a matrix). This gives a weighting for each element within a cluster (or level of the hierarchy) and also a consistency ratio (useful for checking the consistency of the data).
>
> AHP was designed by TL Saaty as a decision making aid.

AHP 特别适用于涉及难以量化的决策要素比较的复杂决策。它基于一个假设：面对复杂决策时，人的自然反应是按共同特征对决策要素进行聚类。

该方法包括构建决策要素的层级结构（排序），然后在每个集群中对每一对要素进行成对比较（如矩阵）。这给出了每个集群（或层级）内每个要素的权重，以及一致性比率（用于检查数据的一致性）。

AHP 由 TL Saaty 设计作为决策辅助工具。

## 核心组件

### 层级结构构建
将复杂决策分解为目标、准则、子准则和方案等层次。

### 成对比较矩阵
在同一层级中，对所有要素两两比较其相对重要性，使用 1-9 标度。

### 权重计算
从比较矩阵计算各要素的相对权重。

### 一致性检验
计算一致性比率（CR），验证判断的合理性（CR < 0.1 视为可接受）。

## 运作机制

自上而下：从决策目标出发，逐层分解判断，最终得到各选方案的权重排序，为决策者提供量化依据。

## 优缺点

### 优势
- 量化处理难以量化的决策要素
- 提供一致性检查机制
- 系统化地整合主观判断

### 局限
- 当方案或准则过多时，成对比较数量庞大
- 可能受主观判断偏差影响

## 适用条件

- 多准则、多方案的复杂决策
- 需要量化主观判断的决策场景

## 相关概念

- [[wiki/concepts/decision-making.md|Decision Making]] — AHP 是结构化决策方法之一

## 实践含义

层次分析法（AHP）可用于HR复杂决策，如高级人才招聘、培训方案选择或供应商评估。使用时构建决策层级（目标、准则、方案），通过成对比较确定权重并验证一致性。常见误区是准则层次过多或比较判断缺乏客观依据，导致一致性比率不合格。可操作的行动指南：邀请3-5位专家独立打分，取几何均值构造判断矩阵；使用在线AHP工具快速计算权重和一致性；若CR>0.1则重新审视判断；最终将权重与方案评分结合做出排序决策。

## 参考文献

- Cambridge IfM Decision Support Tools: [Analytical Hierarchy Process](https://www.ifm.eng.cam.ac.uk/research/dstools/analytical-hierarchy-process/)
- Saaty TL, 1980, The Analytic Hierarchy Process, NY, McGraw Hill.
