---
type: framework
title: 平衡计分卡 (Balanced Scorecard)
aliases:
  - BSC
  - Balanced Scorecard
  - 平衡计分卡
  - Kaplan-Norton BSC
description: 将战略目标转化为四维度可量化指标的绩效管理系统,连接财务与非财务衡量
domains:
  - performance-compensation
  - strategic-hrm
tags:
  - strategy
  - performance
sources:
  - "Kaplan & Norton, Strategy Maps, 2004, Ch1-Ch2"
  - "Kaplan & Norton, The Balanced Scorecard, 1996"
  - "learning-theories.com, Balanced Scorecard"
  - "Cambridge IfM, Balanced Scorecard"
has_failure_modes: true
status: stable
created: 2026-07-03
updated: 2026-07-09
related_concepts:
  - "[[wiki/concepts/human-capital-management.md]]"
  - "[[wiki/concepts/organization-capital.md]]"
  - "[[wiki/concepts/strategic-hrm.md]]"
related_frameworks:
  - "[[wiki/frameworks/strategy-map.md]]"
  - "[[wiki/frameworks/hr-scorecard.md]]"
  - "[[wiki/frameworks/okr.md]]"
  - "[[wiki/frameworks/hrm-value-chain.md]]"
---
# 平衡计分卡 (Balanced Scorecard)

## 框架定位

> "The Balanced Scorecard strategy map (see Figure 2-1), provides a framework to illustrate how strategy links intangible assets to value-creating processes."
> —Kaplan & Norton, Strategy Maps, Ch2

BSC 最初由 Kaplan & Norton 于 1992 年在 *Harvard Business Review* 提出，并于 1996 年系统化为专著 *The Balanced Scorecard*。**Strategy Maps (2004)** 在 BSC 基础上增加了因果可视化层，形成完整的战略执行三部曲。

## 核心组件

### BSC 四维度框架

BSC 将战略目标分解为四个相互连接的维度，通过因果链连接：

```mermaid
graph TD
    F[财务 Financial] -->|滞后指标| C[客户 Customer]
    C -->|价值主张| I[内部流程 Internal Process]
    I -->|驱动因素| L[学习成长 Learning & Growth]
    L -->|无形→有形| I
    I -.->|创造价值| C
    C -.->|驱动财务| F
    style F fill:#2d5a87,color:#fff
    style C fill:#3a8fb7,color:#fff
    style I fill:#5cb85c,color:#fff
    style L fill:#f0ad4e,color:#fff
```

### 1. 财务维度 (Financial Perspective)
> "Financial performance measures indicate whether the company's strategy, including its implementation and execution, are contributing to bottom-line improvement."

- **核心问题**：为在财务上成功，我们应向股东展示什么？
- 两个基本杠杆：
  - **收入增长 (Revenue Growth)**：加深现有客户关系、新产品、新市场、新客户
  - **生产率 (Productivity)**：降低成本 + 提高资产利用效率
- **长期 vs 短期平衡**：增长策略通常比生产率策略见效更慢
- 滞后指标：ROI、股东价值、利润率、营收增长、单位成本

### 2. 客户维度 (Customer Perspective)
> "The value proposition provides the context for the intangible assets to create value."

- **核心问题**：为达成愿景，我们应向客户展示什么？
- 客户成果指标：满意度、保持率、获取率、盈利率、市场份额、客户钱包份额
- **差异化价值主张**（四种类型）：
  - **低总成本**：沃尔玛、西南航空、戴尔、麦当劳
  - **产品领导**：索尼、奔驰、Intel
  - **全面客户方案**：IBM、高盛
  - **锁定/切换成本**：eBay、微软操作系统

### 3. 内部流程维度 (Internal Process Perspective)
> "Internal processes accomplish two vital components: (1) produce and deliver the value proposition for customers, and (2) improve processes and reduce costs for productivity."

- **核心问题**：为满足股东和客户，我们应在哪些流程上卓越？
- **四个流程集群**：
  1. **运营管理流程 (Operations Management)**：供应商→生产→分销→风险管理
  2. **客户管理流程 (Customer Management)**：选择→获取→保持→增长
  3. **创新流程 (Innovation)**：机会识别→研发组合→设计开发→上市
  4. **法规与社会流程 (Regulatory & Social)**：环境、安全健康、雇佣实践、社区投资

### 4. 学习与成长维度 (Learning & Growth Perspective)
> "The learning and growth perspective identifies the intangible assets that are most important to the strategy."

- **核心问题**：为达成战略目标，我们应如何维护变革和学习的能力？
- **三项无形资本**：
  - **人力资本 (Human Capital)**：战略岗位的能力准备度
  - **信息资本 (Information Capital)**：战略所需的信息系统和基础设施
  - **组织资本 (Organization Capital)**：文化、领导力、对齐、团队

## 无形资产的四个特性（Ch2）

> "Creating value from intangible assets differs in several important ways from creating value by managing tangible physical and financial assets"

1. **价值间接性**：无形资本很少直接影响财务结果——通过因果链传导
2. **价值情境性**：同一无形资本在不同战略下价值不同（TQM训练对低成本战略更有价值）
3. **价值潜在性**：无形资本的投资成本不等于其价值——需要内部流程将其转化为有形价值
4. **资产捆绑性**：无形资本需要相互捆绑并与有形资产结合才能创造价值

## 战略连续体

```mermaid
graph LR
    M[使命 Mission] --> V[愿景 Vision]
    V --> S[战略 Strategy]
    S --> SM[战略地图 Strategy Map]
    SM --> BSC[平衡计分卡 BSC]
    BSC --> TA[可执行目标与行动]
    
    style M fill:#888,color:#fff
    style V fill:#666,color:#fff
    style S fill:#4a6fa5,color:#fff
    style SM fill:#3a8fb7,color:#fff
    style BSC fill:#2d5a87,color:#fff
    style TA fill:#5cb85c,color:#fff
```

## MBO vs OKR vs BSC 对比

| 维度 | MBO | OKR | BSC |
|:----|:---|:---|:---|
| 来源 | Drucker (1954) | Grove/Doerr (1999) | Kaplan & Norton (1992/1996) |
| 核心 | 共同目标设定 | 可量化的目标+关键结果 | 四维度平衡衡量 |
| 聚焦 | "What" | "What" + "How" | 多维度的因果链 |
| 周期 | 年度 | 季度 | 年度（季度回顾） |
| 是否涉薪酬 | 通常挂钩 | 不挂钩 | 建议不直接挂钩 |
| 测量范围 | 目标达成率 | KR 得分 (0.0-1.0) | 四维度指标综合 |
| 战略连接 | 弱→中 | 中 | 强（因果链） |

## 关联案例

本书最后三章提供了完整的 BSC/战略地图在三种组织类型的应用案例：

| 类型 | 章节 | 关键案例 |
|:----|:----|:--------|
| 私营组织 | Ch13 | 制造型、服务型企业如何构建战略地图 |
| 公共组织 | Ch14 | 政府机构、城市（如夏洛特市）的应用 |
| 非营利组织 | Ch15 | 慈善、教育机构的使命驱动型 BSC |

## 参考文献
- Kaplan, R.S. & Norton, D.P. (1996). *The Balanced Scorecard: Translating Strategy into Action*. Harvard Business School Press.
- Kaplan, R.S. & Norton, D.P. (2004). *Strategy Maps: Converting Intangible Assets into Tangible Outcomes*. Harvard Business School Press.

## 学派分歧

### Kaplan & Norton 的路径：战略执行系统

Kaplan & Norton 将 BSC 定位为**战略执行的核心工具**。他们在 Strategy Maps（2004）中提出："The Balanced Scorecard strategy map provides a framework to illustrate how strategy links intangible assets to value-creating processes." 这一路径的核心是**因果链**——从学习与成长维度的无形资本，经内部流程，到客户价值主张，最后驱动财务结果。

### Cambridge IfM 的路径：管理审计工具

> The balanced scorecard forces managers to look at the business from four important perspectives. It links performance measures by requiring firms to address four basic questions:
> (a) How do customers see us? — Customer perspective
> (b) What must we excel at? — Internal perspective
> (c) Can we continue to improve and create value? — Innovation & learning perspective
> (d) How do we look to shareholders? — Financial perspective

Cambridge IfM 将 BSC 定位为一种管理审计与绩效诊断工具，强调 BSC 通过四个基本问题强迫管理者从四个重要视角审视业务，但较少涉及因果链的构建和战略地图的深度。

### learning-theories.com 的路径：学习与发展框架

learning-theories.com 从**组织学习与能力发展**的角度解读 BSC，特别强调学习与成长维度在四维度中的基础驱动力角色，关注 BSC 如何将个体学习、团队学习与组织战略连接。

### 三视角对比

| 视角 | BSC 的定位 | 核心关注 | 关键贡献 |
|:-----|:----------|:---------|:---------|
| **Kaplan & Norton** | 战略执行系统 | 因果链与战略地图 | Strategy Maps + 战略准备度 |
| **Cambridge IfM** | 管理审计工具 | 四视角审视框架 | 管理诊断的简洁框架 |
| **learning-theories.com** | 学习驱动框架 | 学习与成长的驱动力 | 组织学习与战略连接 |

## 常见误区

| 误区 | 澄清 |
|:----|:------|
| BSC = 四组 KPI 的集合 | BSC 的核心是四维度之间的因果链——没有战略地图的 BSC 只是一组无关指标的堆积，无法驱动战略执行 |
| 人力资源部应独立构建四维指标 | HR 的"学习与成长"维度指标必须与客户和内部流程维度建立因果联系——独立设定的培训指标无法证明对战略的贡献 |
| BSC 替代 OKR | BSC 和 OKR 服务不同目的——BSC 是战略描述和执行系统，OKR 是短期对齐和聚焦工具，两者互补而非替代 |
| 财务维度 = 滞后指标、不重要 | 财务维度是因果链的终点而非可有可无——非财务指标的改善最终需转化为财务成果才能证明战略有效性 |

## 常见失败模式

### 失败模式一：四维度沦为孤立的KPI集合

- **表现**：组织将BSC简化为四组无关的量化指标，各部门各自设定财务、客户、流程和学习成长维度的KPI，但缺乏维度间的因果链设计。管理者按季度逐一检查四个维度的指标完成情况，却无法说明学习成长维度的投入如何转化为内部流程改善，又如何最终驱动财务结果。
- **后果**：BSC退化为四张互不关联的计分表，失去了战略执行工具的核心功能——将无形资本转化为有形价值的因果可视化。正如Kaplan & Norton在Strategy Maps中所警告的，没有战略地图的BSC只是一组无关指标的堆积，无法驱动战略执行。
- **典型案例**：许多实施BSC的组织花费大量精力设计四维度指标体系，却在第一次季度回顾时发现：培训投入（学习与成长）提升了员工满意度，但客户满意度没有变化，财务结果继续下滑——因为没有建立因果链，各维度的改善无法传导。
- **避免方法**：在设定BSC指标之前，先构建战略地图（Strategy Map），明确从学习与成长到财务结果的因果路径。每个非财务指标必须回答："这个指标改善后，谁会受益？受益如何传导到下一个维度？"
- **来源**：Kaplan & Norton, The Balanced Scorecard, 1996, Ch2; Kaplan & Norton, Strategy Maps, 2004, Ch1

### 失败模式二：情境不匹配——BSC强加于不适用的组织文化

- **表现**：组织忽视自身文化和管理风格，直接照搬其他公司的BSC模板。例如，命令控制型文化中要求全员参与目标设定，或高度集权型组织中要求业务单元自主设计四维度指标。
- **后果**：管理者将BSC视为又一层官僚负担而非战略工具，应付了事，指标设计流于形式。Armstrong引用Stoskopf的研究指出，绩效管理系统失败的首要原因之一就是"与公司文化或劳动力结构不匹配"。
- **避免方法**：在引入BSC前进行组织文化诊断，根据管理风格调整实施方式。低参与度文化中可以先从财务和内部流程维度开始，逐步引入客户和成长维度。
- **来源**：Armstrong's Handbook of SHRM 8e, Ch16; Stoskopf (2002), Taking Performance Management to the Next Level

### 失败模式三：BSC过度官僚化——流程凌驾于战略

- **表现**：组织设计出复杂的四维度评分系统、多层级的指标树和频繁的报告周期。管理者每月需填写数十项指标，季度回顾变成数据填报大会，而非战略对话。
- **后果**：Armstrong指出，传统绩效管理系统的核心问题之一是它"可以鼓励一种过于繁琐的方法，本应是自然直接的管理过程，却变成了官僚噩梦"——当治理成本超过治理收益时，BSC就从一个战略工具变成了绩效管理的拖累。
- **典型案例**：某大型国企引入BSC后设计了六层级、247项指标的四维度体系，每季度产生300多页报告，但高层管理者承认"没人有时间看完"——报告最终被用来应付上级检查而非指导决策。
- **避免方法**：坚持"关键少数"原则，每个维度不超过5个核心指标。BSC应与现有管理流程（预算、战略规划、绩效评估）整合而非叠加。季度回顾时聚焦因果链分析——哪些维度改善了？哪些没有？为什么？
- **来源**：Armstrong's Handbook of SHRM 8e, Ch16; Kaplan & Norton, Strategy Maps, 2004, Ch2

## 实践含义

平衡计分卡为HR提供了将人力资源活动与组织战略连接的系统工具。HR应主导"学习与成长"维度的指标设计，确保人力资本、信息资本和组织资本的战略准备度得到衡量。但更关键的是，HR需要帮助组织中其他部门理解BSC四维度间的因果链：只有将培训投入（学习与成长）与内部流程改进、客户满意度和财务结果联系起来，才能证明HR投资的战略价值。

在实践操作中，HR应避免将BSC简化为四组无关的KPI。建议采用战略地图（Strategy Map）练习，让业务单元负责人清晰描述从人力资本开发到财务结果的价值创造路径。HR还可以利用BSC框架设计战略导向的绩效管理体系：将个人目标与四个维度的战略目标对齐，并在年度评估中既考核滞后指标（如财务结果）也追踪领先指标（如员工能力准备度）。这对HR的数据分析能力提出了更高要求，但也为HR在战略决策桌上赢得了一席之地。
