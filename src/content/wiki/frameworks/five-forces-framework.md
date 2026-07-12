---
type: framework
title: 五力分析框架
aliases:
  - Five Forces Framework
  - 五力模型
  - Porter's Five Forces
  - 波特五力分析
description: 通过五种竞争力量系统评估行业盈利潜力,为企业战略定位提供核心分析工具
domains:
  - strategic-hrm
tags:
  - 战略
  - Porter
  - 五力模型
  - 行业分析
sources:
  - "Porter, Competitive Strategy (1980), Ch1"
  - "Cambridge IfM, Porter's 5 Forces"
status: draft
created: 2026-07-04
updated: 2026-07-07
related_concepts:
  - "[[wiki/concepts/barriers-to-entry.md]]"
  - "[[wiki/concepts/generic-competitive-strategies.md]]"
  - "[[wiki/concepts/strategic-context.md]]"
  - "[[wiki/concepts/strategic-groups-porter.md]]"
related_frameworks:
  - "[[wiki/frameworks/competitor-analysis-framework.md]]"
  - "[[wiki/frameworks/strategy-map.md]]"
  - "[[wiki/frameworks/rbv-framework.md]]"
---
# 五力分析框架

## 共识定义

通过五种竞争力量——新进入者威胁、替代品威胁、买方议价能力、供方议价能力、现有企业间竞争——系统评估行业的长期盈利潜力，确定企业可防御的竞争定位。

## 框架全景

```mermaid
graph TB
    subgraph External["潜在进入者"]
        ET["Threat of New Entrants<br/>新进入者威胁"]
    end

    subgraph Horizontal["横向竞争"]
        RIV["Rivalry Among<br/>Existing Competitors<br/>现有企业间竞争"]
    end

    subgraph Vertical["纵向力量"]
        SUP["Bargaining Power<br/>of Suppliers<br/>供方议价能力"]
        BUY["Bargaining Power<br/>of Buyers<br/>买方议价能力"]
    end

    subgraph Substitute["替代"]
        SUB["Threat of Substitutes<br/>替代品威胁"]
    end

    ET --> RIV
    SUP --> RIV
    BUY --> RIV
    SUB --> RIV

    style ET fill:#e94560,color:#fff
    style RIV fill:#1a1a2e,color:#fff
    style SUP fill:#16213e,color:#fff
    style BUY fill:#16213e,color:#fff
    style SUB fill:#0f3460,color:#fff
```

## 核心构成要素

### 1. 新进入者威胁（Threat of New Entrants）

新进入者带来新产能、争夺市场份额的欲望和大量资源，可能压低价格或推高在位者成本。进入威胁取决于进入壁垒的高度和进入者可预期的在位者报复。

进入壁垒的六大来源：规模经济、产品差异化、资本需求、转换成本、分销渠道获取、与规模无关的成本劣势。此外，政府政策可直接限制或封锁进入。

> The seriousness of the threat of entry depends on the barriers to entry present and on the reaction from existing competitors that the entrant can expect.

### 2. 现有企业间的竞争（Rivalry Among Existing Competitors）

竞争表现为价格竞争、广告战、产品引入、客户服务或保修增加等形式。竞争因一个或多个竞争者感受到压力或看到改善地位的机会而发生。

竞争强度取决于：竞争者数量众多或势均力敌、行业增长缓慢、高固定成本或存储成本、缺乏差异化或转换成本、产能以大规模增量增加、竞争者多样化、高战略筹码、高退出壁垒。

> Intense rivalry is the result of a number of interacting structural factors.

### 3. 替代品威胁（Threat of Substitutes）

所有行业中的企业都在广义上与生产替代品的行业竞争。替代品通过设定行业企业可盈利定价的上限来限制行业的潜在回报。替代品的价格-性能替代方案越有吸引力，行业利润的上限就越紧。

值得最关注的替代品是那些：（a）受趋势影响正在改善其价格-性能权衡的；（b）由赚取高利润的行业生产的。

> Substitutes limit the potential returns of an industry by placing a ceiling on the prices firms in the industry can profitably charge.

### 4. 买方议价能力（Bargaining Power of Buyers）

买方通过压低价格、争取更高质量或更多服务、以及在竞争者间挑拨来与行业竞争——这一切都以行业利润为代价。买方群体的力量取决于市场特征和其购买对行业业务的重要性。

买方在下述情况下强大：集中购买或采购量相对卖方销量很大；产品占买方成本的显著比例；产品标准化或无差异化；转换成本低；买方利润低；买方构成可信的后向整合威胁；产品对买方产品或服务质量不重要；买方拥有充分信息。

> Buyers compete with the industry by forcing down prices, bargaining for higher quality or more services, and playing competitors against each other — all at the expense of industry profitability.

### 5. 供方议价能力（Bargaining Power of Suppliers）

供应商可通过威胁提价或降低所购商品和服务的质量来发挥议价能力。强大的供应商可因此从无法将成本上涨转嫁到自身价格中的行业榨取利润。

供应商在下述情况下强大：供应商群体由少数公司主导且比其销售行业更集中；不需要与替代品竞争；该行业不是供应商的重要客户；供应商产品是买方业务的重要投入；供应商产品差异化或存在转换成本；供应商构成可信的前向整合威胁。劳动力也是一种供应商。

> Suppliers can exert bargaining power over participants in an industry by threatening to raise prices or reduce the quality of purchased goods and services.

## 工作原理

五力分析将行业视为一个竞争生态系统。五种力量相互作用的总强度决定了行业长期平均利润率。最强的力量或力量们在决定和限制利润方面起主导作用，成为战略制定的关键。

五种力量不是孤立作用的。例如，强大的买方可能迫使产品质量提升，改变产品差异化程度，进而影响现有竞争者的竞争方式。替代品的技术进步可能同时削弱供应商的权力（如果替代品使用不同的原材料）。

企业制定竞争战略时，可通过三种方式应对五力：（1）**定位**——将企业定位在其能力能提供最佳防御的位置；（2）**影响力量平衡**——通过战略行动改变力量对比；（3）**利用变化**——在竞争对手识别之前，预测力量底层因素的变化并采取应对战略。

政府的作用不应被视为第六种力，而应通过五力来理解其影响——政府通过影响进入壁垒、补贴替代品、作为买方或供方等渠道间接作用于五力结构。

## 适用条件

1. **行业边界相对清晰**：五力分析适用于有明确产品和地理市场边界的行业。在新兴或融合中的行业，边界模糊会降低分析的精度。
2. **行业结构相对稳定或缓慢演变**：当行业经历快速颠覆性变革时，五力的快照性质需要与行业演化分析结合使用。
3. **企业有能力影响竞争结构**：分析假设企业可通过战略行动改变其竞争地位，对拥有市场影响力的企业最为有用。
4. **作为起点而非终点**：五力分析是战略制定的起点——识别行业的竞争特性，然后结合企业内部能力（如 RBV 分析）制定具体战略。

## 局限性

1. **静态视角**：五力分析提供行业在某时间点的快照，但行业结构是不断演化的。需要与行业演化分析结合，定期更新。
2. **忽视互补者**：五力聚焦于竞争和对抗，未考虑互补者（complementors）——即其产品与行业产品互补、共同创造价值的参与者。后来的学者（如 Brandenburger & Nalebuff）提出了"第六力"来弥补这一缺陷。
3. **行业层面分析**：五力在行业层面进行分析，但同一行业内的不同战略群体面临不同的竞争压力和利润潜力。需要结合战略群体分析来细化。
4. **假设零和竞争**：五力隐含假设竞争是零和的——一方的收益是另一方的损失。但在某些行业中，合作和共同做大市场（如行业标准制定）可能更有利。

## 支撑概念

- [[wiki/concepts/barriers-to-entry.md]]：进入壁垒是五种力量中最基础的分析单元——决定了新进入者威胁的大小
- [[wiki/concepts/generic-competitive-strategies.md]]：五力分析帮助企业选择成本领先、差异化或聚焦战略来应对竞争力量
- [[wiki/concepts/strategic-groups-porter.md]]：战略群体分析是五力分析在行业内部的细化——不同群体面对的五力强度不同
- [[wiki/concepts/strategic-context.md]]：五力分析为战略情境分析提供了外部环境的系统框架

## 关联案例

- **美国酿酒行业**（Ch1）：进入壁垒的提高（广告投入、全国分销网络）导致行业集中度显著上升
- **合同气雾剂包装行业**（Ch1）：产品差异化降低→买方权力上升→进入壁垒下降→竞争加剧的连锁反应
- **美国制罐行业 — Crown Cork and Seal**（Ch1）：通过差异化客户服务和聚焦战略在五力中找到了可防御的位置

## 常见误区

- **误区：忽视内部能力匹配**: 仅分析行业竞争结构，却未评估自身人才供应链与核心能力，导致战略规划缺乏人力支撑。
- **误区：静态分析而非动态监测**: 将五力模型用作一次性项目，而未定期更新，无法应对行业变革带来的HR挑战。
- **误区：误用供应商与买方议价能力**: 将外部力量直接套用于人才市场，忽略内部员工流动与替代性，错误评估人才竞争的态势。


## 实践含义

五力分析框架将竞争生态解剖为格局化的信号，HR可据此预测人才市场波动并匹配人力策略。例如，若新进入者威胁大（行业准入门槛低），企业需投入敏捷性与成本控制人才，HR应强化内部轮岗与复合技能训练，并设计灵活用工模式以应对竞争性价格战。如果买方议价能力（客户）极强，就需要提升客户管理团队的质量——通过系统性销售培训、决策授权与高端招聘储备行业专家。而对供应商（特别是人才上游）的高议价力，则必须打造雇主品牌吸引力，建人才储备池与内部晋升渠道留出薪酬空间。

在组织定位与人才投资决策领域，该框架可指导HR审视自身的"人才五力"现状。HR应当主导与战略部门的定期联合沟通，基于行业五力分析为每条业务线指定差异化人才投入：差异化战略下重金招聘创新人才，成本领先战略则侧重流程优化与外包策略。在绩效管理上，可将五力测度翻译成内部人才竞争准度指标（如员工流失率与市场薪酬对标），从而动态校正人力资源管理方针，使之与企业战略方向高度协同。
## 参考文献

- Porter, Competitive Strategy (1980), Ch1
- Cambridge IfM, Porter's 5 Forces
