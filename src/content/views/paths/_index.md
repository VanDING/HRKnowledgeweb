---
type: index
title: 学习路径门户
description: 为 9 类目标用户提供分阶段的系统性成长路线
---

# 学习路径门户

## 定位

学习路径按**学习顺序**组织 wiki 卡片——为不同角色的 HR 从业者提供从入门到进阶的定向学习路线。**每条路径**包含 4-5 个阶段、混合概念/框架/流程/指标/模板卡片、以关键里程碑作为阶段性检验标准。

## 路径一览

| 路径 | 目标角色 | 级别 | 时长 | 阶段 | 卡数 | 前置条件 |
|:-----|:---------|:----:|:----:|:----:|:----:|:---------|
| [[views/paths/hr-foundation.md\|HR 通识基座]] | HR 新人 / 转行者 | beginner | 3-4月 | 4 | ~30 | 无 |
| [[views/paths/hrbp-growth.md\|HRBP 成长路径]] | HR 专员→HRBP | intermediate | 6-8月 | 5 | ~38 | 3年HR经验 + 通识基座 |
| [[views/paths/compensation-benefits.md\|C&B 专业路径]] | C&B 专员/分析师 | intermediate | 5-7月 | 5 | ~36 | 通识基座 + 数据处理基础 |
| [[views/paths/od-practice.md\|OD 实践路径]] | OD 实践者/专家 | advanced | 8-12月 | 5 | ~39 | 5年HR经验 + HRBP路径 |
| [[views/paths/leadership-development.md\|领导力发展路径]] | 中层管理者 | intermediate | 6-9月 | 5 | ~38 | 1年管理经验 |
| [[views/paths/hr-analytics-path.md\|HR 数据分析专项]] 🆕 | HR 数据分析师 / People Analytics 负责人 | intermediate | 5-7月 | 5 | ~40 | 通识基座 + 统计基础 |
| [[views/paths/learning-development-path.md\|T&D / L&D 专业路径]] 🆕 | L&D 专员 / 培训经理 | intermediate | 4-6月 | 5 | ~39 | 通识基座 + 3年HR经验 |
| [[views/paths/ai-hr-transformation-path.md\|AI+HR 转型路径]] 🆕 | HR 数字化负责人 | intermediate | 3-4月 | 4 | ~28 | 通识基座 + 5年经验 + 技术认知 |
| [[views/paths/labor-relations-legal-path.md\|劳动关系与法务路径]] 🆕 | 员工关系专员 / HR 法务 | intermediate | 5-7月 | 5 | ~42 | 通识基座 + 3年HR经验 |

## 依赖关系图

```mermaid
graph TD
    HRF[HR 通识基座<br/>beginner] --> HRBP[HRBP 成长路径<br/>intermediate]
    HRF --> CB[C&B 专业路径<br/>intermediate]
    HRBP --> OD[OD 实践路径<br/>advanced]
    HRF --> LD[领导力发展路径<br/>intermediate]
    HRF --> HA[HR 数据分析专项<br/>intermediate]
    HRF --> TD[T&D / L&D 专业路径<br/>intermediate]
    HRF --> LL[劳动关系与法务路径<br/>intermediate]
    HA -.-> AI[AI+HR 转型路径<br/>intermediate]
    HRF -.-> AI

    style HRF fill:#e8f5e9
    style HRBP fill:#fff3e0
    style CB fill:#e3f2fd
    style OD fill:#fce4ec
    style LD fill:#f3e5f5
    style HA fill:#e1f5fe
    style TD fill:#f1f8e9
    style AI fill:#fce4ec
    style LL fill:#fff8e1
```

## 能力覆盖网格

| 能力域 | HR通识 | HRBP | C&B | OD | 领导力 | HR分析 | T&D/L&D | AI+HR | 劳法务 |
|:-------|:------:|:----:|:---:|:--:|:------:|:------:|:-------:|:-----:|:------:|
| **HR 基础认知** | ●●● | ○ | ●● | ○ | ○ | ● | ● | ● | ●● |
| **战略思维** | ○ | ●●● | ● | ●● | ● | ●● | ○ | ●●● | ○ |
| **数据分析** | ● | ●●● | ●● | ●● | ○ | ●●● | ● | ●●● | ● |
| **绩效管理** | ●● | ●● | ●●● | ● | ●● | ●● | ● | ●● | ○ |
| **薪酬设计** | ● | ○ | ●●● | ○ | ○ | ● | ○ | ○ | ●● |
| **培训发展** | ●● | ●● | ○ | ○ | ○ | ○ | ●●● | ●● | ○ |
| **组织诊断** | ○ | ●● | ○ | ●●● | ○ | ● | ○ | ○ | ○ |
| **变革管理** | ○ | ●● | ○ | ●●● | ● | ○ | ○ | ●● | ○ |
| **文化塑造** | ○ | ●●● | ○ | ●●● | ● | ○ | ●● | ● | ○ |
| **沟通影响** | ○ | ●● | ○ | ● | ●●● | ● | ● | ○ | ●●● |
| **激励驱动** | ● | ●● | ●● | ● | ●●● | ○ | ● | ○ | ○ |
| **团队建设** | ○ | ● | ○ | ●● | ●●● | ○ | ● | ○ | ○ |
| **法律合规** | ● | ●● | ○ | ○ | ○ | ● | ○ | ●● | ●●● |
| **持续发展** | ○ | ● | ○ | ● | ●●● | ○ | ●● | ● | ○ |

> ●●● = 核心能力 | ●● = 重要覆盖 | ● = 基本覆盖 | ○ = 非重点

## 推荐选择指南

| 如果你的现状是... | 推荐路径 |
|:-----------------|:---------|
| 刚入行或转行 HR | [[views/paths/hr-foundation.md\|HR 通识基座]] |
| 想从职能走向业务 | [[views/paths/hrbp-growth.md\|HRBP 成长路径]] |
| 已是 C&B 专员 | [[views/paths/compensation-benefits.md\|C&B 专业路径]] |
| 具有数据分析偏好 | [[views/paths/hr-analytics-path.md\|HR 数据分析专项]] 🆕 |
| 专注培训与人才发展 | [[views/paths/learning-development-path.md\|T&D / L&D 专业路径]] 🆕 |
| 推动 HR 数字化转型 | [[views/paths/ai-hr-transformation-path.md\|AI+HR 转型路径]] 🆕 |
| 专注员工关系与法务 | [[views/paths/labor-relations-legal-path.md\|劳动关系与法务路径]] 🆕 |
| 已具备 HRBP 能力 | [[views/paths/od-practice.md\|OD 实践路径]] |
| 已是团队管理者 | [[views/paths/leadership-development.md\|领导力发展路径]] |

## 使用说明

1. 每条路径由 4-5 个阶段组成，建议按顺序学习
2. 每个阶段包含概念卡、框架卡、流程卡、指标卡和模板卡的组合
3. 每阶段末有关键里程碑可作为检验标准
4. 路径末尾指向相关 Decision 和 Action 视图
5. ⚠️ 部分卡片标记 ⚠️ 表示该 wiki 卡尚未创建——可作为内容建设优先级参考
