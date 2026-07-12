---
type: concept
title: 员工离职(Employee Turnover)
aliases:
  - Employee Turnover
  - 员工流失
  - Turnover
  - 离职率
  - Voluntary Turnover
  - Involuntary Turnover
description: 员工离开组织的行为,分为自愿离职和非自愿离职,高离职率增加组织成本并削弱人力资本
domains:
  - talent-management
  - hr-analytics
  - organizational-behavior
tags:
  - turnover
  - retention
  - attrition
  - talent management
sources:
  - Spector, I-O Psychology 7e, Ch10
source_lines:
  - 11555
  - 11575
status: draft
created: 2026-07-05
updated: 2026-07-05
related_concepts:
  - "[[wiki/concepts/counterproductive-work-behavior.md]]"
  - "[[wiki/concepts/employee-absenteeism.md]]"
  - "[[wiki/concepts/job-satisfaction.md]]"
  - "[[wiki/concepts/organizational-commitment.md]]"
related_frameworks: []
related_playbooks:
  - "[[wiki/playbooks/data-privacy-hr.md]]"
  - "[[wiki/playbooks/hr-compliance-review.md]]"
  - "[[wiki/playbooks/layoff-implementation.md]]"
related_metrics:
  - "[[wiki/metrics/employee-turnover-rate.md]]"
  - "[[wiki/metrics/retention-rate.md]]"
related_cases:
  - "[[wiki/cases/carsten-bank-teller-turnover-project.md]]"
---

# 员工离职（Employee Turnover）

## 书中定义(原文)

员工离职是指员工离开组织的行为，分为自愿离职（个人决定）和非自愿离职（组织决定），离职率反映组织的人才保留状况。

## 完整定义

> The quitting of employees is called turnover. The percentage of the workforce that quits in a given period of time is called the turnover rate.
>
> — Spector, I-O Psychology 7e, Ch10

离职是组织面临的最重要人才挑战之一。高离职率意味着持续的招聘和培训成本、岗位空缺导致的生产力损失，以及组织知识和经验的流失。

## 核心逻辑与机制：离职过程模型

Spector 描述了经典的离职过程模型：

> Job satisfaction leads to intention to quit, which leads to turnover. Furthermore, the relation between intention to quit and turnover is moderated by the unemployment rate.
>
> — Spector, I-O Psychology 7e, Ch10

```mermaid
graph LR
    A[工作满意度 ↓] --> B[离职意向 ↑]
    B --> C[实际离职]
    D[失业率] --> C
    E[组织承诺 ↓] --> B
    F[工作可替代性 ↑] --> B
```

**模型的核心逻辑**：
1. 工作满意度下降是离职过程的起点
2. 满意度下降导致**离职意向**（intention to quit）——员工开始考虑离开
3. 离职意向是实际离职最强的预测指标
4. **失业率**调节离职意向与实际离职的关系——失业率高时，即使有离职意向的员工也可能不会实际离职，因为找不到替代工作
5. 组织承诺、职业机会、工作可替代性等因素也在模型中发挥作用

**离职前的退缩行为**：员工在正式离职前通常会经历一系列退缩行为（withdrawal behaviors）：迟到→缺勤→消极怠工→寻找新工作→正式辞职。这些行为可作为早期预警信号。

**离职的类型**：
- **自愿离职**（Voluntary Turnover）——员工自行决定离开（辞职、退休）
- **非自愿离职**（Involuntary Turnover）——组织决定终止雇佣关系（裁员、解雇）
- **功能性离职**（Functional Turnover）——低绩效员工离职（对组织有益）
- **非功能性离职**（Dysfunctional Turnover）——高绩效员工离职（对组织有害）

## 关键引用

> Job satisfaction leads to intention to quit, which leads to turnover. Furthermore, the relation between intention to quit and turnover is moderated by the unemployment rate.
>
> — Spector, I-O Psychology 7e, Ch10

## 实践含义

- 定期测量工作满意度（特别是薪酬、晋升和主管满意度维度）可预测离职风险
- **离职意向调查**是最经济有效的预警工具——一个简单的问题"你明年有多大可能在别处工作？"就有良好的预测力
- 区分功能性离职和非功能性离职比仅关注离职率更有管理意义
- 留任策略应针对关键人才（高绩效者）而非全员——为全员加薪留任的成本过高
- 离职面谈虽然是常见做法，但离职者报告的离职原因往往与真正的心理原因存在偏差

## 常见误区

- **误区 1**：所有离职都是不好的。**澄清**：低绩效员工的离职（功能性离职）可为组织腾出空间引入新鲜人才。
- **误区 2**：加薪是解决离职的唯一方法。**澄清**：薪资是离职的重要因素但不是唯一因素——主管质量、工作自主性、职业发展机会同样重要。
- **误区 3**：离职意向直接等于离职。**澄清**：劳动力市场条件调节二者的关系——经济衰退时有离职意向的员工也可能不离职。

## 关联概念

- [[wiki/concepts/job-satisfaction.md]] — 工作满意度是离职意向最强的态度预测指标
- [[wiki/concepts/organizational-commitment.md]] — 情感承诺预测离职，持续承诺预测留任
- [[wiki/concepts/counterproductive-work-behavior.md]] — CWB 和离职都是对工作不满意可能引发的后果
- [[wiki/concepts/employee-absenteeism.md]] — 缺勤和迟到是离职前的退缩行为信号

## 关联案例

- [Carsten 银行出纳员离职率干预项目（Ch10 Practice Case）]——通过 12 项建议使离职率下降近 50%

## 参考文献

- Spector, P. E. (2017). *Industrial and Organizational Psychology: Research and Practice* (7th ed.). Wiley, Ch10.
