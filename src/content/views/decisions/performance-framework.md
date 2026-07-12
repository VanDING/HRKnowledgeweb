---
type: view
view_type: decision
id: performance-framework-selection
title: "绩效管理框架选择"
description: "OKR vs KPI vs BSC vs MBO — 当组织需要引入或变革绩效管理框架时，如何在四种经典方案中做出选择"
decision_context: "组织在绩效管理改革或初创建体系时，面临四种经典框架的选择困境"
decision_target: "CHRO / HRVP / HRD / C&B 负责人"
views_related:
  "views/domains/performance-compensation.md": "核心域——绩效管理是此域的中心能力"
  "views/domains/strategic-hrm.md": "框架选择需要与战略对齐"
  "views/domains/organizational-culture.md": "不同文化类型对框架有不同适配性"
  "views/domains/change-management.md": "框架切换本身需要变革管理"
  "views/paths/compensation-benefits.md": "C&B 路径第 4 阶段涉及绩效管理"
  "views/actions/performance-review-process.md": "框架选定后的执行任务"
wiki_related:
  - "wiki/concepts/performance-management.md"
  - "wiki/concepts/strategic-performance-management.md"
  - "wiki/frameworks/mbo.md"
  - "wiki/frameworks/okr.md"
  - "wiki/frameworks/balanced-scorecard.md"
  - "wiki/frameworks/okr.md"
  - "wiki/playbooks/performance-review-process.md"
  - "wiki/playbooks/okr-cycle.md"
  - "wiki/templates/okr-template.md"
  - "wiki/templates/balanced-scorecard-template.md"
  - "wiki/templates/performance-appraisal-form.md"
created: 2026-07-07
updated: 2026-07-07
status: draft
---

# 绩效管理框架选择

## 决策背景

> 组织发展到一定规模后，"用什么方法管理绩效"会成为无法回避的选择。更常见的是在成长过程中，原有方法逐渐失灵——创业者的一对一沟通不够用了，年度 KPI 考核僵化了，OKR 推行失败了。

这个选择没有标准答案——关键在于框架与组织的**匹配度**。

## 方案速览

| 维度 | MBO (目标管理) | KPI (关键绩效指标) | BSC (平衡计分卡) | OKR (目标与关键成果) |
|:-----|:---------------|:-------------------|:-----------------|:---------------------|
| **核心逻辑** | 上下级共同设定目标 | 基于可控指标的量化考核 | 四个维度的战略地图 | 公开透明的挑战目标 |
| **典型用户** | 管理者 + 员工 | 管理层 + HR | 高管 + 战略部门 | 全员（偏技术/创新团队）|
| **周期** | 年度/半年度 | 月度/季度 | 年度/季度 | 季度/双周跟踪 |
| **考核关联** | 强（目标达成 = 绩效） | 强（指标达成 = 绩效） | 中（战略落地 = 长期成功） | 弱（OKR 不直接关联薪酬）|
| **复杂度** | 低 | 中 | 高 | 中 |
| **最佳应用** | 成熟稳定业务 | 运营驱动业务 | 多元化集团 | 创新型/知识型团队 |
| **关键风险** | 目标博弈 | 指标僵化 | 过于复杂难以执行 | 与绩效考核脱节 |

## 判断框架

### 第一步：诊断组织特征

```mermaid
graph TD
    A{组织业务特征} -->|稳定可预测| B[MBO 或 KPI]
    A -->|快速增长/变化| C[OKR]
    A -->|复杂多元化| D[BSC]
    
    B --> E{目标可量化?}
    E -->|是| F[KPI]
    E -->|否| G[MBO]
    
    C --> H{与薪酬挂钩?}
    H -->|是| I[需设计配套机制]
    H -->|否| J[标准 OKR 模式]
    
    D --> K{执行力?}
    K -->|强| L[BSC 落地]
    K -->|弱| M[简化版 BSC]
    
    style A fill:#fff3e0
    style F fill:#e8f5e9
    style G fill:#e8f5e9
    style J fill:#e8f5e9
    style L fill:#e8f5e9
```

### 第二步：评估组织就绪度

| 条件 | 适合 OKR | 适合 KPI | 适合 MBO | 适合 BSC |
|:-----|:---------|:---------|:---------|:---------|
| **文化类型** | 开放/透明 | 控制/效率 | 协作/关系 | 战略/数据 |
| **管理者能力** | 需要强的教练式领导 | 需要强的监督与执行 | 需要强的沟通与共识 | 需要强的战略分解 |
| **数据基础** | 中等 | 强 | 弱 | 很强 |
| **变化频率** | 高频 | 低频 | 中频 | 低频 |

### 第三步：避免常见误区

| 误区 | 现实 |
|:-----|:------|
| "OKR 和 KPI 可以二选一" | 两者并非互斥——许多优秀组织同时使用（KPI 作为健康度指标，OKR 作为突破性目标）|
| "OKR 不适合中国公司" | 华为、字节、百度、京东等已有长期成功实践 |
| "BSC 过时了" | BSC 仍是多元化集团最有效的战略执行工具，但需要简化 |
| "KPI 是最好的考核工具" | KPI 适合运营性工作，不适合创造性/探索性工作 |

## 推荐与落地

### 按组织阶段推荐

| 组织阶段 | 推荐方案 |
|:---------|:---------|
| 初创期（<50人） | 非正式 MBO + 一对一沟通 |
| 成长期（50-500人） | OKR（目标对齐）+ KPI（健康度指标）|
| 成熟期（500-5000人） | BSC（战略级）+ KPI（运营级）|
| 大型集团（>5000人） | BSC 分解至各业务单元 + 各单元内 OKR/KPI |

### 下一步行动

- 框架选定 → [[views/actions/performance-review-process.md|绩效评估执行流程]]
- 从 KPI 切换到 OKR → 参考 [[wiki/playbooks/okr-cycle.md|OKR 周期流程]]
- 框架切换中的变革管理 → [[wiki/frameworks/kotter-8-step-change-model.md|Kotter 变革八步]]
- 绩效管理与其他模块的整合 → [[views/domains/performance-compensation.md|绩效与薪酬域]]
