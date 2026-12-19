---
type: metric
title: 员工留存率
aliases:
  - Retention Rate
  - 留任率
  - 保留率
  - Stay Rate
  - Survival Rate (Edwards)
description: 特定时期内留在组织的员工比例——流失率的互补指标,衡量保留能力
domains:
  - hr-analytics
  - talent
  - performance
tags:
  - retention
  - turnover
sources:
  - "Edwards, Predictive HR Analytics 3e, Ch6"
  - "Armstrong, SHRM Handbook 8e, Ch41"
status: stable
created: 2026-07-03
updated: 2026-07-03
related_concepts:
  - "[[wiki/concepts/turnover-analytics.md]]"
  - "[[wiki/frameworks/employee-engagement.md]]"
  - "[[wiki/concepts/talent-management.md]]"
related_metrics:
  - "[[wiki/metrics/employee-turnover-rate.md]]"
---

# 员工留存率 (Retention Rate)

## 指标定义

特定时期内留在组织的员工比例（保留率 = 1 - 流失率）。留存率提供"保留能力"的正面视角，而流失率则提供"失去多少"的负面视角。

## 计算公式

**基础公式**：
```
留存率 = (期间末员工数 - 期间新增员工数) ÷ 期间初员工数 × 100%
```

**生存分析视角（Edwards）**：
Edwards 在 Ch6 中强调使用生存分析（Survival Analysis）来更精确地理解留存：
- **条件留存率**：给定某员工已任职 X 年，再留任 Y 年的概率
- **Kaplan-Meier 生存曲线**：估计不同员工群体的留存函数
- **Cox 比例风险模型**：识别影响留存的驱动因素

## 与流失率的关系

```
留存率 = 100% - 流失率
```

但两者反映不同战略重点：
- **流失率高关注**："为什么会走？"——反应性指标
- **留存率低关注**："如何留住？"——前馈性指标

## 数据来源
- HRIS
- 员工人口统计数据库
- 离职面谈数据（辅助分析驱动因素）

## 基准参考
- 高绩效组织：> 90%（年度）
- 科技行业关键岗位目标：> 95%
- 零售/服务行业：75-85%
- 新员工首年留存：> 80%（低于此值表明招聘或入职流程可能存在问题）

## 常见陷阱
- 直接用 1-流失率计算，忽略人员结构变化
- 未区分核心员工与通用员工的留存率
- 遗漏因并购/重组导致的非自愿离职（混淆了留存能力和业务决策）

## 参考文献
- Edwards, K. & Edwards, M. (2022). *Predictive HR Analytics* (3e). Kogan Page, Ch6.
- Armstrong, M. (2020). *Armstrong's Handbook of SHRM* (8e). Kogan Page, Ch41.
