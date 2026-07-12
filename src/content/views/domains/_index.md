---
type: index
title: Domain 候选清单 — 数据驱动域发现结果
description: Phase 1 输出——从 1,536 张 wiki 卡片的 domains 字段自然聚类中发现的 16 个候选域
created: 2026-07-06
updated: 2026-07-09
---

# Domain 候选清单

## 发现方法

对 `wiki/concepts/`（949 卡）、`wiki/frameworks/`（188 卡）、`wiki/playbooks/`（58 卡）、`wiki/metrics/`（28 卡）、`wiki/templates/`（30 卡）共计 **1,253 张卡片**的 `domains` YAML 字段进行全量扫描，提取 156 个唯一域标签。

**聚类策略**：

- **认知聚类**：按业务认知领域分组（如绩效与薪酬在 HR 实践中通常归为一域）
- **频率加权**：高频标签（≥20 次）为核心锚点，中频（5–19）为子域候选，低频（<5）为标签噪声
- **共现验证**：使用 1,120 张有域标签卡片的共现矩阵验证聚类合理性（如 `HR` × `OB` 共现 68 次，确认不分家）

## 候选总览

| # | 候选域 ID | 标题 | 覆盖卡片 | 核心标签 | 子域候选 | 状态 |
|:-:|:----------|:-----|:--------:|:---------|:---------|:-----|
| 1 | `psychology-foundation` | 心理学基础 | 421 | psychology, OB, motivation, behavioral-economics, neuroscience, cognitive-psychology, developmental-psychology | motivation, behavioral-economics, developmental-psychology, neuroscience, cognitive-psychology | 强烈 |
| 2 | `organizational-culture` | 组织文化 | 319 | culture, culture-change, employee-relations, employee-experience | culture-change, employee-relations | 强烈 |
| 3 | `leadership` | 领导力与团队 | 254 | leadership, leadership-teams, team-dynamics, team | leadership-teams, team-dynamics | 强烈 |
| 4 | `strategic-hrm` | 战略人力资源管理 | 251 | strategy, international-hrm, global, cross-cultural, strategic-hr | international-hrm, global-hr, cross-cultural | 强烈 |
| 5 | `hrm-foundation` | HRM 基础 | 215 | HR, hrm-foundation, management, hrm, hr-function | — | 强烈 |
| 6 | `performance-compensation` | 绩效与薪酬 | 175 | performance, performance-management, compensation, benefits | performance-management, compensation, benefits | 强烈 |
| 7 | `organization-development` | 组织发展 | 172 | organization-development, OD, organizational-design | organizational-design | 强烈 |
| **8** | **`change-management`** | **变革管理** | **~120** | **change-management, organizational-change, culture-change, change-leadership** | **—** | **✅ 2026-07-07 已独立** |
| 9 | `training-development` | 培训与发展 | 138 | training-development, learning, coaching, talent-development | coaching, talent-development, organizational-learning | 强烈 |
| 10 | `hr-analytics` | HR 分析学 | 134 | hr-analytics, hranalytics, research-methodology, measurement | research-methodology, measurement | 强烈 |
| 11 | `talent-acquisition` | 人才获取与配置 | 131 | talent, recruitment, selection, workforce-planning, talent-management | recruitment, selection, workforce-planning | 强烈 |
| 12 | `decision-making` | 决策与问题解决 | 64 | decision-making, problem-solving, creativity, systems-thinking | problem-solving, finance | 候选 |
| 13 | `employee-relations` | 员工关系 | 57 | employee-relations, employee-experience, employee-engagement | employee-experience, labor-relations | 候选 |
| 14 | `wellbeing` | 员工健康与福祉 | 51 | wellbeing, occupational-health, stress-management, safety, work-life | stress-management, occupational-health, work-life | 候选 |
| 15 | `legal-ethics` | 法律与伦理 | 46 | legal, ethics, risk-management | risk-management | 候选 |
| 16 | `hr-compliance` | 人力资源合规 | 50 | compliance, data-privacy, risk-management, safety | risk-management | 候选 |
| 16 | `communication` | 沟通与协作 | 19 | communication, collaboration, conflict, negotiation, feedback | conflict-resolution | 边界 |

## 覆盖统计

```mermaid
graph LR
    subgraph "强烈 (≥100)"
        PSY[心理学基础<br/>421]
        CUL[组织文化<br/>319]
        LDR[领导力<br/>254]
        STR[战略HRM<br/>251]
        HRF[HRM基础<br/>215]
        PRF[绩效与薪酬<br/>175]
        OD[组织发展<br/>172]
        CM[变革管理<br/>~120]
        TND[培训发展<br/>138]
        HRA[HR分析学<br/>134]
        TAL[人才获取<br/>131]
    end
    subgraph "候选 (30-99)"
        DMD[决策<br/>64]
        ER[员工关系<br/>57]
        WEL[健康福祉<br/>51]
        LEG[法律合规<br/>46]
    end
    subgraph "边界 (<30)"
        COM[沟通协作<br/>19]
    end
```

## 认知关联图

```mermaid
graph LR
    PSY[心理学基础] --> LDR[领导力]
    PSY --> HRF[HRM基础]
    PSY --> CUL[组织文化]
    PSY --> DMD[决策]
    PSY --> WEL[健康福祉]
    HRF --> TAL[人才获取]
    HRF --> PRF[绩效薪酬]
    HRF --> TND[培训发展]
    HRF --> HRA[分析学]
    STR[战略HRM] --> HRF
    STR --> CUL
    CUL --> OD[组织发展]
    CUL --> ER[员工关系]
    CUL --> CM[变革管理]
    OD --> CM
    OD --> LDR
    CM --> LDR
    CM --> ER
    PRF --> TAL
    PRF --> HRA
    TND --> HRA
    LEG[法律合规] -.-> ER
    LEG -.-> HRF
    COM[沟通协作] -.-> LDR
    COM -.-> OD

    style PSY fill:#e1f5fe
    style STR fill:#e3f2fd
    style HRF fill:#f3e5f5
    style CUL fill:#fff3e0
    style OD fill:#fce4ec
    style CM fill:#ffccbc
    style LDR fill:#f1f8e9
    style PRF fill:#e8f5e9
    style TND fill:#f9fbe7
    style TAL fill:#fbe9e7
    style HRA fill:#e0f2f1
    style DMD fill:#f3e5f5
    style ER fill:#fff8e1
    style WEL fill:#e8eaf6
    style LEG fill:#efebe9
    style COM fill:#eceff1
```

## 域/子域/Tag 三层结构

| 维度 | Domain（本清单） | Sub-domain（`domain_contained_by`） | Tag（`domains` 字段） |
|:-----|:-----------------|:-------------------------------------|:----------------------|
| 独立认知路径？ | ✅ 有 | ✅ 有（继承父域上层逻辑） | ❌ 无 |
| 能独立为 View？ | ✅ | ✅（成熟后） | ❌ |
| 创建条件 | 自然聚类≥30 卡 | 父域太大 + 子话题有独立认知路径 | 单概念/框架 |
| 文件状态 | 本文 + 各 `{slug}.md` | 嵌入父域文件（`domain_contained_by`） | 仅 wiki 卡片 YAML |

## 未聚类的低频标签

以下 98 个标签因出现 <5 次暂未归入任何候选域，视为标签噪声。其中部分（如 `DEI`、`talent-management`、`feedback`）已由候选域覆盖。

> `analytics` · `assessment` · `certification` · `change` · `clinical` · `clinical-psychology` · `collaboration` · `competitive-advantage` · `compliance` · `conflict-resolution` · `consultancy` · `corporate-strategy` · `costing` · `creativity` · `cross-cultural management` · `DEI` · `development` · `diagnostics` · `diversity-inclusion` · `economics` · `emotions` · `entrepreneurship` · `feedback` · `forensic` · `governance` · `habit-formation` · `health-and-wellness` · `hr-development` · `industry-analysis` · `individual-differences` · `innovation` · `international-business` · `job-design` · `knowledge-management` · `L&D` · `leadership-development` · `marketing` · `metrics` · `negotiation` · `operations` · `organizational-learning` · `personal-development` · `personality` · `philosophy` · `planning` · `positive-psychology` · `productivity` · `project-management` · `psychoanalysis` · `resources` · `self-management` · `self-regulation` · `social-science` · `social-psychology` · `stress` · `sustainability` · `talent-acquisition` · `talent-management` · `team-effectiveness` · `technology` · `theory-history` · `time-management` · `transaction-cost-economics` · `vertical-integration` · `volition` · `well-being` · `work-design` · `work-life` · etc.

## 初始化工作流

| 步骤 | 状态 | 阶段 |
|:-----|:----:|:----:|
| 1. 域发现（扫描→聚类→候选清单）| ✅ | Phase 1 |
| 2. 首批 Domain 文件（按认知路径构造）| ✅ | Phase 1 |
| 3. views_related 关联（每域 9-12 条 cross-ref）| ✅ | Phase 2 |
| 4. 子域评估（无子域满足 50+ 卡独立条件，保持扁平）| ✅ | Phase 2 |
| 5. 标签标准化（hranalytics→hr-analytics, 23 文件替换）| ✅ | Phase 2 |
| 6. Topic 视图（AI + OB + 人才生命周期 + 循证 HR + 文化转型）| ✅ | Phase 2 |
| 7. 目录框架（paths/decisions/actions + _index.md）| ✅ | Phase 2 |
| 8. Path / Decision / Action 视图具体建设 | 🔲 | Phase 3 |
| 9. Domain 去重清理（psychology→合并至psychology-foundation, talent→转path, PC→转topic, OB→合并ob-psychology）| ✅ | Phase 2 |
