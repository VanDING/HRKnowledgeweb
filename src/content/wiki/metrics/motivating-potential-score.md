---
type: metric
title: 激励潜力分数 (Motivating Potential Score, MPS)
aliases:
  - Motivating Potential Score
  - MPS
  - 激励潜力
  - 工作激励指数
description: Hackman & Oldham 开发的衡量一份工作内建激励潜力的综合指标——基于五个核心维度的加权公式,分数范围 1-343,平均约 128
domains:
  - hrm-foundation
  - talent
  - metrics
tags:
  - 工作设计
  - JCM
  - 测量
  - 激励
  - Hackman & Oldham
sources:
  - "Hackman, J. R. & Oldham, G. R. (1980). Work Redesign. Addison-Wesley, Ch4, Appendix C."
source_lines: [3395, 3410]
status: draft
created: 2026-07-05
updated: 2026-07-05
related_concepts:
  - "[[wiki/concepts/job-diagnostic-survey.md]]"
  - "[[wiki/concepts/internal-work-motivation.md]]"
related_frameworks:
  - "[[wiki/frameworks/job-characteristics-model.md]]"
---
# 激励潜力分数 (MPS)

## 指标定义

MPS 是一个单一综合指标，反映一份工作在多大程度上具备通过三个关键心理状态激发内部工作动机的潜力。它不是对现有动机的测量，而是对工作本身**结构潜力**的评估。

## 计算公式

$$MPS = \frac{\text{Skill Variety} + \text{Task Identity} + \text{Task Significance}}{3} \times \text{Autonomy} \times \text{Feedback from Job}$$

每个维度使用 JDS 测量的 1-7 分制。理论范围 1-343。

### 公式逻辑

公式反映了三个关键假设：
1. **前三个维度是可补偿的**（取平均值）：技能多样性、任务完整性、任务重要性各自对意义感有独立贡献，缺一个可以由另外两个部分补偿
2. **自主性和反馈是乘数因子**：任何一个极低，MPS 就会大幅降低——这体现了它们的"瓶颈"地位
3. **乘数关系暗示非线性**：从 3 提升到 4 在 MPS 上的影响取决于其他维度的值

> As can be seen from the formula, a very low score on either autonomy or feedback will reduce the overall MPS of the job very substantially. (Hackman & Oldham, 1980, Ch4)

## 数据来源

MPS 的各维度得分来自：
- **JDS (Job Diagnostic Survey)**：员工自陈问卷，测量五个核心维度的感知得分
- **JRF (Job Rating Form)**：由主管或外部观察者评分的替代测量工具

Hackman & Oldham 建议使用多方法、多观察者进行三角验证——不应仅依赖 JDS 自陈数据。

## 基准参考

基于 6930 名员工、56 个组织的规范数据（附录 E）：

- 全样本平均 MPS：约 **128**（中位水平）
- 不同工作族群的差异显著：管理类和专业/技术类工作通常 MPS 较高，装配线和文员工作通常较低

Hackman & Oldham 在附录 D 中提供了一个实用判断规则：
- 目标工作的得分与规范平均值相差 **少于 1 个标准差** → 差异不显著
- 相差 **2 个标准差或以上** → 目标工作与规范基准有实质性差异

## 解读

### 高 MPS 含义

高 MPS 意味着工作的结构特征天然地支持内部工作动机的产生——工作者有使用多种技能的机会、能看到完整成果、知道自己的工作影响谁、有自主权、能从工作本身获得反馈。但这不保证高动机一定出现——GNS 和情境满意度等调节变量会改变实际结果。

### 低 MPS 含义

低 MPS 意味着工作的结构特征阻碍内部动机——可能表现为：工作高度碎片化（低任务完整性）、严格标准化操作（低自主性）、反馈被屏蔽（如独立检验部门）。低 MPS 的工作往往依赖外部控制和外部奖励来维持最低可接受的绩效水平。

### MPS 与简单加总的争议

Hackman & Oldham 在附录 D 中承认了一个重要限制：

> It is just as good empirically—and usually better—simply to add up the scores of the five motivating job characteristics to get an overall estimate of the motivating potential of a job, rather than to use the more complex formula.

这意味着乘数公式虽然在理论上优雅，但在实证预测力上不优于简单加总。研究者和实践者在使用时可根据情境选择。

## 常见陷阱

1. **陷阱：将 MPS 等同于"工作质量"** — MPS 衡量的是激励潜力，而非工作的经济价值、社会价值或复杂性。一份高薪高压的投资银行工作可能 MPS 很低（低自主性、低反馈）；一份手工匠人的工作可能有高 MPS 但低薪
2. **陷阱：忽视调节变量** — MPS 预测的是**群体趋势**而非**个体结果**。一个低 GNS 的人在高 MPS 工作中可能表现更差而非更好——不能假定"提高 MPS 就能提高每个人的动机"
3. **陷阱：跨工作比较时忽视工作族群规范** — MPS=150 对管理类工作是典型的，但对装配线工作是异常高的。比较时应使用相应工作族群的规范数据

## 关联概念

- [[wiki/concepts/job-diagnostic-survey.md]] — JDS 是 MPS 各维度得分的标准数据来源
- [[wiki/concepts/internal-work-motivation.md]] — MPS 预测的目标结果
- [[wiki/concepts/growth-need-strength.md]] — 关键调节变量：MPS 在不同 GNS 水平下的预测力差异显著

## 关联框架

- [[wiki/frameworks/job-characteristics-model.md]] — MPS 是 JCM 的量化操作化工具

## 参考文献
- Hackman, J. R. & Oldham, G. R. (1980). Work Redesign. Addison-Wesley, Ch4, Appendix C.
