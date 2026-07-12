---
type: concept
title: 缺勤 (Absenteeism)
aliases:
  - Absenteeism
  - 员工缺勤
  - 缺勤成本
  - 非计划缺勤
  - Unscheduled Absence
  - Fully Loaded Cost of Absenteeism
description: 员工未按计划出现在工作场所的现象，其财务影响需通过包含缺勤者自身成本、管理成本、替代成本和产出减损成本的完全负担成本法进行量化
domains:
  - hr-analytics
  - workforce-management
  - costing
tags:
  - 缺勤
  - 成本分析
  - 出勤管理
  - 福利
sources:
  - 'Cascio & Boudreau (2011): Chapter 3'
source_lines:
  - 140
  - 169
status: draft
created: 2026-07-03
updated: 2026-07-05
related_concepts:
  - "[[wiki/concepts/benefits.md]]"
  - "[[wiki/concepts/people-analytics.md]]"
  - "[[wiki/concepts/presenteeism.md]]"
  - "[[wiki/concepts/turnover-analytics.md]]"
related_frameworks:
  - "[[wiki/frameworks/lamp-framework.md]]"
  - "[[wiki/frameworks/utility-analysis.md]]"
related_playbooks:
  - "[[wiki/playbooks/absenteeism-cost-calculation.md]]"
related_metrics:
  - "[[wiki/metrics/absenteeism-rate.md]]"
---

# 缺勤 (Absenteeism)

## 书中定义(原文)

员工未按计划出现在工作场所的现象，其经济影响取决于岗位是否关键——即他人是否必须覆盖缺勤者工作、流程是否因缺勤中断、重要活动是否因缺勤延误。

## 完整定义

缺勤（Absenteeism）在 Cascio & Boudreau 的框架中被定义为一种"组织行为现象"，不仅是一个人力资源指标，更是一个具有明确财务成本的业务问题。

> "The decision to invest in reducing absence requires that one consider the payoff. What consequences of absence will be avoided?"

缺勤的核心特征是其成本的"隐藏性"：大多数组织只追踪缺勤的直接支出（如病假工资），而忽略了替代员工成本、产出减损和管理时间等间接成本。Cascio & Boudreau 指出，缺勤的完全负担成本（fully loaded cost）通常占工资总额的 9%——即一个 1,000 名员工、平均工资 $50,000 的企业，年缺勤成本约为 $4,500,000。

> "According to a 2008 Mercer survey of 465 companies, the total direct and indirect costs consume 9 percent of payroll."

缺勤并非在所有岗位都产生同等成本。Cascio & Boudreau 提出缺勤成本是否显著的判断条件：只有当岗位不允许员工自行设定工作时间、且该岗位具有"支点性"（pivotal）时——即他人需要代替缺勤员工的工作、因缺勤导致流程必须停止、或活动必须在特定时间进行但因缺勤而延误——缺勤才会产生显著的实际成本和机会成本。

## 核心逻辑/机制

### 缺勤成本逻辑框架

Cascio & Boudreau 提供了一个决策树逻辑来评估缺勤的财务影响（Figure 3-2）：

1. **岗位是否允许员工自行设定工作时间？** 是→缺勤不相关；否→继续
2. **岗位是否关键？** 否→成本不显著；是→产生四类成本
3. **成本是否可接受？** 是→缺勤减少项目可能不具成本效益；否→实施针对主要原因的干预

### 四类缺勤成本

> "Four categories of costs are associated with employee absenteeism."

| 成本类别 | 具体内容 |
|:---------|:---------|
| **缺勤者自身成本** | 病假工资支付、福利支出（短期/长期伤残保险） |
| **缺勤管理成本** | 主管处理运营问题的时间成本 |
| **替代员工成本** | 加班费、临时工费用 |
| **产出减损成本** | 机器停机、替代工人生效率降低、次品/返工增加、客户服务下降 |

### 缺勤原因分布

美国 2007 年 CCH 非计划缺勤调查显示五大原因：

> "In the United States, the leading cause of absenteeism is personal illness (35 percent), while 65 percent of absences are due to other reasons."

| 原因 | 占比 |
|:-----|:----:|
| 家庭相关问题 | 34% |
| 个人疾病 | 22% |
| 个人需求 | 18% |
| 压力 | 13% |
| 权利心态（Entitlement Mentality） | 13% |

## 关键引用

> "total direct and indirect costs consume 9 percent of payroll... a 1,000-employee company... $4.5 million, or about $4,500 per employee"
> (Cascio & Boudreau, Investing in People 2e, Chapter 3, p.53)

> "Across all companies, £13.2 billion ($19.8 billion) was paid out... average cost of sickness was £517 per employee ($775)... total days lost... are 172 million, of which 21 million are thought to be nongenuine"
> (Cascio & Boudreau, Investing in People 2e, Chapter 3, UK CBI/Pfizer 2008 data)

## 关联案例

### 医疗诊所后备儿童托管案例

一家大型多专科医疗诊所发现缺勤主因是员工无法找到紧急儿童护理，因此提供后备儿童托管设施。使用该服务的员工缺勤率比未使用者低 70%。

### 非营利医院正向激励案例

一家 3,000 名员工的医院对 164 名员工实施正向激励：可将最多 24 小时未用病假转换为额外工资或假期。三年间实验组缺勤减少 32%，净成本节省 $5,822/年，ROI 11.75%。

详见 [[wiki/playbooks/absenteeism-cost-calculation.md]] 中的 Presto Electric 缺勤成本计算示例。

## 实践含义

1. **先评估缺勤的"支点性"再投入**：并非所有缺勤都值得投资减少。HR 从业者应使用 Cascio & Boudreau 的决策树逻辑，识别那些缺勤变化直接影响经济成功和战略成功的岗位，将资源集中投入。

2. **使用完全负担成本法而非仅追踪直接成本**：大多数组织的缺勤成本被严重低估。使用 12 步计算法（详见 playbook）量化替代员工成本、管理时间和产出减损，建立完整的成本基线后再评估干预方案。

3. **区分缺勤原因选择干预策略**：家庭相关问题（34%）和个人疾病（22%）占缺勤的一半以上。对于家庭相关缺勤，后备儿童托管和弹性工作安排更有效；对于疾病相关缺勤，健康促进项目更有效；对于权利心态缺勤，PTO 银行制度和正向激励更有效。

## 常见误区

1. **误区：所有缺勤都是需要消除的问题**。澄清：Cascio & Boudreau 明确指出某些缺勤是不可避免且合理的（如真实疾病）。目标不是零缺勤，而是将缺勤成本降低到可接受水平。完全消除缺勤的边际收益可能远低于边际成本。

2. **误区：缺勤成本 = 病假工资支出**。澄清：病假工资仅是四类成本之一。替代员工成本（加班费/临时工）、管理时间成本和产出减损成本往往更大，但更难追踪。仅追踪直接支出会严重低估缺勤问题。

3. **误区：PTO（带薪休假银行）一定能减少缺勤**。澄清：PTO 虽然将病假、假期和假日整合为一个"银行"供员工自由支配，从而减少"用掉否则浪费"的心态驱动缺勤，但其效果取决于组织文化——如果管理者不支持使用 PTO，员工仍可能带着压力出勤（presenteeism）。

## 关联概念

- [[wiki/concepts/presenteeism.md]] — 出勤主义：员工带病/带问题出勤但生产力显著下降，其成本可能超过缺勤本身。与缺勤构成"出勤-缺勤"二极维度
- [[wiki/concepts/turnover-analytics.md]] — 离职分析：缺勤常是离职的前兆行为，二者共享逻辑框架
- [[wiki/concepts/benefits.md]] — 福利体系：缺勤成本与福利设计（如病假政策、健康保险）直接相关
- [[wiki/concepts/people-analytics.md]] — 人员分析：缺勤分析是 HR 分析从计数（Counting）升级到洞察（Insight）的典型应用场景

## 关联框架

- [[wiki/frameworks/lamp-framework.md]] — LAMP 框架：Ch3 缺勤成本分析展示了 Logic→Analytics→Measures→Process 的完整应用
- [[wiki/frameworks/utility-analysis.md]] — 效用分析：缺勤减少项目的 ROI 评估可纳入效用分析框架

## 参考文献
- Cascio & Boudreau (2011): Chapter 3
