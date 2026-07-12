---
type: view
view_type: decision
id: sourcing-strategy
title: "招聘渠道策略选择"
description: "内部推荐、招聘平台、猎头、社交媒体、校园招聘——如何选择最有效的渠道组合？"
decision_context: "TA团队需要制定年度招聘渠道策略，或针对特定岗位选择最有效的寻源渠道"
decision_target: "TA经理 / 招聘负责人 / HRD"
tags:
  - 招聘
  - 人才获取
  - 雇主品牌
views_related:
  "views/domains/talent.md": "核心域——人才管理"
  "views/paths/talent-management-path.md": "关联路径——人才管理路径Stage2"
  "views/decisions/selection-method.md": "关联决策——选拔方法决定下游效果"
  "views/actions/new-hire-onboarding.md": "关联任务——招聘后的入职管理"
wiki_related:
  - "wiki/concepts/sourcing-strategy.md"
  - "wiki/concepts/recruiting.md"
  - "wiki/concepts/talent-acquisition.md"
  - "wiki/concepts/employer-branding.md"
  - "wiki/concepts/referral-recruitment.md"
  - "wiki/concepts/social-recruiting.md"
  - "wiki/concepts/campus-recruiting.md"
  - "wiki/concepts/executive-search.md"
  - "wiki/concepts/labor-market-analysis.md"
  - "wiki/metrics/cost-per-hire.md"
  - "wiki/metrics/time-to-fill.md"
  - "wiki/metrics/quality-of-hire.md"
  - "wiki/playbooks/recruitment-process.md"
  - "wiki/playbooks/selection-process.md"
created: 2026-07-09
updated: 2026-07-09
status: draft
---

# 招聘渠道策略选择

## 决策背景

> TA团队年度预算有限，面对多种招聘渠道——内部推荐、综合招聘平台、猎头、社交媒体、校园招聘——如何为不同岗位类型选择最有效的渠道组合？

招聘渠道策略（Sourcing Strategy）决定了候选人从哪里来、质量和成本如何。没有"最佳"渠道——只有"最适合特定岗位"的组合。Dessler (HRM 16e, Ch5) 强调，渠道选择直接影响招聘效果指标：招聘周期（Time-to-Fill）、人均成本（Cost-per-Hire）和录用质量（Quality of Hire）。Armstrong (SHRM 8e, Ch21) 进一步指出，战略寻源应基于**岗位层级、人才稀缺度和招聘量**三个维度进行定制化配置。

## 方案速览

| 维度 | 内部推荐 | 综合招聘平台 | 猎头 | 社交媒体 | 校园招聘 |
|:-----|:---------|:------------|:-----|:---------|:---------|
| **适合岗位** | 全岗位（通用） | 中基层/批量 | 高管/稀缺专家 | 技术/创意/专业岗 | 应届生/实习 |
| **候选人类型** | 被动+主动 | 主动求职者 | 被动高管 | 被动候选人 | 早期人才 |
| **人均成本** | 低（奖金激励） | 中（按发布/下载） | 很高（20-30%年薪） | 低（运营投入） | 中（活动+培养） |
| **招聘周期** | 短（1-3周） | 中（2-6周） | 中长（4-12周） | 中（3-8周） | 长（学期周期） |
| **录用质量** | 高（适配度好） | 中（简历海量） | 高（精准匹配） | 中高（可观察社交线索） | 中高（培养潜力） |
| **候选人数量** | 稳定（取决于员工规模） | 很大 | 精准少量 | 大量但转化率低 | 批量 |
| **多样性风险** | ⚠️ 同质化风险 | 中 | 低（猎头可定向扩大范围）| 中 | 高（可定向多元化） |
| **雇主品牌效应** | 间接（提升员工参与度） | 强（曝光量大） | 弱（猎头品牌非雇主品牌）| 强（内容传播） | 强（校园关系） |

> 数据来源：Dessler HRM 16e Ch5（招聘渠道效率比较）、Armstrong SHRM 8e Ch21（战略寻源框架）

## 判断框架

### 三维定位法

渠道选择不是简单的好/坏二分，而是基于三个核心维度的匹配决策：

```mermaid
graph TD
    A[岗位需求分析] --> B{岗位层级}
    B -->|高管/C-level| C[猎头主导]
    B -->|中层/专家| D[猎头 + 社交媒体 + 内推]
    B -->|基层/专员| E[招聘平台 + 内推]
    B -->|应届生| F[校园招聘主导]
    
    C --> G{人才稀缺度}
    D --> G
    E --> G
    F --> G
    
    G -->|高稀缺| H[定向猎头 + 被动触达]
    G -->|中稀缺| I[混合渠道 + 雇主品牌]
    G -->|低稀缺| J[招聘平台 + 批量筛选]
    
    H --> K{年度招聘量}
    I --> K
    J --> K
    
    K -->|大批量 (>100)| L[RPO + 多渠道组合]
    K -->|中批量 (10-100)| M[3-4条核心渠道]
    K -->|小批量 (<10)| N[精准渠道 + 内推]
    
    style A fill:#fff3e0
    style C fill:#fce4ec
    style G fill:#e8f5e9
    style K fill:#e3f2fd
```

### Step 1: 按岗位层级定主渠道

| 岗位层级 | 主渠道 | 理由 |
|:---------|:-------|:-----|
| **高管/总监** | 猎头 | 稀缺性高、被动候选人为主、信息敏感——猎头的人脉网络和专业评估不可替代 |
| **中层管理者** | 猎头 + 社交媒体（LinkedIn）| 既有主动候选人也有被动候选人，社交媒体的专业网络可覆盖 |
| **专业技术岗** | 社交媒体 + 内推 + 招聘平台 | 技术社群活跃于社交媒体，内推可精准挖掘同质候选人 |
| **基层/专员** | 招聘平台 + 内推 | 候选人基数大、主动求职者多，成本控制优先 |
| **应届生/实习** | 校园招聘 + 招聘平台 | 批量培养、雇主品牌前置、长期人才管道建设 |

### Step 2: 按人才稀缺度调整渠道深度

- **高稀缺**（AI算法工程师、特定行业专家）：猎头 + 定向社交媒体触达 + 行业活动——用时间换质量
- **中稀缺**（HRBP、财务经理）：混合渠道，同时运营雇主品牌内容吸引被动候选人
- **低稀缺**（客服、销售代表）：招聘平台 + 批量筛选——用速度换成本

### Step 3: 按招聘量决定渠道宽度

- **大批量**（>100人/年）：考虑 RPO（招聘流程外包）或建立人才库，至少保持 4-5 条活跃渠道降低单渠道依赖风险
- **中批量**（10-100人/年）：3-4 条精选渠道即可，定期评估渠道转化率（Conversion Rate）和人均成本
- **小批量**（<10人/年）：内推 + 猎头（高管）+ 精准招聘平台——不必运营多渠道，避免分散资源

### 常见误区

| 误区 | 现实 |
|:-----|:------|
| "一个招聘平台满足所有岗位" | 综合平台适合中基层，但对高管/稀缺技术岗效果有限——渠道必须定制化 |
| "社交媒体招聘成本最低" | 社交媒体运营成本（内容创作、社群管理、广告投放）并不低——只是成本结构不同 |
| "猎头只是贵，但一定好" | 猎头质量差异大——关键看猎头是否理解行业和岗位，而非费用高低 (Dessler Ch5) |
| "校园招聘只是招应届生" | 校园招聘是雇主品牌建设的前置投入——影响未来 3-5 年的候选人认知 |
| "内推不需要管理" | 内推计划需要设计激励机制、防止同质化（Dessler警告"克隆风险"）、跟踪推荐效果 |

## 落地建议

### 年度渠道策略制定流程

1. **岗位分层**：按岗位层级和稀缺度对年度招聘计划分类
2. **渠道配比**：按分层结果确定各渠道预算分配（参考：高管岗 50% 猎头、30% 内推、20% 社交；基层岗 60% 平台、30% 内推、10% 校园）
3. **效果追踪**：建立渠道仪表板，按季度追踪每个渠道的 Time-to-Fill、Cost-per-Hire、Quality of Hire 和 Offer 接受率
4. **动态调整**：根据数据表现调整预算分配和渠道组合——无效渠道果断削减，高转化渠道追加投入

### 决策树速查

```mermaid
graph LR
    Q1{"高管/稀缺岗位?"}
    Q1 -->|是| A["猎头 + 定向社交<br/>（质量优先）"]
    Q1 -->|否| Q2{"中层/专业岗?"}
    Q2 -->|是| B["社交 + 内推 + 平台<br/>（混合渠道）"]
    Q2 -->|否| Q3{"批量招聘?"}
    Q3 -->|是| C["平台 + 校园 + RPO<br/>（效率优先）"]
    Q3 -->|否| D["内推 + 平台<br/>（成本优先）"]

    style Q1 fill:#fce4ec
    style Q2 fill:#e8f5e9
    style Q3 fill:#e3f2fd
```

### 相关操作

- 确定渠道后 → [[wiki/playbooks/recruitment-process.md|招聘全流程 SOP]]
- 候选人评估 → [[views/decisions/selection-method.md|选拔方法选择]]
- 录用后管理 → [[views/actions/new-hire-onboarding.md|新员工入职]]

## 深度阅读

### 核心概念
- [[wiki/concepts/sourcing-strategy.md|人才获取策略]] — 战略层面的寻源规划
- [[wiki/concepts/recruiting.md|招聘]] — 渠道分类和招聘效果指标
- [[wiki/concepts/talent-acquisition.md|人才获取]] — TA 全流程中的渠道管理
- [[wiki/concepts/employer-branding.md|雇主品牌]] — 渠道效果的"放大器"
- [[wiki/concepts/referral-recruitment.md|员工推荐招聘]] — 内推计划设计与激励机制

### 延展概念
- [[wiki/concepts/social-recruiting.md|社交招聘]] — 社交媒体寻源策略
- [[wiki/concepts/campus-recruiting.md|校园招聘]] — 早期人才管道建设
- [[wiki/concepts/executive-search.md|猎头]] — 高管寻源的专业合作伙伴
- [[wiki/concepts/labor-market-analysis.md|劳动力市场分析]] — 渠道选择的外部环境依据

### 量化指标
- [[wiki/metrics/cost-per-hire.md|人均招聘成本]] — 渠道效率的核心成本指标
- [[wiki/metrics/time-to-fill.md|招聘周期]] — 渠道速度的关键衡量
- [[wiki/metrics/quality-of-hire.md|招聘质量]] — 渠道效果的最终验证

### 操作手册
- [[wiki/playbooks/recruitment-process.md|招聘全流程 SOP]] — 渠道落地执行
- [[wiki/playbooks/selection-process.md|选拔流程]] — 候选人评估的后续步骤
