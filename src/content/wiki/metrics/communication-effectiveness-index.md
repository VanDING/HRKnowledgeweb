---
type: metric
title: 沟通效能指数（Communication Effectiveness Index）
aliases:
  - Communication Effectiveness Index
  - 沟通质量指数
  - CEI
description: 综合衡量组织中沟通效率、准确性和满意度的复合指标——涵盖信息传递效率、反馈质量、会议效能和沟通满意度四个维度
domains:
  - communication
  - hr-analytics
  - leadership
tags:
  - communication
  - feedback
  - meeting-effectiveness
  - organizational-communication
sources:
  - "Robbins & Judge, Organizational Behavior 18e, Ch12"
status: draft
created: 2026-07-09
updated: 2026-07-09
has_misinterpretations: true
related_concepts:
  - "[[wiki/concepts/communication-in-organizations.md]]"
  - "[[wiki/concepts/meeting-effectiveness.md]]"
  - "[[wiki/concepts/feedback.md]]"
  - "[[wiki/concepts/active-listening.md]]"
  - "[[wiki/concepts/team-effectiveness.md]]"
related_frameworks:
  - "[[wiki/frameworks/feedback-models.md]]"
  - "[[wiki/frameworks/crucial-conversations-model.md]]"
related_metrics:
  - "[[wiki/metrics/engagement-score.md]]"
  - "[[wiki/metrics/team-effectiveness-score.md]]"
related_playbooks:
  - "[[wiki/playbooks/feedback-conversation.md]]"
  - "[[wiki/playbooks/difficult-conversation-guide.md]]"
related_templates:
  - "[[wiki/templates/feedback-form-template.md]]"
  - "[[wiki/templates/communication-plan-template.md]]"
---

# 沟通效能指数（Communication Effectiveness Index）

## 指标定义

沟通效能指数是一个复合指标，综合评估组织沟通四个核心维度的表现：信息传递效率、反馈质量、会议效能和沟通满意度。

## 核心维度

| 维度 | 权重 | 测量内容 | 数据来源 |
|:-----|:----:|:---------|:---------|
| **信息传递效率** | 30% | 信息传递的及时性、准确性和覆盖度 | 内部调查 + 沟通审计 |
| **反馈质量** | 30% | 反馈的频率、建设性和可操作性 | 员工调查（反馈文化题项） |
| **会议效能** | 25% | 会议的目标达成率、时长效率和参与度 | 会议后评估 + 时间追踪 |
| **沟通满意度** | 15% | 员工对内部沟通的整体满意度 | 脉冲调查 |

## 计算公式

```
CEI = (信息传递效率得分 × 0.30) + (反馈质量得分 × 0.30) 
    + (会议效能得分 × 0.25) + (沟通满意度得分 × 0.15)

其中各维度得分 = (该维度各题项平均分 / 满分) × 100
```

## 数据来源

1. **员工调查**（沟通满意度、反馈质量）— 纳入年度或脉冲调查
2. **会议审计**（抽取样本）— 会议的目标达成率、时长偏差
3. **沟通日志分析**（匿名化）— 邮件/消息响应时间、信息覆盖度
4. **管理者评估**— 团队内部沟通质量评分

## 基准参考

| 等级 | 范围 | 含义 | 行动 |
|:----:|:----:|:-----|:-----|
| 🟢 优秀 | 80-100 | 沟通文化健康 | 维持并分享最佳实践 |
| 🟡 良好 | 60-79 | 大部分维度有效 | 针对低分维度改善 |
| 🟠 需关注 | 40-59 | 多个维度有问题 | 制定系统性改进计划 |
| 🔴 危险 | <40 | 沟通严重受阻 | 紧急干预 |

## 使用建议

- **频率**：年度深度调查 + 季度脉冲监测
- **细分分析**：按层级、部门、沟通渠道分析，找出痛点
- **关联分析**：将 CEI 与团队效能、敬业度、离职率交叉分析

## 常见误读

### 误读一：高分=沟通没问题

- **表现**：CEI 高分就认为组织沟通健康，不继续追踪
- **后果**：沟通是动态的——组织变革、新团队组建、远程办公切换等都会改变沟通模式，高分可能是"过去"的表现
- **避免方法**：关注趋势变化（上升/下降），而非单次得分

### 误读二：沟通满意度=沟通效果

- **表现**：用员工对沟通的满意度替代对沟通效率的客观衡量
- **后果**：员工可能对"友好的"沟通感到满意，但沟通可能并不高效（如会议友善但冗长）
- **避免方法**：将满意度与效率指标（会议时长、决策速度、信息准确度）结合

## 参考文献

- Robbins, S. P. & Judge, T. A. (2018). *Organizational Behavior* (18th ed.). Pearson, Ch12.
