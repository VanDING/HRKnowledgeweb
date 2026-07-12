---
type: metric
title: 员工福祉指数（Wellbeing Index）
aliases:
  - Wellbeing Index
  - 综合福祉评分
  - Employee Wellbeing Score
description: 多维度综合评估员工福祉水平的复合指标——涵盖心理、生理、社会、财务和职业维度
domains:
  - wellbeing
  - hr-analytics
  - performance
tags:
  - wellbeing
  - composite-index
  - employee-survey
  - health-metrics
sources:
  - "Armstrong, Armstrong's Handbook of Strategic HRM 8e, Ch27"
  - "Spector, I-O Psychology 7e, Ch11"
status: draft
created: 2026-07-09
updated: 2026-07-09
has_misinterpretations: true
related_concepts:
  - "[[wiki/concepts/employee-wellbeing.md]]"
  - "[[wiki/concepts/health-promotion.md]]"
  - "[[wiki/concepts/burnout.md]]"
  - "[[wiki/concepts/employee-engagement.md]]"
  - "[[wiki/concepts/job-satisfaction.md]]"
related_frameworks:
  - "[[wiki/frameworks/comprehensive-wellbeing-model.md]]"
  - "[[wiki/frameworks/job-demands-resources-model.md]]"
related_metrics:
  - "[[wiki/metrics/presenteeism-rate.md]]"
  - "[[wiki/metrics/engagement-score.md]]"
  - "[[wiki/metrics/absenteeism-rate.md]]"
  - "[[wiki/metrics/employee-healthcare-cost-per-capita.md]]"
related_templates:
  - "[[wiki/templates/employee-wellbeing-survey.md]]"
  - "[[wiki/templates/wellbeing-action-plan.md]]"
---

# 员工福祉指数（Wellbeing Index）

## 指标定义

员工福祉指数是一个复合指标，通过多维度调查和客观数据综合评估员工的整体福祉水平。不同于传统的单一维度测量（如仅测量敬业度或满意度），福祉指数全面反映员工在 Armstrong 定义的六大维度上的健康状态。

## 核心维度与权重建议

| 维度 | 权重 | 测量内容 | 数据来源 |
|:-----|:----:|:---------|:---------|
| **心理健康** | 25% | 倦怠水平、情绪耗竭、心理幸福感 | 调查（MBI/CBI 简化版） |
| **工作环境** | 20% | 物理环境满意度、工作负荷、自主性 | 调查 + 环境评估 |
| **社会关系** | 15% | 管理关系质量、同事关系、归属感 | 调查 |
| **工作生活平衡** | 15% | 工作-家庭冲突、恢复质量 | 调查 |
| **生理健康** | 15% | 缺勤率、自评健康、健康风险 | HR 数据 + 调查 |
| **财务安全** | 10% | 财务压力、薪酬公平感 | 调查 |

## 计算公式

```
Wellbeing Index = Σ(维度得分_i × 权重_i)

其中：
- 维度得分_i = (该维度各题项平均分 / 满分) × 100
- 权重_i = 上表对应权重
- 结果范围：0-100
```

**简化版计算公式**（用于脉冲式快速监测）：

```
Wellbeing Index (简易) = (MBI-9 逆向量表得分 + 工作满意度 + 工作生活平衡 + 财务安全) / 4
```

## 数据来源

1. **脉冲式员工调查**（月度/季度）— 包含各维度的简短量表
2. **HR 运营数据** — 缺勤率、离职率、工伤率、EAP 使用率
3. **健康保险数据** — 医疗成本、药物使用趋势（匿名化）
4. **管理者评估** — 团队层面的健康风险观察

## 基准参考

| 等级 | 指数范围 | 含义 | 行动建议 |
|:----:|:--------:|:-----|:---------|
| 🟢 优秀 | 80-100 | 员工普遍处于繁荣状态 | 维持并分享最佳实践 |
| 🟡 良好 | 65-79 | 大部分维度健康，存在个别薄弱点 | 针对性改善低分维度 |
| 🟠 需关注 | 50-64 | 多个维度亮黄灯 | 制定系统性改进计划 |
| 🔴 危险 | <50 | 普遍存在健康风险 | 紧急干预，优先解决系统性问题 |

## 使用建议

- **频率**：核心调查季度一次，脉冲式监测可加密至月度
- **匿名性**：团队层面 ≥10 人方可报告数据，保护个体隐私
- **趋势比绝对值重要**：聚焦指数变化趋势而非单次得分
- **与业务指标关联**：将福祉指数与出勤率、离职率、生产力、安全事件等业务指标交叉分析

## 常见误读

### 误读一：指数高等于组织健康

- **表现**：看到整体福祉指数为"优秀"，就认为组织健康没有问题
- **后果**：均值掩盖群体差异——如果管理层福祉指数高但一线员工低，平均值可能是"假性健康"
- **避免方法**：始终按层级、部门、人群细分分析，关注底层 25% 分位
- **来源**：Armstrong, Ch27

### 误读二：指数波动一定是坏事

- **表现**：月度福祉指数出现下降就启动全面干预
- **后果**：短期波动可能是正常变异（如季度末压力高峰），过度反应造成资源浪费和员工的"调查疲劳"
- **避免方法**：建立统计控制图，超过 ±2σ 再启动根因分析
- **来源**：Spector, Ch11

### 误读三：一次调查就能诊断全貌

- **表现**：每年做一次福祉调查，根据数据制定全年策略
- **后果**：福祉状态是动态的——一次调查无法捕捉变革期、季节性等因素导致的波动
- **避免方法**：采用高频脉冲调查 + 年度深度的组合模式
- **来源**：Armstrong, Ch27

## 参考文献

- Armstrong, M. (2021). *Armstrong's Handbook of Strategic Human Resource Management* (8th ed.). Kogan Page, Ch27.
- Spector, P. E. (2017). *Industrial and Organizational Psychology: Research and Practice* (7th ed.). Wiley, Ch11.
