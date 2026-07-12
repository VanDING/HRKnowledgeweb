---
type: framework
title: "Pay Model — 薪酬模型框架"
description: "Milkovich 提出的薪酬管理系统框架——四类政策选择驱动三大目标,是全书统摄性工具"
domains: ["compensation", "strategy"]
tags: ["薪酬", "政策", "模型", "框架"]
sources:
  - "Milkovich, Newman & Gerhart (2014): Chapter 1"
source_lines: [1889, 1960]
status: draft
created: 2026-07-04
updated: 2026-07-05
related_concepts:
  - "[[wiki/concepts/benefits.md]]"
  - "[[wiki/concepts/compensation.md]]"
  - "[[wiki/concepts/external-competitiveness.md]]"
  - "[[wiki/concepts/internal-alignment.md]]"
  - "[[wiki/frameworks/pay-for-performance.md]]"
related_frameworks:
  - "[[wiki/frameworks/equity-theory.md]]"
  - "[[wiki/frameworks/expectancy-theory.md]]"
---
# Pay Model — 薪酬模型框架
## 书中定义(原文)

Pay Model 将薪酬管理分解为**四大政策选择**（内部对齐、外部竞争力、员工贡献、管理）和**三大目标**（效率、公平、合规），建立薪酬设计与组织战略之间的逻辑联系。

## 框架全景

```mermaid
graph TD
    subgraph Policies["四大政策选择"]
        IA["内部对齐<br>Internal Alignment"]
        EC["外部竞争力<br>External Competitiveness"]
        EE["员工贡献<br>Employee Contributions"]
        MG["管理<br>Management"]
    end
    subgraph Techniques["薪酬技术"]
        T1["工作分析/评价"]
        T2["市场调查/政策线"]
        T3["绩效薪酬/激励"]
        T4["成本/沟通/变革"]
    end
    subgraph Effects["两种效应"]
        IE["激励效应<br>Incentive Effect"]
        SE["筛选效应<br>Sorting Effect"]
    end
    subgraph Objectives["三大目标"]
        EF["效率<br>Efficiency"]
        FA["公平<br>Fairness"]
        CO["合规<br>Compliance"]
    end
    ETH["伦理 Ethics"]

    IA --> T1
    EC --> T2
    EE --> T3
    MG --> T4
    T1 --> IE
    T2 --> IE
    T3 --> IE
    T4 --> IE
    T1 --> SE
    T2 --> SE
    T3 --> SE
    IE --> EF
    SE --> EF
    IE --> FA
    SE --> FA
    T4 --> CO
    ETH -.-> EF
    ETH -.-> FA
    ETH -.-> CO
```

## 核心构成要素

### 1. 内部对齐（Internal Alignment）

> "Internal alignment refers to comparisons among jobs or skill levels inside a single organization." — Ch1, p. 18

内部对齐关注组织内部不同岗位或技能水平之间的薪酬关系。核心问题：不同工作对组织目标的贡献如何比较？应有多大薪酬差距？内部关系影响效率（员工是否投资培训、寻求更大责任）、公平（与同事比较的感知）和合规（禁止基于种族、性别等因素的歧视性差异）。

### 2. 外部竞争力（External Competitiveness）

> "External competitiveness refers to pay comparisons with competitors." — Ch1, p. 18

外部竞争力涉及两个决策：薪酬水平（付多少）和薪酬组合（付什么形式）。核心问题：我们想付多少，相对于其他雇主？"市场驱动"在实践中如何诠释？与内部对齐不同，外部竞争力直接影响成本控制和人才吸引——是劳动力成本和组织市场定位的关键决策。

### 3. 员工贡献（Employee Contributions）

员工贡献政策关注个体绩效、技能、经验的差异化认可。核心问题：绩效薪酬（merit pay）、激励（incentives）、技能薪酬（skill-based pay）如何选择？个体激励 vs 团队激励 vs 组织激励如何平衡？这一政策是激励机制和筛选机制最直接的体现。

### 4. 薪酬管理（Management of the Pay System）

管理政策涵盖薪酬系统的日常运营和持续改进。核心问题：谁参与薪酬决策？沟通策略是什么？预算如何制定和控制？Milkovich 强调管理不应是纯粹的技术执行，而应回答"So What?"问题——薪酬技术是否真正有助于实现目标。

### 5. 薪酬技术（Pay Techniques）

技术是连接政策与目标的工具——包括工作分析、市场调查、绩效衡量、预算编制、沟通方案。技术本身中性，但选择哪些技术及其组合本身就是战略选择。

### 6. 三大目标

**效率（Efficiency）**：绩效改进（质量、客户满意度、股东价值）+ 成本控制。

**公平（Fairness）**：程序公平（决策过程公正）和分配公平（结果与贡献匹配）。Milkovich 强调公平是感知——员工感知公平才会产生正向行为。

**合规（Compliance）**：遵守薪酬相关法律法规。随全球化经营扩大为多国合规。

**伦理（Ethics）**：贯穿三大目标的横切维度——效率、公平、合规之间天然存在张力，管理这些张力产生伦理问题。

> "It is not yin or yang; part of yin is in yang, and part of yang is in yin. So it is with objectives in the pay model." — Ch1

## 工作原理

Pay Model 的工作原理基于政策→技术→效应→目标的因果链。四大政策选择决定选用哪些薪酬技术（工作评价还是市场定价？个体激励还是利润分享？），技术实施产生两种关键效应：

**激励效应（Incentive Effect）**：薪酬影响现任员工的动机强度、方向和持续性。更高的绩效薪酬激发更大的努力。

**筛选效应（Sorting Effect）**：薪酬策略影响哪些人加入和留下。不同薪酬水平/组合吸引不同类型员工——高固定薪资吸引风险规避者，高浮动薪资吸引高绩效者和风险偏好者。

两种效应共同作用实现三大目标。Lazear（1986）的经典研究提供了量化证据：一家玻璃安装公司从固定薪酬转为个体激励后，生产率提升44%——其中一半来自激励效应（现有员工更努力），另一半来自筛选效应（低绩效者离开、高绩效者加入）。

伦理维度是横切约束——效率、公平、合规之间的张力可能导致 Enron 式的结果：效率目标压倒公平和合规，企业价值观沦为空文。

## 适用条件

1. **组织需系统化诊断或设计薪酬体系**：Pay Model 提供结构化框架来检视现有薪酬系统的弱点和改进方向
2. **薪酬战略需要与业务战略对齐**：当组织战略转型时（如 IBM 从制造转向服务），Pay Model 帮助重新审视四个政策维度
3. **需在多目标间取得平衡**：组织必须同时追求效率、公平和合规，而非单一目标最大化
4. **需评估薪酬计划效果**：Pay Model 提供了测量薪酬ROI的概念框架——薪酬是否产生了预期的行为和绩效？
5. **跨国或多元化组织需统一框架**：Pay Model 提供一致的政策范围，允许各单元因地制宜

## 局限性

1. **描述性而非指令性**：Pay Model 告诉我们有四个政策维度需要考虑，但没有告诉我们具体选择什么——"Lead or lag?"、"Job-based or person-based?" 的答案依赖情境判断

2. **因果链难以验证**：从政策选择到组织绩效的长因果链涉及过多干扰变量（市场变化、技术变革、竞争者行为），在现实中很难严格证明薪酬政策是绩效变化的唯一原因

3. **未充分处理政策间张力**：内部对齐和外部竞争力可能指向相反方向（内部评估高但市场付薪低的岗位如何处理？），模型承认这些张力但未提供具体解决方案

## 支撑概念

- [[wiki/concepts/internal-alignment.md]] — 第一政策选择
- [[wiki/concepts/external-competitiveness.md]] — 第二政策选择
- [[wiki/concepts/compensation.md]] — 薪酬的整体定义
- [[wiki/concepts/benefits.md]] — 福利是总报酬的组成部分
- [[wiki/concepts/pay-for-performance.md]] — 员工贡献政策的核心
- [[wiki/frameworks/equity-theory.md]] — 公平目标的理论基础
- [[wiki/frameworks/expectancy-theory.md]] — 激励效应的理论基础

## 关联案例

- **Medtronic**（Exhibit 1.6）：薪酬目标——支持使命、最小化固定成本、吸引顶尖人才、强调绩效——展示 Pay Model 各目标如何在一家公司中体现
- **Whole Foods**（Exhibit 1.6）：薪酬目标——增加长期股东价值、团队业绩分享、CEO薪酬上限为平均工资19倍——平等主义内部对齐的案例
- **Enron**（Exhibit 1.7）：伦理维度的反面教材——企业伦理声明与实际行为之间的鸿沟
- **Costco vs Walmart**（Exhibit 1.3）：高薪酬策略 vs 低成本策略——外部竞争力和员工贡献政策的不同选择

## 常见误区

- **误区：过分强调外部竞争性而忽视内部公平性**：在中国企业环境中，许多HR从业者过于依赖市场薪酬数据，盲目对标行业领先水平，导致新员工薪酬远高于老员工，破坏了内部公平性，引发大量内部不满和流失。
- **误区：员工贡献与薪酬脱节**：一些公司在设计薪酬模型时，将员工贡献仅与绩效挂钩，但绩效评估标准模糊或不公正，使得薪酬无法真实反映员工的实际贡献，反而助长了短期行为和投机心理。
- **误区：薪酬管理不透明且缺乏沟通**：在中国组织内，HR常以薪酬保密"为由，完全不向员工解释薪酬决策的依据和过程，导致员工对薪酬体系的公平性产生质疑，降低了信任度和敬业度。
- **误区：合规意识淡薄**：随着中国劳动法规日益严格，许多HR从业者忽略了薪酬模型中的合规要求，如最低工资标准、社保公积金基数调整、加班费计算等，导致企业面临法律风险。


## 实践含义

在制定薪酬战略时，HR 应使用 Pay Model 框架思考四类政策选择（内部对齐、外部竞争、员工贡献、管理机制）并权衡其对三大目标（效率、公平、合法）的影响。例如，快速扩张期可能优先采用市场领先策略（外部竞争）以吸引人才，但需同时确保内部公平（岗位评估）与员工贡献认知（绩效薪资）。HR 应组织高层工作坊就这些政策选择达成共识，并明确权衡规则。

在薪酬体系实施过程中，HR 需设计配套的管理机制（如沟通策略、预算分配、申诉渠道）使理论转化为实践。例如，采用宽带结构简化等级区隔以支持扁平化组织（内部对齐调整），同时建立绩效与能力挂钩的调薪矩阵（员工贡献）。定期监测岗位价值市场数据与员工薪酬满意度，检验政策是否实现效率与公平目标。当业务战略调整时，重新审视 Pay Model 四个政策杠杆的优先级，保持薪酬体系与战略的动态匹配。

## 参考文献
- Milkovich, Newman & Gerhart (2014): Chapter 1
