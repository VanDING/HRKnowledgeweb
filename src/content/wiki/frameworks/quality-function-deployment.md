---
type: framework
title: 质量功能展开 (Quality Function Deployment, QFD)
description: 将客户需求系统转化为产品开发和生产各阶段技术规格的结构化方法
domains:
  - hrm-foundation
sources:
  - "Cambridge IfM, Quality Function Deployment (QFD)"
status: stable
created: 2026-07-07
updated: 2026-07-07
related_concepts:
  - "[[wiki/concepts/quality-awards-and-organisations.md]]"
related_frameworks:
  - "[[wiki/frameworks/quality-framework.md]]"
  - "[[wiki/frameworks/tqm-tools.md]]"
---

# 质量功能展开 (Quality Function Deployment, QFD)

## 来源原文

> QFD is a structured method for translating customer requirements into appropriate technical specifications at each stage of product development and production. Often represented as a "House of Quality" matrix.
>
> - Cambridge IfM, Quality Function Deployment (QFD)

QFD 是一种将客户需求在产品开发和生产的每个阶段转化为适当技术规格的结构化方法，通常以"质量屋"矩阵的形式呈现。

## 核心组件

### 客户需求 (Customer Requirements, "WHATs")
收集和整理客户对产品或服务的具体需求和期望，通常通过市场调研、客户访谈、焦点小组等方式获取。

### 技术特性 (Technical Specifications, "HOWs")
将客户需求转化为可测量的工程或技术指标，确定满足客户需求所需的产品或过程参数。

### 关系矩阵 (Relationship Matrix)
质量屋的核心部分，展示客户需求（WHATs）与技术特性（HOWs）之间的关联强度和方向。

### 相关关系矩阵 (Correlation Matrix)
质量屋的"屋顶"，展示各技术特性之间的相互关系（正相关、负相关或无关），帮助识别设计中的权衡。

### 竞争性评估 (Competitive Assessment)
将本企业与竞争对手在满足客户需求方面的表现进行对比，确定改进优先级。

## 运作机制

QFD 的四个阶段依次展开：
1. **产品规划**（质量屋）：客户需求→产品特性
2. **零件展开**：产品特性→关键零件特性
3. **工艺规划**：关键零件特性→工艺参数
4. **生产规划**：工艺参数→生产控制方法

每个阶段的输出成为下一阶段的输入，确保客户需求从概念到生产的完整传递。

## 优缺点

### 优势
- 确保客户需求贯穿产品开发全流程
- 减少设计变更和返工
- 促进跨部门协作
- 系统化记录设计决策的因果逻辑

### 局限
- 矩阵构建耗时长，尤其对复杂产品
- 需要大量客户和市场数据输入
- 过度依赖矩阵可能抑制创意

## 适用条件

- 新产品开发或现有产品重大改进
- 需要将模糊的客户需求转化为具体技术规格
- 跨职能团队协作开发场景

## 相关框架

- [[wiki/frameworks/quality-framework.md]] — 质量框架（QFD 是其"质量定义"组件的深化工具）
- [[wiki/frameworks/tqm-tools.md]] — TQM 七大基本工具

## 实践含义

组建跨职能团队，通过质量屋将客户声音转化为工程特性。常见误区是将其当作一次性文档缺乏动态更新，或过度复杂化导致停滞。行动要点：优先转化关键需求，量化技术目标，闭环验证产品设计满足客户需求。

## 参考文献

- Cambridge IfM. Quality Function Deployment (QFD). [Decision Support Tools](https://www.ifm.eng.cam.ac.uk/research/dstools/quality-function-deployment/).
