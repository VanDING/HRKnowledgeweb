---
type: metric
title: 变革准备度指数
aliases:
  - Change Readiness Index
  - 变革准备度
  - 组织变革准备度
  - 变革能动性指标
description: 评估组织对变革的整体准备程度——综合紧迫感、领导力支持、能力储备和资源可用性四个维度的聚合指标
domains:
  - change-management
  - hr-analytics
  - organization-development
  - leadership
tags:
  - change
  - readiness
  - assessment
  - organizational-capability
sources:
  - "Cummings & Worley, OD & Change 9e, Ch2"
  - "Kotter, Leading Change, 1996"
  - "Armstrong, Armstrong's Handbook of SHRM 8e, Ch2"
  - "Carter et al., The Change Champion's Field Guide, 2013"
status: stable
created: 2026-07-09
updated: 2026-07-09
related_concepts:
  - "[[wiki/concepts/change-management.md]]"
  - "[[wiki/concepts/sense-of-urgency.md]]"
  - "[[wiki/concepts/organizational-change-stress.md]]"
  - "[[wiki/concepts/adaptive-leadership-challenges.md]]"
related_frameworks:
  - "[[wiki/frameworks/kotter-8-step-change-model.md]]"
  - "[[wiki/frameworks/force-field-analysis.md]]"
  - "[[wiki/frameworks/dice-framework.md]]"
related_metrics:
  - "[[wiki/metrics/change-adoption-rate.md]]"
  - "[[wiki/metrics/od-intervention-success-rate.md]]"
has_misinterpretations: true
---

# 变革准备度指数

## 指标定义

变革准备度指数是一个多维度的聚合指标，用于衡量组织在启动变革项目前的整体准备程度。它基于 Lewin（1951）的力场分析理论和 Kotter（1996）的变革框架，综合评估组织在"紧迫感-领导力-能力-资源"四个维度的准备情况。高准备度指数预测变革成功率的提高，低准备度提示在推进变革前需要进行前置干预。

## 计算公式

```
CRI = (U × w₁) + (L × w₂) + (C × w₃) + (R × w₄)

各维度评分（0-100，通过问卷或访谈评估）：
- U（紧迫感）：组织成员对变革必要性的认知程度
- L（领导力支持）：高层和中层管理者对变革的积极推动程度
- C（能力储备）：组织具备的变革管理能力和技能水平
- R（资源可用性）：变革所需的时间、预算和人力资源满足程度

默认权重：w₁=0.25, w₂=0.35, w₃=0.25, w₄=0.15
```

**各维度评估指南**：

| 维度 | 低（0-30） | 中（31-60） | 高（61-100） |
|:-----|:----------|:-----------|:------------|
| 紧迫感 U | "为什么要变革？" | "我们知道需要变革" | "变革是当务之急" |
| 领导力 L | 高层口头支持但无行动 | 高层指定了变革负责人 | 高层亲身参与并示范 |
| 能力 C | 无变革管理经验 | 有零散的变革经验 | 有系统的方法论和内外部专家 |
| 资源 R | 无专用预算 | 有部分预算但人员兼职 | 有专用预算和全职变革团队 |

## 数据来源

- 员工变革准备度调查问卷
- 领导力访谈和评估
- 组织变革能力审计
- 变革项目资源预算审核

## 基准参考

- CRI ≥ 75：变革条件成熟，可启动实施
- CRI 50-74：条件基本满足，需在低分维度进行前置干预
- CRI 25-49：条件显著不足，建议优先建设准备度再启动变革
- CRI < 25：强烈不建议启动，先解决组织层面的基础问题

## 解读指南

- **高值（CRI ≥ 75）**：变革准备度充足。建议在启动前确保各维度均分 >60，避免"长短板偏差"——一个维度极高不能弥补另一维度的极低。
- **中值（CRI 50-74）**：最常见的情况。识别"最低维度"并制定前置干预计划是关键。例如：若 C（能力储备）得分低，应先进行变革管理培训或引入外部顾问；若 L（领导力支持）得分低，应先进行高层对齐工作。
- **低值（CRI < 50）**：强行启动变革几乎必然失败。此时应放弃"推进变革"，转为"建立变革准备度"——这本身就是一场小规模变革。
- **对比分析**：CRI 的价值在比较中最大化——比较同一组织中不同部门/区域的 CRI 可以识别"变革阻力重灾区"；比较不同类型变革的 CRI 可以识别组织的变革能力强弱项。

## 常见误读

### 误读一：高准备度 = 变革一定会成功

- **问题**：将 CRI 高分视为变革成功的保证，忽视执行环节的关键性。
- **后果**：在变革启动后放松监测，错过早期预警信号。
- **正确解读**：高准备度是变革成功的必要条件但非充分条件。CRI 衡量的是"起跑状态"，而非"跑完全程的能力"。变革执行中的挑战（如意外阻力、关键人物离职、外部环境变化）需要持续监测和应对。
- **关联概念**：[[wiki/concepts/organizational-change-stress.md]]

### 误读二：CRI 是外部顾问的"一次性评估"

- **问题**：聘请外部顾问做一次性 CRI 评估，拿到报告后不再更新。
- **后果**：准备度是动态的——启动变革后，员工的紧迫感可能增强（行动带来信心）或减弱（看到困难后的恐惧）。一次性评估无法捕捉这些变化。
- **正确解读**：CRI 应作为持续监测工具——变革前做基线评估，变革中每季度复测，追踪各维度的变化趋势。上升趋势验证变革策略有效，下降趋势提示需要干预。

### 误读三：所有变革项目的准备度标准相同

- **问题**：对所有类型的变革使用统一的 CRI 阈值。
- **后果**：小规模变革因 CRI 略低被过度延误，大规模转型因 CRI 达标被低估难度。
- **正确解读**：CRI 阈值应根据变革的规模和深度调整：增量式变革（流程优化）的 CRI 最低要求可在 50 左右；转型式变革（文化重塑、业务模式转型）的 CRI 最低要求应在 65+。

## 参考文献

- Cummings, T. G. & Worley, C. G. (2015). *Organization Development & Change* 9e, Ch2. Cengage.
- Kotter, J. P. (1996). *Leading Change*. Harvard Business Review Press.
- Armstrong, M. (2020). *Armstrong's Handbook of Strategic Human Resource Management* 8e, Ch2. Kogan Page.
- Carter, L. et al. (2013). *The Change Champion's Field Guide* 1e. Wiley.
