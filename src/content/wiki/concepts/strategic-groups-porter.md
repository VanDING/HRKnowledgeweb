---
type: concept
title: 战略集团与移动壁垒
aliases:
  - Strategic Groups
  - Mobility Barriers
  - 战略集团
  - 移动壁垒
description: Porter 提出的通过战略集团分析行业内部竞争结构的概念——同一行业的不同战略集团面临不同的竞争力量
domains:
  - strategy
tags:
  - 战略
  - Porter
  - 战略集团
  - 移动壁垒
sources:
  - Porter, Competitive Strategy (1980), Ch7
source_lines:
  - 2040
  - 2347
status: draft
created: 2026-07-04
updated: 2026-07-05
related_concepts:
  - "[[wiki/concepts/barriers-to-entry.md]]"
  - "[[wiki/concepts/generic-competitive-strategies.md]]"
  - "[[wiki/concepts/industry-evolution-porter.md]]"
  - "[[wiki/concepts/mobility-barriers.md]]"
related_frameworks:
  - "[[wiki/frameworks/five-forces-framework.md]]"
  - "[[wiki/frameworks/competitor-analysis-framework.md]]"
related_playbooks:
  - "[[wiki/playbooks/strategic-planning-process.md]]"
---

# 战略集团与移动壁垒

## 书中定义（原文）

> A strategic group is the group of firms in an industry following the same or a similar strategy along the strategic dimensions. An industry could have only one strategic group if all the firms followed essentially the same strategy. At the other extreme, each firm could be a different strategic group. Usually, however, there are a small number of strategic groups which capture the essential strategic differences among firms in the industry.

> The strategic group is an analytical device designed to aid in structural analysis. It is an intermediate frame of reference between looking at the industry as a whole and considering each firm separately.

### 战略维度

Porter 列举了识别战略集团的 13 个关键维度：专业化程度、品牌识别、推拉策略、渠道选择、产品质量、技术领先、纵向整合、成本定位、服务、价格政策、杠杆、与母公司关系、与政府关系。

### 移动壁垒（Mobility Barriers）

> The same underlying economic factors leading to entry barriers can thus be framed more generally as mobility barriers, or factors that deter the movement of firms from one strategic position to another.

> Mobility barriers provide the first major reason why some firms in an industry will be persistently more profitable than others. Different strategic groups carry with them different levels of mobility barriers, which provide some firms with persistent advantages over others.

移动壁垒是进入壁垒概念的泛化——不仅阻止新企业进入行业，还阻止企业在不同战略集团间转移。

### 战略集团与五种力量

不同战略集团对五种竞争力量有不同程度的暴露：

1. **与买方的议价能力** — 不同战略集团面对的买方群体和价格敏感度不同（如 HP 在高端计算器市场面对低敏感买方）
2. **与供方的议价能力** — 采购量和后向整合威胁不同（如 Sears 与本地单店百货商的差异）
3. **替代品威胁** — 不同细分市场对替代品的脆弱性不同
4. **集团间竞争** — 由四个因素决定：
   > 1. The market interdependence among groups, or the extent to which their customer targets overlap;
   > 2. The product differentiation achieved by the groups;
   > 3. The number of strategic groups and their relative sizes;
   > 4. The strategic distance among groups, or the extent to which strategies diverge.

### 战略集团地图

> The strategic groups in an industry can be displayed on a map. The number of axes are obviously limited by the two-dimensional character of a printed page, which means that the analyst must select a few particularly important strategic dimensions along which to construct a map.

```mermaid
graph TD
    subgraph GroupA["Group A: 全品类巨头"]
        A1["GE, Whirlpool<br/>宽产品线·全国广告<br/>垂直整合·自有渠道"]
    end
    subgraph GroupB["Group B: 高端专家"]
        B1["Maytag<br/>高质量·高价格<br/>选择性分销"]
    end
    subgraph GroupC["Group C: 贴牌生产商"]
        C1["Roper, D&M<br/>无品牌·自有品牌<br/>窄产品线"]
    end

    MB_high["高移动壁垒<br/>规模经济·品牌·渠道"]
    MB_med["中移动壁垒<br/>质量声誉·技术"]
    MB_low["低移动壁垒<br/>资本需求低"]

    MB_high -.-> GroupA
    MB_med -.-> GroupB
    MB_low -.-> GroupC

    style GroupA fill:#1a1a2e,color:#fff
    style GroupB fill:#16213e,color:#fff
    style GroupC fill:#0f3460,color:#fff
    style MB_high fill:#e94560,color:#fff
    style MB_med fill:#e94560,color:#fff
    style MB_low fill:#e94560,color:#fff
```

## 书中案例

- **大家电行业**（Ch7）— GE 代表的全品类全国品牌集团 vs Maytag 代表的高端集团 vs 贴牌生产商集团
- **IBM 在大型机市场**（Ch7）— IBM 通过规模经济、服务网络和分销渠道建立的高移动壁垒使其持续优于 Control Data 和 Honeywell
- **铵肥行业**（Ch7）— 石油公司子公司、化学公司子公司、农业合作社和独立企业四类战略集团，目标和约束截然不同
- **Crown Cork and Seal**（Ch7）— 在金属罐行业中以差异化的客户服务和聚焦策略超越规模更大的竞争者

## 实践含义

HR 从业者可以将战略群体的分析框架应用于劳动力市场的分层分析。同一行业中的企业实际上处于不同的人才战略群体：大型跨国企业（提供全球职业发展、有竞争力的薪酬和品牌效应）、中小型专业企业（提供深度技术专长和扁平化组织）、创新型初创企业（提供股权、灵活性和快速成长机会）。这些群体间存在人才移动壁垒——大企业的员工可能难以适应初创企业的节奏和不确定性（反之亦然）。

在进行企业战略转型时，HR 需要评估从当前人才战略群体向目标人才战略群体迁移的移动壁垒。如果企业希望从成本导向的雇主转变为创新导向的雇主，它需要系统性地改变招聘标准、绩效评估、薪酬结构和文化规范。这不是简单地调整几个政策，而是跨越人才移动壁垒的全组织变革。

HR 也可以通过企业的战略群体地图识别人才竞争对手。传统上企业只把同一行业内的竞争者视为人才竞争对手，但战略群体分析表明，人才竞争更多发生在同群体内共享相似人才结构和雇主特征的雇主之间，而非仅限同一行业。

## 常见误区

1. **"战略群体等同于行业细分"**：战略群体基于竞争战略维度的相似性，而非客户细分或产品类别。两个服务于完全不同客户群的企业可能属于同一战略群体（如果它们采用相似的战略维度组合）。
2. **"移动壁垒是稳定的"**：技术变革（如互联网降低分销壁垒）、监管变化或需求转变可以瓦解现存的移动壁垒，改变战略群体格局。
3. **"企业必须留在当前战略群体中"**：虽然移动壁垒使转移具有挑战性，但企业可以通过系统性地建立新能力或利用行业演化机会来迁移到更有利的群体——或创建全新的战略群体。

## 关联概念

- [[wiki/concepts/mobility-barriers.md]]：移动壁垒是定义战略群体边界和保护群体内企业免受其他群体竞争的核心机制——这是战略群体概念的独立衍生物
- [[wiki/concepts/barriers-to-entry.md]]：进入壁垒保护行业免受外部进入者，移动壁垒保护特定战略群体的成员
- [[wiki/concepts/generic-competitive-strategies.md]]：战略群体分析提供了通用战略在行业内部的细粒度应用
- [[wiki/concepts/industry-evolution-porter.md]]：行业演化改变移动壁垒的结构和战略群体格局

## 关联框架

- [[wiki/frameworks/five-forces-framework.md]]：战略群体在五力分析的基础上增加了行业内部分析维度
- [[wiki/frameworks/competitor-analysis-framework.md]]：战略群体地图帮助识别哪些企业是真正的竞争者，哪些属于不同群体

## 参考文献

- Porter, M. E. (1980). *Competitive Strategy: Techniques for Analyzing Industries and Competitors*. Free Press, Ch7.
