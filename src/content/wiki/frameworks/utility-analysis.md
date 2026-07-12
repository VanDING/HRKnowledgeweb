---
type: framework
title: 效用分析 (Utility Analysis)
aliases:
  - Utility Analysis
  - HR 效用模型
  - Taylor-Russell 模型
  - Naylor-Shine 模型
  - Brogden-Cronbach-Gleser 模型
  - BCG 模型
  - 选拔效用分析
  - 培训效用分析
description: 量化 HR 实践(选拔, 培训)对组织财务回报的计算模型家族,包含 Taylor-Russell, Naylor-Shine 和 Brogden-Cronbach-Gleser 三种递进方法,将统计效应量转化为美元价值
domains:
  - hr-analytics
  - measurement
  - staffing
tags:
  - 效用分析
  - ROI
  - 选拔效用
  - 财务影响
  - HR度量
sources:
  - "Cascio & Boudreau (2011): Chapter 8"
  - "Cascio & Boudreau (2011): Chapter 9"
  - "Cascio & Boudreau (2011): Chapter 10"
  - "Cascio & Boudreau (2011): Chapter 11"
status: draft
created: 2026-07-03
updated: 2026-07-05
related_concepts:
  - "[[wiki/concepts/hrm-and-performance.md]]"
  - "[[wiki/concepts/pivotal-talent-pools.md]]"
  - "[[wiki/concepts/sdy-performance-value.md]]"
  - "[[wiki/concepts/selection.md]]"
  - "[[wiki/concepts/training-and-development.md]]"
related_frameworks:
  - "[[wiki/frameworks/lamp-framework.md]]"
related_playbooks:
  - "[[wiki/playbooks/crepid-method.md]]"
  - "[[wiki/playbooks/absenteeism-cost-calculation.md]]"
---
# 效用分析 (Utility Analysis)

## 框架定位

将 HR 程序（选拔、培训、发展）的效果从统计指标（效度系数、效应量）转化为管理者可理解的美元价值的一整套递进计算模型，核心回答："改进这个 HR 程序能为组织多赚多少钱？"

## 框架全景

效用分析的历史可追溯到 Taylor & Russell (1932) 的第一张效用表。Cascio & Boudreau 将三种递进模型整合为一个连贯的框架，并在 Ch8-Ch11 中将其应用到选拔（Ch8/10）、培训（Ch11）和绩效评价（Ch9）三个核心 HR 领域。

```mermaid
graph LR
    A[HR 程序投资] --> B{选择效用模型}
    B --> C[Taylor-Russell<br/>成功比例]
    B --> D[Naylor-Shine<br/>平均绩效标准分]
    B --> E[Brogden-Cronbach-Gleser<br/>美元回报]
    C --> F[二分决策<br/>合格/不合格]
    D --> G[连续绩效<br/>改进幅度]
    E --> H[完整财务回报<br/>ROI]
    F & G & H --> I[SDy: 绩效货币价值]
    I --> J[五种估计方法]
```

## 核心构成要素

### 要素 1: Taylor-Russell 模型 (1932)

Taylor-Russell 是最简单的效用模型，定义选拔系统的价值为"成功比例"（Success Ratio）。

> "Taylor and Russell defined the value of the selection system as the 'success ratio'... The difference between the success ratio and the base rate is a measure of the incremental value of the selection system."

**三参数**：
- **效度系数 r** — 预测因子与绩效准则的相关系数
- **选拔比率 SR** — 被选中申请人比例
- **基础比率 BR** — 不使用选拔程序时的成功者比例

**基本逻辑**：即使效度较低的选拔工具，在低选拔比率（竞争激烈）时也能显著提升成功比例。Taylor-Russell 发表了系列表格展示不同效度 × 选拔比率 × 基础比率下的成功比例。

**三大局限性**：(1) 二分成功/不成功——同一组内所有人贡献等同；(2) 固定处理——选入后不能调整；(3) 未考虑误拒——被拒者中本可成功者的价值不计入。

### 要素 2: Naylor-Shine 模型 (1965)

Naylor-Shine 用连续绩效维度替代二分类别。核心输出是：给定选拔比率，被选组的平均绩效标准分是多少？

> "Naylor and Shine present a series of tables that specify, for each SR, the standard predictor score that produces that SR, the ordinate of the normal curve at that point, and the quotient (λ/φ)."

**核心公式**：Z(yi) = r(xy) × (λ/φ)(i)

其中 Z(yi) = 被选组的平均绩效标准分，r(xy) = 效度系数，(λ/φ)(i) = 从 Naylor-Shine 表查得的因子值。

**可回答的问题**：(1) 给定 SR，被选组的平均绩效水平？(2) 给定期望的绩效改进幅度，需要什么水平的 SR？(3) 给定预测因子分数线，被选组绩效如何？

### 要素 3: Brogden-Cronbach-Gleser (BCG) 模型

BCG 是三种模型中最完备的，直接将效度转化为美元回报。

> "Brogden showed that, under certain conditions, the validity coefficient is a direct index of the percentage increase in the mean dollar value of employees selected by the predictor over randomly selected employees."

**Brogden 的核心洞察**：效度系数 r 本身就是选拔带来的价值增值百分比。

**BCG 完整公式**：

```
ΔU = N × t × SDy × r(xy) × (λ/φ)(i) - C
```

| 参数 | 含义 |
|:----|:------|
| ΔU | 总效用增量（选拔产生的总美元增量） |
| N | 被选拔人数 |
| t | 平均任职年限（获益持续期） |
| SDy | 绩效价值的标准差（美元） |
| r(xy) | 效度系数 |
| (λ/φ)(i) | Naylor-Shine 值（基于 SR） |
| C | 选拔总成本 |

### 要素 4: SDy — 绩效货币价值

SDy 是效用分析中最关键也最难估计的参数。Cascio & Boudreau 在 Ch9 中介绍了五种估计方法，其中 CREPID 法（Cascio-Ramos 1986）是最系统的方法。

参见 [[wiki/concepts/sdy-performance-value.md]] 和 [[wiki/playbooks/crepid-method.md]] 获取完整方法。

### 要素 5: BCG 的三大应用领域

**选拔效用 (Ch10)**：计算更好的选拔工具相对于当前工具（或随机选拔）的美元增量。例如，PAT（程序员能力测试）联邦政府应用：效度 0.76，SDy $38,613，平均任期 9.69 年，年效用增益可达 $24,769/被选者（经济调整后）。

**培训效用 (Ch11)**：将 BCG 模型修改为培训语境：ΔU = N × T × d_t × SDy - C，其中 d_t 为培训效应量（受训组与未训组的绩效差异，以 SD 为单位）。

**离职成本分析 (Ch4)**：虽然不是严格的效用分析，但离职的全部成本（分离、替代、培训、绩效差异）构成了"不降低离职的机会成本"，可以反向视为降低离职的效用。

### 要素 6: 选拔比率 (Selection Ratio) 和基础比率 (Base Rate)

选拔比率 SR = 被选中人数 / 申请人数。SR 越低（越挑剔），即使效度相同，效用也越高。

基础比率 BR = 不使用选拔程序时成功者的比例。BR 越接近 50%，选拔的增量空间越大。

## 工作原理

效用分析的运作逻辑链：

1. **效度 (Validity)** → 预测因子与绩效的相关性 → 回答了"预测因子有多准"
2. **选拔比率 (SR)** → 多挑剔地选拔 → 回答了"有多少可选择的空间"
3. **SDy** → 绩效差异的货币价值 → 回答了"选对的回报有多大"
4. **成本 (C)** → 选拔程序的总投入 → 回答了"需要花多少钱才能获得这些回报"
5. **任期 (t)** → 收益持续多久 → 回答了"回报的持续时间多长"

五个因素相乘得出 ΔU。其中 r、SR 和 SDy 的交互效应是决定效用的核心驱动力——高 SR（大量申请人可选）+ 高 SDy（绩效差异价值大）+ 中高效度 → 最大效用。

## 适用条件

- **存在可量化的绩效差异**：效用分析要求绩效的个体差异显著且可用美元表达。对于绩效几乎无差异的岗位（如高度标准化的流水线），效用分析价值有限
- **决策要涉及明确的选择/投资**：选拔 a vs 选拔 b、培训 vs 不培训、方案 a vs 方案 b
- **SDy 可被合理估计**：使用五种方法中的一种，优先使用 CREPID 或成本会计法
- **决策者能接受统计框架**：效用分析本质上是一个统计-经济混合模型，需要决策者理解基础统计概念

## 局限性

- **SDy 估计的主观性**：除成本会计法外，所有 SDy 估计方法都包含主观判断元素。CREPID 依赖主管对绩效维度的评估，全局估计法直接依赖主管的美元估计
- **假设的线性关系**：BCG 模型假设效度系数与绩效之间的线性关系。如果实际关系是非线性的，效用估计会有偏差
- **未考虑实施质量变异**：模型假设选拔/培训程序被完美执行。实际实施中的变异（如面试官不一致、培训师质量差异）会降低实际效用
- **经济调整大幅降低估计值**：纳入变动成本、税收和折现后，未经调整的效用估计通常降低 60-91%。大数字容易引发管理层怀疑

## 支撑概念

- [[wiki/concepts/sdy-performance-value.md]] — SDy 是效用分析的核心输入参数，其精度直接决定效用的可信度
- [[wiki/concepts/selection.md]] — 选拔效用是 BCG 模型的最经典应用
- [[wiki/concepts/training-and-development.md]] — 培训效用是 BCG 模型的自然扩展
- [[wiki/concepts/pivotal-talent-pools.md]] — 关键人才池概念解释了为何相同的效度改善在不同的岗位上产生不同的效用

## 关联案例

Cascio & Boudreau 全书提供了四个详细的效用分析案例：

1. **Presto Electric 缺勤成本** (Ch3) — 参见 [[wiki/playbooks/absenteeism-cost-calculation.md]]
2. **联邦政府 PAT 选拔效用** (Ch10) — 效度 0.76 的 PAT 在联邦政府应用的效用分析，经济调整后每被选者年增益 $10,210-$174,886
3. **银行主管技能培训效用** (Ch11) — 65 名主管的培训项目，五年总效用 $338,736
4. **SAS 低离职效用** (Ch4) — 通过维持 3% 离职率（行业 20%），SAS 每年节省约 $15.3 million/1,000 程序员

## 常见误区

- **误区：直接使用未经经济调整的BCG效用数字与决策者沟通**：BCG模型的原生输出往往是大额数字（如"每年节省$1000万"），但纳入变动成本、税收和折现后，超过90%的效用值可能消失。直接使用未经调整的数字会损害HR在财务决策者面前的可信度。
- **误区：过度依赖SDy的主观估计方法**：全局估计法和主管估计法的SDy值具有高度主观性，不同主管之间的估计差异可达数倍。优先使用CREPID法或成本会计法来提升SDy估算的客观性和可审计性，而非选择"最方便的"方法。
- **误区：忽视HR程序执行质量对效用的影响**：效用模型假设选拔工具或培训项目被完美执行。现实中，面试官的不一致、培训师的差异、管理层对HR建议的不完全采纳等执行变异会显著降低实际效用。效用分析应包含"执行衰减"调整。


## 实践含义

HR应利用效用分析来向业务方展示人才管理的财务影响，从而提升HR话语权和预算合理性。在选拔项目的效度验证中，通过Taylor-Russell模型可以计算基于选拔工具的成功率提高如何转化为生产力和货币价值。例如，在销售岗位引入测评工具后，不仅汇报相关系数，更估算每位选拔人员平均获利增加。在对培训项目进行评估时，可用Brogden-Cronbach-Gleser模型，结合培训效果（效应量）、受训人数、岗位价值和项目成本来算出投资回报率（ROI）。

此外，HR需要用效用分析来优先分配资源。比较不同干预手段（如两种选拔方法或两套培训课程）的预期经济收益，选择最有效的组合。在招聘决策中，效用分析也揭示出提高选拔比率和基础率的重要性。通过构建简单的电子表格模型，HR可以动态调整参数（如年限、留存率），预判不同政策下的长期收益。这不仅能赢得管理层的支持，也推动HR证明自身作为利润中心的价值，逐步摆脱固定成本中心的烙印。

## 参考文献
- Taylor, H.C. & Russell, J.T. (1939). *Journal of Applied Psychology*, 23, 565-578.
- Naylor, J.C. & Shine, L.C. (1965). *Journal of Industrial Psychology*, 3, 33-42.
- Brogden, H.E. (1949). *Personnel Psychology*, 2, 171-185.
- Cascio, W.F. & Ramos, R.A. (1986). *Journal of Applied Psychology*, 71, 20-28.
