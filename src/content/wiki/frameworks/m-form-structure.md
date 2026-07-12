---
type: framework
title: M-form 多部门结构 (Multidivisional Structure)
aliases:
  - M-form Structure
  - 多部门结构
  - Multidivisional Structure
description: 为多元化企业设计的组织架构——通过将不同管理职责委派给不同个体和群体来建立制衡机制,增加企业以符合权益持有人利益方式管理的概率
domains:
  - strategy
  - organizational-design
  - corporate-governance
tags:
  - organizational-structure
  - M-form
  - corporate-governance
  - diversification
  - Barney
sources:
  - "Barney, J.B. & Hesterly, W.S. (2012). Strategic Management and Competitive Advantage (4e). Pearson. Ch8."
source_lines: [12400, 13888]
status: draft
created: 2026-07-05
updated: 2026-07-05
prerequisites:
  - "agency-theory-barney"
leads_to: []
related_concepts:
  - "[[wiki/concepts/agency-theory-barney.md]]"
  - "[[wiki/concepts/economies-of-scope.md]]"
related_frameworks:
  - "[[wiki/frameworks/rbv-framework.md]]"
---
# M-form 多部门结构 (Multidivisional Structure)

## 书中定义(原文)

M-form 结构是多元化企业的标准组织形式——通过将业务划分为半自治的部门（每个部门有完整的职能体系），在分权运营和中央监督之间建立制衡，以确保企业以符合权益持有人利益的方式管理。

## 框架全景

```mermaid
graph TD
    BOD[Board of Directors 董事会] --> CEO[Senior Executive 高级执行官]
    II[Institutional Investors 机构投资者] -.->|监督| BOD
    CEO --> CS[Corporate Staff 公司参谋]
    CEO --> DGM1[Division GM 部门总经理]
    CEO --> DGM2[Division GM 部门总经理]
    CEO --> SAM[Shared Activity Managers 共享活动经理]
    DGM1 --> FM1[Functional Managers]
    DGM2 --> FM2[Functional Managers]
```

## 核心构成要素

### 1. 董事会 (Board of Directors)

监督企业决策是否与外部权益持有人利益一致。通常由 10-15 名来自高层管理和外部的个人组成。研究显示主要由外部董事组成的董事会在监督经济绩效方面更有效，更倾向于在绩效不佳时解雇 CEO。CEO 和董事长角色在复杂环境中应分离。

### 2. 机构投资者 (Institutional Investors)

养老基金、共同基金等拥有大量且不断增长的权益份额，可利用投资影响力要求管理层以权益持有人利益行事。研究表明机构投资者并非过度短视——机构持股比例高导致出售在战略上无关的业务。

### 3. 高级执行官 (Senior Executive)

CEO/总裁有两项核心职责：战略制定（决定企业进入哪些业务、发现范围经济）和战略实施（解决公司参谋、部门总经理和共享活动经理之间的冲突）。

### 4. 公司参谋 (Corporate Staff)

向高级执行官提供内部和外部环境信息。关键挑战：保持独立于部门以确保信息准确（会计人员的实线汇报给公司），同时与部门合作以获取信息（虚线关系）。过度参与部门日常运营是主要失败模式——保持小规模公司参谋有助于应对。

### 5. 部门总经理 (Division General Manager)

拥有利润和损失责任。核心张力：必须为公司资本竞争（承诺高回报），同时与其他部门合作以利用范围经济。这一双重角色是 M-form 结构中最棘手的管理挑战。

### 6. 共享活动经理 (Shared Activity Managers)

支持多个部门的活动（如共享 R&D、共享分销）。传统上作为成本中心管理，以成本定价服务。一些企业将其转为利润中心，要求其在内部市场中竞争客户——风险是部门可能选择不使用共享活动，损害范围经济。

## 核心管理工具

### 部门绩效评估

| 方法 | 描述 | 局限 |
|:-----|:------|:------|
| 会计衡量 (ROA, ROS) | 与内部目标或行业平均比较 | 短期偏差、可被操纵 |
| 经济增加值 (EVA) | 调整后会计利润 − (WACC × 所用资本) | 在存在范围经济时无法完全消除模糊性 |

### 资本配置

零基预算 (Zero-Based Budgeting)：将所有资本请求从"最重要"到"最不重要"排序，只资助企业能负担的项目。避免历史预算的自动延续。

### 转移定价 (Transfer Pricing)

理论上最优转移价格 = 销售部门的机会成本。实践中因信息不对称而难以实现。常用方法包括交换自主、强制完全成本、市场价格、双重定价——各有缺陷。

## 适用条件

1. 企业经营多个不同的业务线
2. 业务之间存在潜在范围经济（否则 U-form 或纯粹控股公司更合适）
3. 管理团队有能力处理"竞争和合作"的双重张力

## 局限性

1. **范围经济的模糊性**：当存在范围经济时，不可能无歧义地评估单个部门的绩效。这使激励机制设计的复杂性显著增加。
2. **部门之间的冲突**：资本竞争和范围经济合作之间的张力是结构性的、无法完全消除的——只能管理。

## 支撑概念

- [[wiki/concepts/agency-theory-barney.md|Agency Theory]] — M-form 结构的理论基础
- [[wiki/concepts/economies-of-scope.md|Economies of Scope]] — 解释为什么业务单元需要同时竞争和合作

## 关联框架

- [[wiki/frameworks/rbv-framework.md|RBV/VRIO Framework]] — 组织维度（O）在 M-form 中体现为治理结构和激励设计

## 实践含义

M-form结构意味着HR从业者必须系统性地设计人力资源体系，以平衡部门自主运营与公司整体战略的一致性。首先，在招聘与领导力发展上，应优先选拔具备完整利润责任（P&L）管理经验的"部门总经理"候选人，同时培养高级执行官处理"双重张力"（分权运营与中央监督），可通过轮岗或跨部门项目增强其全局视角。其次，绩效管理与薪酬激励需与部门的会计衡量及EVA工具深度挂钩，但必须引入转移定价调整机制，防止部门间恶性竞争；推荐采用"公司绩效+部门绩效+共享协作"的三维度奖金池，确保范围经济的实现不受结构性冲突破坏。

在组织发展与员工关系方面，需围绕共享活动经理与部门间的协同建立正式协调渠道（如跨部门委员会），并设计冲突解决流程，避免"部门壁垒"侵蚀范围经济。针对资本配置等核心工具，HR还应支持零基预算的文化转型，为部门总经理提供预算编制与价值评估培训，同时推动公司参谋与业务单元之间的信息共享机制，强化人力资源在战略决策中的咨询角色。

总体而言，M-form将HR从单一职能执行者转化为组织架构设计师，必须围绕"分权-整合"矛盾制定人才、绩效与协作三大支柱策略，才能发挥多部门结构的成长潜力。

## 常见误区

- **误区：将部门自治误解为可以各自为政**：M-form 设计的精妙之处在于在分权与集权之间建立制衡——部门总经理拥有 P&L 责任，但同时必须为公司的资本竞争并与其他部门合作实现范围经济。如果 HR 在绩效设计上只衡量部门利润而不纳入跨部门协作指标，就会鼓励部门割据（silo behavior），蚕食范围经济。
- **误区：忽视公司参谋的角色冲突**：公司参谋需要保持独立以确保信息准确（实线向公司汇报），同时与部门合作以获取信息（虚线关系）。这个角色冲突如果管理不当，参谋要么沦为"警察"（部门不信任），要么被部门"俘虏"（信息失真）。HR 在组织设计时应明确参谋的汇报关系和职责边界，而非简单"配几个人做分析"。
- **误区：假设转移定价可以完全消除绩效评估的模糊性**：当存在范围经济时，任何转移定价方法（完全成本、市场价格、双重定价）都无法消除单个部门绩效评估的内在模糊性。HR 和财务部门若追求"完美的"转移定价公式来解决激励问题，最终只会陷入信息博弈。承认模糊性并设计多方位的评估体系（财务+战略+协作）才是更务实的路径。

## 参考文献
- Barney, J.B. & Hesterly, W.S. (2012). Strategic Management and Competitive Advantage (4e). Pearson. Ch8.
