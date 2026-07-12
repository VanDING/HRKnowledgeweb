---
type: framework
title: HRM 价值链 (HR Value Chain)
aliases:
  - HRM 价值链
  - HR Value Chain
description: Dessler 全书隐含的逻辑主线——将战略规划转化为人才结果和业务结果的完整链条
domains:
  - hrm-foundation
  - strategy
tags:
  - 价值链
  - 核心框架
  - 逻辑链条
sources:
  - "Dessler, HRM 16e, 全书"
  - "Becker, Huselid & Ulrich, The HR Scorecard, Ch1"
  - "Kaplan & Norton, Strategy Maps, 2004"
has_failure_modes: true
status: draft
created: 2026-07-03
updated: 2026-07-03
related_concepts:
  - [[wiki/concepts/compensation.md]]
  - [[wiki/concepts/employee-relations.md]]
  - [[wiki/concepts/hrm-functions.md]]
  - [[wiki/concepts/human-resource-management.md]]
  - [[wiki/concepts/international-hrm.md]]
  - [[wiki/concepts/job-analysis.md]]
  - [[wiki/concepts/job-description.md]]
  - [[wiki/concepts/performance-management.md]]
  - [[wiki/concepts/recruiting.md]]
  - [[wiki/concepts/selection.md]]
  - [[wiki/concepts/small-business-hrm.md]]
  - [[wiki/concepts/strategic-hrm.md]]
  - [[wiki/concepts/talent-management.md]]
  - [[wiki/concepts/training-and-development.md]]
related_frameworks:
  - "[[wiki/frameworks/hr-scorecard.md]]"
  - "[[wiki/frameworks/kirkpatrick-model.md]]"
  - [[wiki/frameworks/strategy-map.md]]
---

# HRM 价值链 (HR Value Chain)

## 框架定位

HRM 价值链描述人力资源管理各职能之间的逻辑衔接关系，是 Dessler《人力资源管理》全书组织各章节的底层逻辑。它展示了从战略规划到员工关系的完整递进链条。

## 核心链条

```
┌──────────┐   ┌──────────┐   ┌──────────┐   ┌──────────┐   ┌──────────┐
│ 战略规划  │ → │ 工作分析 │ → │ 人力规划 │ → │  招聘    │ → │  甄选    │
│  (Ch3)   │   │  (Ch4)   │   │  (Ch5)   │   │  (Ch5)   │   │ (Ch6-7)  │
└──────────┘   └──────────┘   └──────────┘   └──────────┘   └──────────┘
                                                                    ↓
┌──────────┐   ┌──────────┐   ┌──────────┐   ┌──────────┐   ┌──────────┐
│ 员工关系  │ ← │  薪酬    │ ← │ 绩效管理  │ ← │  培训    │ ← │          │
│(Ch14-18) │   │(Ch11-13) │   │  (Ch9)   │   │  (Ch8)   │   │          │
└──────────┘   └──────────┘   └──────────┘   └──────────┘   └──────────┘
```

### 关键依赖关系

| 前置输出 | 后置输入 | 关系说明 |
|---------|---------|---------|
| 战略规划 (Ch3) → | 工作分析 (Ch4) | 战略决定需要什么样的人才 |
| 工作分析 (Ch4) → | 招聘 (Ch5) | JD/JS 是招聘标准的基础 |
| 工作分析 (Ch4) → | 培训 (Ch8) | 工作规范决定培训需求 |
| 工作分析 (Ch4) → | 薪酬 (Ch11) | 职位评价依赖工作分析 |
| 招聘 (Ch5) → | 甄选 (Ch6-7) | 候选人池 → 筛选 |
| 甄选 (Ch6-7) → | 培训 (Ch8) | 新员工需要入职培训 |
| 培训 (Ch8) → | 绩效管理 (Ch9) | 经过培训才能有效评估 |
| 绩效管理 (Ch9) → | 绩效薪酬 (Ch12) | 评估结果决定浮动薪酬 |
| 绩效管理 (Ch9) → | 职业发展 (Ch10) | 评估结果指导发展计划 |
| 薪酬 (Ch11-13) → | 员工关系 (Ch14) | 公平薪酬是良好关系的基础 |

## 横向支撑层

在核心链条之外，以下模块提供横向支撑：

```
法律环境 (Ch2) ────────────→ 所有环节的合规约束
员工关系 (Ch14) ───────────→ 贯穿所有环节的关系基础
安全健康 (Ch16) ───────────→ 保障层
全球HRM (Ch17) ────────────→ 扩展层（各环节的全球化视角）
中小企业HRM (Ch18) ────────→ 应用层（各环节的小型化视角）
```

## 与其他框架的关系

- **HR 计分卡** — 将本链条中的各环节转化为可衡量的指标
- **战略地图** — 将本链条中的"学习与成长"维度具体化为 HR 实践
- **人才管理流程** — 本链条的"获取-发展-保留"子集

## 位置编码

本框架定义了 `position_in_chain` 字段的标准位置值：

| 编码 | 位置 | 对应章节 |
|------|------|---------|
| 总论 | 全书背景与框架 | Ch1-Ch3 |
| 起点：规划层 | 战略与工作分析 | Ch3-Ch4 |
| 环节1：吸引 | 招聘 | Ch5 |
| 环节2：筛选 | 甄选与面试 | Ch6-Ch7 |
| 环节3：融入与赋能 | 培训与发展 | Ch8 |
| 环节4：评估 | 绩效管理 | Ch9 |
| 环节5：发展 | 职业发展 | Ch10 |
| 环节6a：激励(固定) | 基本薪酬 | Ch11 |
| 环节6b：激励(浮动) | 绩效薪酬 | Ch12 |
| 环节6c：激励(非货币) | 福利 | Ch13 |
| 横向支撑层 | 员工关系/安全 | Ch14-Ch16 |
| 扩展层 | 全球化/中小企业 | Ch17-Ch18 |

## 适用条件
- 适用于理解 HR 各职能之间的逻辑关联
- 适用于评估组织的 HR 体系完整性（是否有断点）
- 适用于跨书概念定位（相同环节的概念可对比融合）

## 战略地图因果链的补充视角（Kaplan & Norton）

Kaplan & Norton 的**战略地图**提供了另一种价值链逻辑——从**无形资本→内部流程→客户价值→财务结果**：

```
Dessler 链: 战略目标 → 人才需求 → HR活动 → 员工能力 → 行为结果 → 组织绩效

Kaplan 链: 学习成长(人力/信息/组织资本) → 内部流程(运营/客户管理/创新/法规) → 客户价值主张 → 财务结果
```

| 维度 | Dessler/Armstrong HCM 链 | Kaplan Strategy Map |
|:-----|:----------------------|:--------------------|
| **起点** | 战略规划 | 使命→愿景→战略 |
| **中间层** | HR 活动→员工行为 | 无形资本→内部流程→客户 |
| **终点** | 组织绩效(财务+市场) | 财务(收入增长+生产率) |
| **因果逻辑** | 线性单链 | 四维多因果链 |
| **HR 角色** | 被动执行者 | 主动无形资本配置者 |
| **测量重点** | HR 活动产出 | 准备度(人力/信息/组织) |

> "Aligning objectives in these four perspectives is the key to value creation and, hence, to a focused and internally consistent strategy."
> —Kaplan & Norton, Strategy Maps, Ch2

## 常见失败模式

### 失败模式一：将价值链的线性序列理解为严格的时间顺序

- **表现**：认为必须先做完上一步才能做下一步，如须完成招聘才能启动培训、完成绩效评估才能调整薪酬
- **后果**：价值链各环节在实践中是迭代而非串行的——绩效管理的结果可能反过来促使工作分析更新；招聘过程中的市场反馈可能反过来影响人力规划。线性模型是分析工具，不是操作流程
- **避免方法**：将线性模型理解为分析框架而非操作手册；建立跨环节的反馈循环
- **来源**：Dessler, HRM 16e, 全书

### 失败模式二：忽视横向支撑层对核心链条的调节作用

- **表现**：将法律合规、劳动关系、安全健康视为"后台事务"，仅在出问题后才关注
- **后果**：不合规的招聘可直接导致歧视诉讼；不公平的薪酬可以直接破坏整个价值链的产出
- **避免方法**：将法律与员工关系视为贯穿所有核心环节的调节变量，而非独立的"后台"事务
- **来源**：Dessler, HRM 16e, Ch2, Ch14-16

### 失败模式三：将价值链各环节割裂给不同团队独立管理

- **表现**：招聘团队不为培训团队的产出负责；薪酬团队不理解绩效管理的评估逻辑；各环节之间缺乏信息共享
- **后果**：价值链出现衔接断裂——招聘标准与培训需求脱节，绩效结果与薪酬设计不匹配
- **避免方法**：建立跨环节的协同机制和相互依赖的绩效指标；使用人才管理软件确保各环节使用统一的胜任力画像
- **来源**：Dessler, HRM 16e, Ch4

## 学派分歧

### Dessler 的线性链条视角

Dessler（HRM 16e）全书的底层逻辑是一个从战略规划到员工关系的线性递进链条。HRM 价值链将 HR 各职能视为前后衔接的线性环节，强调前置环节的输出是后续环节的输入。

### Kaplan & Norton 的四维因果链视角

Kaplan & Norton（Strategy Maps, 2004）的战略地图提供了另一种价值链逻辑——从无形资本→内部流程→客户价值→财务结果的四维多因果链。与 Dessler 的线性单链不同，战略地图强调四个视角的协调一致是价值创造的关键。

## 关联案例

暂无（本融合卡暂无直接关联案例）

## 常见误区

（暂无常见误区内容，待补充）

## 参考文献
- Dessler, G. (2020). Human Resource Management (16e). Pearson.
- Kaplan, R.S. & Norton, D.P. (2004). Strategy Maps. HBS Press.

## 连接
- [[wiki/concepts/human-resource-management.md|Human Resource Management]]
- [[wiki/concepts/international-hrm.md|International Hrm]]
- [[wiki/concepts/job-description.md|Job Description]]
- [[wiki/concepts/small-business-hrm.md|Small Business Hrm]]
- [[wiki/concepts/talent-management.md|Talent Management]]
- [[wiki/concepts/training-and-development.md|Training And Development]]
- [[wiki/frameworks/strategy-map.md|Strategy Map]]

## 实践含义

人力资源管理价值链模型揭示了HR各职能并非孤立运作，而是前后衔接、逐层传递的战略执行链条。对HR从业者而言，首要启示是必须建立"端到端"的全局思维：从战略规划出发，系统规划工作分析、人力规划等环节，避免"为招聘而招聘"或"为培训而培训"的碎片化操作。例如，在启动招聘前，应确保已完成工作分析并明确岗位要求（JD/JS），否则甄选标准将缺乏依据；同样，培训内容应直接服务于绩效目标，绩效结果又需与薪酬挂钩，从而形成闭环激励。

具体行动上，HR在制定年度计划时应沿价值链逐一审视依赖关系，确保前置环节输出完备后方可推进后续工作。例如，若公司战略转向新市场，HR需先调整工作分析与人力规划，再启动对应招聘与培训；推行绩效薪酬前，必须确认绩效管理流程已成熟且评估结果可靠。同时，各环节的负责人应主动对接上下游，例如招聘团队需向培训团队传递新员工能力画像，薪酬团队需向员工关系团队解释浮动薪酬规则，以维护内部公平感。

最终，HR部门应承担"流程审计"角色，定期检查价值链的完整性——是否存在环节缺失（如未做人力规划直接招聘）或衔接断裂（如培训后无绩效跟踪）？通过优化依赖关系，HR才能真正将业务战略转化为可落地的人才结果与业务成果，提升组织整体效能。
