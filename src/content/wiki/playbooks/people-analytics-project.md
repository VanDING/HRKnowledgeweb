---
type: playbook
title: 数据分析项目流程 SOP
description: 从业务问题定义到结果落地的 HR 数据分析项目标准操作流程
domains:
  - hr-analytics
  - strategic-hr
tags:
  - data-analysis
  - process-management
sources:
  - Edwards, Predictive HR Analytics 3e, Ch1-3
  - Cascio & Boudreau, Investing in People 2e, Ch1-2
  - Dessler, HRM 16e, Ch3
status: stable
created: 2026-07-03
updated: 2026-07-08
has_pitfalls: true
related_concepts:
  - "[[wiki/concepts/hr-analytics-ethics.md]]"
  - "[[wiki/concepts/people-analytics.md]]"
  - "[[wiki/concepts/statistical-methods-for-hr.md]]"
  - "[[wiki/concepts/evidence-based-hr.md]]"
related_frameworks:
- "[[wiki/frameworks/acai-model.md]]"
related_playbooks:
  - "[[wiki/playbooks/hr-audit-process.md]]"
  - "[[wiki/playbooks/pay-equity-analysis-process.md]]"
related_metrics:
- "[[wiki/metrics/hr-metrics-overview.md]]"
---
# 数据分析项目流程 SOP

## 共识定义
适用于 HR 团队开展数据分析项目，涵盖从业务问题定义到结果实施的完整周期。

## 前置条件
- 已有明确的业务问题或决策需求
- 数据基础设施可行
- 分析人员具备必要的统计工具能力

## 操作步骤

### Step 1: 定义业务问题
- 与业务方沟通，理解其核心关注点
- 将业务问题转化为可分析的问题
- 确定分析目标：描述性（what happened）/ 诊断性（why）/ 预测性（what will happen）/ 处方性（what should do）
- 确定项目范围和交付物
- **输入**：业务需求
- **输出**：分析项目章程

### Step 2: 建立分析框架
- 使用逻辑模型或概念框架（如 LAMP 模型、ACAI 模型）
- 识别关键变量和假设
- 确定衡量指标和成功标准
- **输入**：分析项目章程
- **输出**：分析框架

### Step 3: 数据收集与准备
- 确定数据来源（HRIS、考勤、绩效、薪酬、招聘系统等）
- 提取数据并检查数据质量（缺失值、异常值、一致性）
- 数据清洗和变换
- 合并不同来源的数据集
- 确保数据隐私合规（匿名化或聚合处理）
- **输入**：分析框架
- **输出**：清洗后的数据集

### Step 4: 数据分析
- 描述性分析：人口统计分布、关键指标趋势、群体差异
- 推断性分析：相关性、回归分析、假设检验
- 如适用：预测建模（回归、分类、生存分析等）
- 记录分析过程和假设条件
- **输入**：清洗后的数据集
- **输出**：分析结果

### Step 5: 结果解读与洞察
- 将统计分析结果翻译为业务语言
- 区分统计显著性和实际显著性
- 给出可操作的洞察和建议
- 评估建议的预期影响和可行性
- **输入**：分析结果
- **输出**：洞察报告

### Step 6: 沟通与落地
- 为不同受众定制沟通方式（高管看故事和影响，HR 看方法，IT 看数据）
- 使用数据可视化展示关键发现
- 与业务方共同制定实施计划
- 设置跟踪指标评估落地效果
- **输入**：洞察报告
- **输出**：实施计划 + 跟踪指标

## 执行陷阱

### 陷阱一：问题定义不清晰，分析偏离业务需求

- **问题**：分析团队在未充分理解业务问题的情况下直接开始数据收集和分析，用"数据探索"代替"问题定义"
- **后果**：分析产出无法回答业务方的真实问题，报告被搁置，分析团队被视为与业务脱节
- **红线**：⚠️ 禁止在未与业务方达成"问题共识"之前开始数据提取和建模——ACAI 模型强调 ASK 步骤必须在 COLLECT 之前
- **避免方法**：建立问题定义模板，要求业务方填写"这个问题解决了什么决策？不解决会怎样？"后方可立项
- **来源**：Nyberg & Ulrich, The Age of HR, Ch22（ACAI 模型 Step 1: Ask）

### 陷阱二：利益相关者脱离——分析成为 HR 部门的独角戏

- **问题**：分析项目完全由 HR 分析团队主导，业务方和 IT 部门仅在数据提供环节被动参与
- **后果**：分析结果不被业务方采纳，IT 部门的数据治理要求被忽视，项目在落地阶段受阻
- **红线**：⚠️ 不能让分析项目变成 HR 部门内部项目——必须在立项阶段就让业务方和 IT 成为共同发起人
- **避免方法**：建立跨职能分析项目委员会，每个分析项目必须有业务方 sponsor
- **来源**：Becker, Huselid & Ulrich, The HR Scorecard, Ch2, p.50-55

### 陷阱三：过度承诺——分析结果被包装成"水晶球"

- **问题**：分析团队为了获得项目支持，过度承诺预测模型的准确性和分析结论的确定性
- **后果**：当预测不准确或分析建议无法达到预期效果时，信任关系被严重破坏，"狼来了"效应导致后续分析项目无人支持
- **红线**：⚠️ 禁止向业务方承诺"精确预测结果"——必须在项目启动时明确不确定性边界和置信区间
- **避免方法**：在分析报告中明确标注统计显著性、置信区间、模型局限性；将分析定位为"决策支持"而非"决策替代"
- **来源**：Cascio & Boudreau, Investing in People 2e, Ch2（LAMP 框架）; Becker et al., The HR Scorecard, Ch1


## 结束条件
- 分析结果已交付给决策者
- 实施计划已启动或已被批准

## 参考文献
- Edwards, M. R. & Edwards, K. (2019). Predictive HR Analytics (3e). Kogan Page, Ch1-3.
- Cascio, W. & Boudreau, J. (2016). Investing in People (2e). Pearson, Ch1-2.

## 连接
- [[wiki/concepts/people-analytics.md|People Analytics]]
- [[wiki/concepts/statistical-methods-for-hr.md|Statistical Methods For Hr]]
