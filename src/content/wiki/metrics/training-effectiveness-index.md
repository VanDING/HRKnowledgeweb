---
type: metric
title: 培训效果综合指数
aliases:
  - Training Effectiveness Index
  - 培训效能指数
  - 综合培训评估指数
  - Composite Training Evaluation Score
description: 综合 Kirkpatrick 四级评估（反应/学习/行为/结果）多维度数据的复合指标——衡量培训项目的整体效能而非单一层面的产出
domains:
  - training-development
  - hr-analytics
tags:
  - 培训
  - 效果评估
  - Kirkpatrick
  - 复合指标
  - ROI
sources:
  - "Kirkpatrick, Kirkpatrick Model (四级评估)"
  - "Noe, Employee Training & Development 9e, Ch6"
  - "Edwards & Edwards, Predictive HR Analytics 3e, Ch7"
  - "Armstrong, Armstrong's Handbook of SHRM 8e, Ch39"
status: draft
created: 2026-07-09
updated: 2026-07-09
related_concepts:
  - "[[wiki/concepts/training-and-development.md]]"
  - "[[wiki/concepts/learning-transfer.md]]"
related_frameworks:
  - "[[wiki/frameworks/kirkpatrick-model.md]]"
  - "[[wiki/frameworks/hrm-value-chain.md]]"
related_metrics:
  - "[[wiki/metrics/training-roi.md]]"
  - "[[wiki/metrics/learning-completion-rate.md]]"
  - "[[wiki/metrics/training-hours-per-employee.md]]"
has_misinterpretations: true
---

# 培训效果综合指数

## 指标定义

培训效果综合指数是一个多层级的复合指标，整合 Kirkpatrick 四级评估框架中的反应（Level 1）、学习（Level 2）、行为（Level 3）和结果（Level 4）数据，生成单一可追踪的效能分数。它解决了传统培训评估中"各层级数据孤立、无法横向比较"的问题，为跨培训项目的效能比较提供统一口径。

## 计算公式

```
TEI = w₁R + w₂L + w₃B + w₄O

其中：
  R = 反应层标准化得分（Level 1，学员满意度评分，0-100 标准化）
  L = 学习层标准化得分（Level 2，知识/技能测试通过率，0-100）
  B = 行为层标准化得分（Level 3，行为转化评估，0-100）
  O = 结果层标准化得分（Level 4，业务结果达成率，0-100）
  w₁, w₂, w₃, w₄ = 各层级权重（默认 w₁=0.1, w₂=0.2, w₃=0.3, w₄=0.4，可按培训类型调整）
```

**权重调整原则**：
- 软技能培训（领导力、沟通）：适当提高 B 层权重（w₃=0.4）
- 合规性培训（安全、法律）：适当提高 L 层权重（w₂=0.4）
- 技术技能培训（工具操作）：R、L、B、O 各层权重接近均衡

## 数据来源

- Level 1：培训后满意度问卷（Net Promoter Score 或 Likert 量表）
- Level 2：前后测知识/技能测试成绩
- Level 3：360 度反馈、管理者观察评估、行为锚定评分
- Level 4：业务数据（生产率、质量、销售额、客户满意度等）

## 基准参考

- TEI ≥ 75：培训项目效能优秀
- TEI 50-74：培训项目效能良好，存在改进空间
- TEI 25-49：培训项目效能较低，需系统诊断
- TEI < 25：培训项目效能严重不足，需重新设计或停止

## 解读指南

- **高值（TEI ≥ 75）**：培训在各层级均产生预期效果，学习转化和行为改变显著。继续监测长期维持情况。
- **中值（TEI 50-74）**：培训在部分层级表现良好但在其他层级存在差距。按"短板层级"定位：若 R 高但 B 低，提示学习未转化为行为（需要管理者支持系统）；若 L 高但 O 低，提示行为未带来业务结果（需要环境因素诊断）。
- **低值（TEI < 50）**：培训效果系统性问题。比较各层级得分差异可定位根本原因——若所有层级均低，说明培训本身需要重新设计；若逐层递减，说明转化支持系统缺失。
- **最佳实践**：不要仅看综合总分，还要分析各层级的"衰减率"——从 Level 1→2→3→4 的逐级下降模式揭示了培训价值链中的瓶颈环节。

## 常见误读

### 误读一：综合指数可以替代分项分析

- **问题**：将 TEI 作为唯一的培训评估指标，放弃对各层级的独立分析。
- **后果**：掩盖关键问题——两个 TEI=60 的项目可能有完全不同的优劣势（一个 R 高 B 低，一个 O 高 R 低）。
- **正确解读**：TEI 是"仪表盘"而非"诊断工具"。综合指数用于快速扫描和优先级排序，分项分析用于深入诊断。
- **关联概念**：[[wiki/concepts/training-and-development.md]]

### 误读二：权重是固定的，对所有培训统一适用

- **问题**：对所有类型的培训使用相同权重，认为"公平比较"。
- **后果**：扭曲评估结果——领导力培训的行为转化权重应高于知识记忆权重，反之合规培训的知识权重应更高。
- **正确解读**：权重应按培训类型和目的差异化设定，并在评估开始前明确宣布。例如：安全培训应侧重 L 层和 O 层（事故率降低），沟通培训应侧重 B 层（行为改变观察）。

### 误读三：结果层（O）数据缺失时 TEI 失效

- **问题**：因 Level 4 数据难以获取而放弃综合评估。
- **后果**：错失用部分数据进行管理决策的机会。
- **正确解读**：可在缺失 O 层数据时使用三级综合指数（w₁+w₂+w₃=1 重分配），并标注"不含结果层"的版本。逐步建设 O 层数据采集能力，而非等到数据完备再开始评估。
- **关联概念**：[[wiki/metrics/training-roi.md]]

## 参考文献

- Kirkpatrick, J. & Kirkpatrick, W. (2016). *Kirkpatrick's Four Levels of Training Evaluation*. ATD Press.
- Noe, R. (2020). *Employee Training & Development* 9e, Ch6. McGraw-Hill.
- Edwards, M. R. & Edwards, K. (2019). *Predictive HR Analytics* 3e, Ch7. Kogan Page.
- Armstrong, M. (2020). *Armstrong's Handbook of Strategic Human Resource Management* 8e, Ch39. Kogan Page.
