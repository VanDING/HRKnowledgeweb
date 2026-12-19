---
type: framework
title: Kirkpatrick 四级评估模型（Kirkpatrick's Four Levels）
aliases:
  - Four Levels of Training Evaluation
  - 柯氏四级评估
description: Donald Kirkpatrick 1959 年提出的培训效果评估四层次模型，是目前使用最广泛的培训评估框架
domains:
  - training-development
  - performance-compensation
  - hr-analytics
sources:
  - "learning-theories.com, Kirkpatrick's Four Levels of Training Evaluation"
  - "Kirkpatrick, D.L. (1994). Evaluating Training Programs: The Four Levels. Berrett-Koehler."
  - "Kirkpatrick, J.D. & Kirkpatrick, W.K. (2016). Kirkpatrick's Four Levels of Training Evaluation. ATD Press."
related_frameworks:
  - "[[wiki/frameworks/seven-moments-of-alignment.md]]"
  - "[[wiki/frameworks/transfer-of-learning-5-levers.md]]"
  - "[[wiki/frameworks/training-implementation-nine-steps.md]]"
related_concepts:
  - "[[wiki/concepts/transfer-of-learning.md]]"
  - "[[wiki/concepts/learning-evaluation.md]]"
related_metrics:
  - "[[wiki/metrics/training-roi.md]]"
status: stable
created: 2026-07-09
updated: 2026-07-09
---

# Kirkpatrick 四级评估模型（Kirkpatrick's Four Levels）

## 来源原文

> The Kirkpatrick Four-Level Training Evaluation Model is designed to objectively measure the effectiveness of training programs. The model was created by Donald Kirkpatrick in 1959 and has since become the most widely used and recognized training evaluation model in the world. The four levels are: Reaction, Learning, Behavior, and Results.
>
> — learning-theories.com, Kirkpatrick's Four Levels of Training Evaluation

Kirkpatrick 模型的核心价值在于提出了从"主观感受"到"业务结果"的阶梯式评估逻辑。每一级为下一级提供基础和上下文。

## 核心组件

### Level 1: 反应（Reaction）
- **测量内容**：受训者对培训项目的满意度和参与度
- **方法**：问卷、评分表、即时反馈
- **核心问题**："受训者喜欢这个培训吗？"
- **常见陷阱**：反应≠学习——高满意度不保证学习发生

### Level 2: 学习（Learning）
- **测量内容**：知识、技能或态度的改变程度
- **方法**：前后测、演示、模拟测试
- **核心问题**："受训者学到了什么？"
- **关键要求**：必须有可量化的学习目标作为基准

### Level 3: 行为（Behavior）
- **测量内容**：受训者将所学迁移到工作中的程度
- **方法**：观察、360度反馈、绩效数据、管理者评估
- **核心问题**："受训者在工作中使用了所学吗？"
- **注意**：行为改变需要时间和工作环境的支持

### Level 4: 结果（Results）
- **测量内容**：培训对组织业务目标的最终影响
- **方法**：销售数据、生产率指标、质量指标、ROI计算
- **核心问题**："培训为组织带来了什么可量化的业务结果？"
- **挑战**：将培训效果与其他影响因素分离

## 运作机制

```mermaid
graph TD
    T[培训项目] --> L1[Level 1: 反应<br>满意度/参与度]
    T --> L2[Level 2: 学习<br>知识/技能改变]
    L1 -.->|影响| L2
    L2 --> L3[Level 3: 行为<br>工作迁移]
    L3 --> L4[Level 4: 结果<br>业务影响]
    
    style L1 fill:#e1f5fe
    style L2 fill:#b3e5fc
    style L3 fill:#81d4fa
    style L4 fill:#4fc3f7
```

## 优缺点

### 优势
- 简单直觉的四级结构，易于向业务方解释
- 为培训评估提供了标准化的思维框架
- 引导培训部门从"活动导向"转向"结果导向"
- 全球范围内广泛应用，有大量对标数据

### 局限
- 各层级间因果链并非自动成立（Level 1-2 到 Level 3-4 的迁移最为脆弱）
- 多数组织实测只到 Level 1-2，无法证明业务价值
- 未充分捕捉"学习迁移"的环境因素（管理者支持、同事支持、应用机会）
- ROI 计算需要复杂的方法论（如 Phillip's Level 5 ROI 作为补充）

## 相关案例

- 暂无

## 参考文献

- Kirkpatrick, D.L. (1994). Evaluating Training Programs: The Four Levels. Berrett-Koehler.
- Kirkpatrick, J.D. & Kirkpatrick, W.K. (2016). Kirkpatrick's Four Levels of Training Evaluation. ATD Press.
- learning-theories.com. "Kirkpatrick's Four Levels of Training Evaluation." Retrieved from https://www.learning-theories.com/kirkpatricks-four-levels-of-training-evaluation.html
