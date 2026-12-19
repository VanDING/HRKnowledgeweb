---
type: playbook
title: 结构化决策流程
aliases:
  - Structured Decision-Making Procedure
  - 系统化决策流程
  - 理性决策流程
description: 基于理性决策模型的系统化决策流程——从问题界定到方案选择的 6 步标准化方法
domains:
  - decision-making
  - hr-analytics
  - management
tags:
  - decision-making
  - process-management
  - methodology
sources:
  - "Robbins & Judge, OB 18e, Ch5"
  - "Simon, Administrative Behavior, 1947"
  - "Dessler, HRM 16e, Ch3"
  - "Kahneman, Thinking Fast and Slow, 2011"
status: stable
created: 2026-07-09
updated: 2026-07-09
related_concepts:
  - "[[wiki/concepts/decision-making.md]]"
  - "[[wiki/frameworks/bounded-rationality.md]]"
  - "[[wiki/concepts/decision-making-biases.md]]"
  - "[[wiki/concepts/rational-choice-theory.md]]"
related_frameworks:
  - "[[wiki/frameworks/analytical-hierarchy-process.md]]"
  - "[[wiki/frameworks/decision-trees.md]]"
  - "[[wiki/frameworks/cost-benefit-risk-analysis.md]]"
  - "[[wiki/frameworks/evidence-based-management.md]]"
related_playbooks:
  - "[[wiki/playbooks/strategic-planning-process.md]]"
related_metrics:
  - "[[wiki/metrics/decision-quality-index.md]]"
  - "[[wiki/metrics/decision-speed.md]]"
  - "[[wiki/metrics/problem-solving-effectiveness.md]]"
has_pitfalls: true
---

# 结构化决策流程

> 结构化决策是降低决策偏差、提升决策一致性和可追溯性的核心方法。尤其在涉及多重标准和多位利益相关者的复杂决策中，缺乏结构化流程几乎必然导致决策偏差。

## 书中定义(原文)

> The rational decision-making model describes how individuals should behave in order to maximize some outcome. ... The six steps in the rational decision-making model are: (1) define the problem, (2) identify the decision criteria, (3) allocate weights to the criteria, (4) develop the alternatives, (5) evaluate the alternatives, and (6) select the best alternative.
>
> - Robbins & Judge, Organizational Behavior 18e, Ch5

## 适用场景

- **适合**：涉及多重评估标准的复杂决策（供应商选择、候选人甄选、方案评审）；需要追溯和解释的决策（合规要求、审计需求）；高影响决策（战略方向、重大投资）
- **不适合**：日常低影响决策（太耗时）；时间极端紧迫的危机决策（此时应使用基于经验的启发式方法）；完全不确定环境下的决策（信息不足以支持结构化评估）

## 前置条件

- 决策问题可以用明确的标准来评估
- 有足够的备选方案供选择（至少 2-3 个）
- 关键信息可以被收集或合理估计
- 决策者有足够的分析时间和资源

## 流程步骤

### Step 1：界定问题

**目标**：清晰定义需要解决的核心问题，避免"解决错误的问题"

**操作**：
1. 区分"症状"和"根因"——使用根本原因分析（5 Whys、因果图）
2. 描述问题现状与期望状态之间的差距
3. 明确问题的边界（范围、时间、受影响群体）
4. 确认问题的类型（结构化 vs 非结构化、常规 vs 新兴）

**输出**：一份清晰的问题陈述文档

**常见陷阱**：问题界定过窄（忽略系统因素）或过宽（无法聚焦）。Simon 的有限理性提醒我们：问题界定本身就是一种决策——界定了问题，就界定了解决方案的可能范围。

### Step 2：确定决策标准

**目标**：列出评估方案好坏的完整维度

**操作**：
1. 列出所有与决策相关的标准（财务、非财务、定量、定性）
2. 区分"必备条件"（必须满足）和"期望条件"（加分项）
3. 邀请多元利益相关者参与标准制定，防止单一视角主导

**输出**：决策标准清单（建议 5-10 项）

### Step 3：分配权重

**目标**：区分各标准的相对重要性

**操作**：
1. 使用配对比较法或 AHP（层次分析法）确定各标准的权重
2. 权重的总和应为 1（或 100%）
3. 检查权重是否反映真实的战略优先级而非个人偏好

**输出**：加权标准矩阵

**验证问题**：如果两个方案的最终得分相近，权重的微小变化是否会改变选择结果？如是，说明决策缺乏稳健性，需进行敏感度分析。

### Step 4：开发备选方案

**目标**：生成足够多元的候选方案供比较

**操作**：
1. 避免"两个方案"的假二择（false dichotomy）
2. 使用头脑风暴、类比思维或逆向思维扩展方案空间
3. 包括"什么都不做"（维持现状）作为基线参考方案
4. 每个方案应有足够详细的操作描述，而非仅是标题

**输出**：备选方案说明文档（每个方案 2-3 段描述）

### Step 5：评估备选方案

**目标**：使用加权标准对各方案进行系统比较

**操作**：
1. 使用评分矩阵（Pugh Matrix）或决策树对每个方案逐项打分
2. 每项评分给出依据和来源，避免"直觉打分"
3. 包含风险评估——每个方案的最大损失和失败概率
4. 进行敏感度分析——关键变量变化时结果是否改变

**输出**：决策评估矩阵（方案 × 标准 × 得分）

**常见陷阱**：确认偏差——倾向于给偏好方案打高分。建议在分析前先匿名化方案，或者指定不同的人而作出方案的人进行评估。

### Step 6：选择最佳方案

**目标**：基于评估结果做出最终决策并制定实施计划

**操作**：
1. 根据评估矩阵选择最高分方案
2. 如最高分方案存在高风险，考虑备选方案或混合方案
3. 记录决策理由和关键假设
4. 制定实施计划（责任人、时间表、资源需求、风险应对）

**输出**：决策记录 + 实施计划

## 执行陷阱

### ⚠️ 陷阱一：目标替代——流程取代判断

- **表现**：过度依赖流程的输出，认为"流程走完了选择就是对的"
- **来源**：Simon（1947）——结构化流程是决策辅助工具，不是决策者判断的替代
- **后果**：机械执行流程忽略情境因素，导致看似合理实则错误的决策
- **预防**：在 Step 6 中加入"直觉检查"——决策者检查结果是否符合自己的专业判断，如有分歧则回到标准评估环节重新审视

### ⚠️ 陷阱二：虚假精确——数字的幻象

- **表现**：用数字打分后就认为方案评估是"精确的"和"客观的"
- **来源**：Kahneman（2011）——评估过程中的数字往往是主观判断的可视化，而非客观事实
- **后果**：对评估结果过度自信，忽视权重设定和评分过程中的主观性
- **预防**：始终标注每个评分的置信度（高/中/低）；对置信度低的维度进行敏感性分析；评估报告中注明"所有评分均基于判断，非精确测量"

### ⚠️ 陷阱三：过度分析——为完美牺牲行动

- **表现**：在 Step 1-5 中无限循环，追求信息的完全性
- **来源**：Simon（1947）——行政人追求"满意"而非"最优"
- **后果**：错过决策窗口、"分析瘫痪"
- **预防**：在流程开始前设定明确的决策截止日期和"足够好"的标准

## 参考文献

- Robbins, S. P. & Judge, T. A. (2019). *Organizational Behavior* 18e, Ch5. Pearson.
- Simon, H. A. (1947). *Administrative Behavior*. Free Press.
- Kahneman, D. (2011). *Thinking, Fast and Slow*. Farrar, Straus and Giroux.
- Dessler, G. (2020). *Human Resource Management* 16e, Ch3. Pearson.
