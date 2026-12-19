---
type: framework
title: 系统基模 (Systems Archetypes)
aliases:
  - Systems Archetypes
  - 系统基模
  - 系统原型
  - Generic Structures
  - Nature's Templates
description: 系统思考中反复出现的十种通用结构模式——由增强回路, 调节回路和延迟组合而成,帮助识别隐藏在高复杂性背后的简单结构以找到高杠杆干预点
domains:
  - strategy
  - organizational-behavior
  - systems-thinking
tags:
  - systems-thinking
  - organizational-diagnosis
sources:
  - "Senge, P.M. (1990): Chapter 6, Chapter 7, Appendix 2"
source_lines: [1123, 1430, 3768, 3932]
status: stable
created: 2026-07-05
updated: 2026-07-05
prerequisites:
  - "five-disciplines-framework"
  - "learning-disabilities"
leads_to:
  - "intervention-design"
related_concepts:
  - "[[wiki/concepts/double-loop-learning.md]]"
  - "[[wiki/concepts/laws-of-systems-thinking.md]]"
  - "[[wiki/concepts/learning-disabilities.md]]"
  - "[[wiki/concepts/structure-influences-behavior.md]]"
  - "[[wiki/concepts/system-sight.md]]"
related_frameworks:
  - "[[wiki/frameworks/five-disciplines-framework.md]]"
related_cases:
  - "[[wiki/cases/beer-game.md]]"
  - "[[wiki/cases/wondertech.md]]"
---
# 系统基模 (Systems Archetypes)

## 书中定义(原文)

系统基模是由少数几种反馈回路组合而成的通用结构模式——增强回路、调节回路和延迟是"名词和动词"，基模则是"基本句子"——帮助管理者识别反复出现的组织问题结构并定位高杠杆干预点。

## 框架全景

```mermaid
graph TB
    subgraph BuildingBlocks["基本构建块"]
        R[增强回路 R]
        B[调节回路 B]
        D[延迟 =]
    end

    subgraph Source["源基模"]
        BPD[延迟调节<br>Balancing Process with Delay]
    end

    subgraph Growth["增长与限制"]
        LG[成长上限<br>Limits to Growth]
        GU[增长与投资不足<br>Growth & Underinvestment]
    end

    subgraph Burden["负担转移家族"]
        SB[转移负担<br>Shifting the Burden]
        SBI[转移负担至干预者<br>Shifting the Burden to Intervenor]
        EG[目标侵蚀<br>Eroding Goals]
        FF[修复失败<br>Fixes that Fail]
    end

    subgraph Competition["竞争与资源"]
        ES[升级竞赛<br>Escalation]
        SS[成功者通吃<br>Success to the Successful]
        TC[公地悲剧<br>Tragedy of the Commons]
    end

    R --> LG
    B --> LG
    BPD --> D
    SB --> SBI
    SB --> EG
    LG --> GU
    SB --> FF
```

> If reinforcing and balancing feedback and delays are like the nouns and verbs of systems thinking, then the systems archetypes are analogous to basic sentences or simple stories that get retold again and again.
> — Senge (1990): Ch6

## 核心构成要素

### 系统基模的三要素

**增强回路 (Reinforcing Process, R)**: 放大变化，产生增长或衰退的螺旋。如口碑传播推动销售增长。

**调节回路 (Balancing Process, B)**: 稳定系统，将状态拉向目标或限制。如市场饱和减缓增长。

**延迟 (Delay, =)** : 行动与结果之间的时间间隔，使系统动态产生波动或超调。

### 十个系统基模

**1. 延迟调节 (Balancing Process with Delay)**
个人或组织因接收反馈存在延迟，导致采取过多纠正行动或因看不到进展而放弃。
管理原则: 在反应迟缓的系统中，激进会产生不稳定。保持耐心或让系统更灵敏。

**2. 成长上限 (Limits to Growth)**
增强过程推动增长，但增长无意中触发一个调节过程，最终使增长放缓或停止。
管理原则: 不要推动增长，去除限制增长的因素。"Don't push growth; remove the factors limiting growth."

**3. 转移负担 (Shifting the Burden)**
症状缓解方案快速生效，却使根本原因被忽视，长期导致对症状方案的依赖和能力萎缩。
管理原则: 关注根本解。如果必须用症状解，用它争取时间同时加强根本解。

**4. 转移负担至干预者 (Shifting the Burden to the Intervenor)**
外部干预者解决症状，使系统内部的人停止学习如何自己解决问题，产生依赖。
管理原则: "教人钓鱼，而不是给人鱼"。帮助系统发展自身能力。

**5. 目标侵蚀 (Eroding Goals)**
当现状与目标的差距出现时，降低目标比改善现状更容易，导致标准逐渐下降。
管理原则: 坚守愿景。"Hold the vision."

**6. 升级竞赛 (Escalation)**
两方均视自身福利取决于相对优势，一方领先引发另一方更激进行动，超出任何一方意愿。
管理原则: 寻找双赢方案，或单方面采取和平行动。

**7. 成功者通吃 (Success to the Successful)**
两个活动竞争有限资源，更成功的一方获得更多资源，使另一方更加匮乏。
管理原则: 设立使两者平衡的超然目标，或切断耦合避免资源竞争。

**8. 公地悲剧 (Tragedy of the Commons)**
个体基于自身需求使用公共有限资源，起初获益，但资源被过度消耗直至耗尽。
管理原则: 通过教育、自我管理或官方机制管理"公地"。

**9. 修复失败 (Fixes that Fail)**
短期有效的方案带来长期未预见的后果，迫使更频繁地使用同一方案。
管理原则: 关注长期，尽可能放弃短期"修复"，或用于"买时间"发展长期方案。

**10. 增长与投资不足 (Growth and Underinvestment)**
增长接近限制，本可通过投资扩展产能来消除，但因标准降低而投资不足，增长停滞。
管理原则: 若存在真正增长潜力，提前建设产能以创造需求。坚守业绩标准。

## 工作原理

系统基模的核心工作原理基于反馈回路和延迟。每个基模呈现一个典型的"剧情"——揭示隐藏结构如何在参与者无意识的情况下塑造行为。

> The purpose of the systems archetypes is to recondition our perceptions, so as to be more able to see structures at play, and to see the leverage in those structures.
> — Senge (1990): Ch6

Senge 强调识别基模的关键不在于记忆结构图，而在于将现实情况映射到基模上，从而发现杠杆干预点。"In each of them, leverage lies in the balancing loop—not the reinforcing loop. To change the behavior of the system, you must identify and change the limiting factor"（Senge, 1990: Ch6）。

多个基模经常同时存在于同一情境中。例如，WonderTech 案例同时呈现成长上限（交货时间）、转移负担（用营销弥补质量）和投资不足（未扩展服务产能）三重结构。掌握基模意味着能从复杂现实中识别出最关键的干预点。

> The art of systems thinking lies in being able to recognize increasingly (dynamically) complex and subtle structures... amid the wealth of details, pressures, and cross currents that attend all real management settings.
> — Senge (1990): Ch7

## 适用条件

1. **出现反复出现的"剧情"**: 如增长后停滞、症状缓解后问题复发、竞争升级等模式反复出现
2. **存在延迟反馈**: 决策结果在较长时间后才显现，因果不接近
3. **感觉"事情越努力越糟糕"**: 善意干预带来未预期的副作用
4. **组织面临跨职能问题**: 需要统一理解不同部门面临的共同结构模式

## 局限性

1. **基模是简化模型**: 现实情况可能包含多个基模交互，需要综合判断。"The real beauty of the archetypes is not that they are the truth about the world; rather, they are useful simplifications"（Senge, 1990: Ch6）
2. **识别需要练习和共识**: 单凭个人容易误判，需要团队共同学习和校准
3. **基模不提供具体行动方案**: 仅指出杠杆方向——需要结合具体情境和领域知识设计干预
4. **可能被机械套用**: 过度简化可能忽略细节复杂性，需要平衡"见树又见林"

## 支撑概念

- [[wiki/concepts/structure-influences-behavior.md|Structure Influences Behavior]] — 基模揭示结构如何产生行为模式
- [[wiki/concepts/learning-disabilities.md|Learning Disabilities]] — 七项障碍中的"煮蛙寓言"、归罪于外等直接对应特定基模
- [[wiki/concepts/laws-of-systems-thinking.md|Laws of Systems Thinking]] — 法则 2（补偿反馈）、法则 5（转移负担）是基模的理论基础
- [[wiki/concepts/double-loop-learning.md|Double-Loop Learning]] — 基模帮助触发双环学习的"质疑假设"步骤
- [[wiki/concepts/system-sight.md|System Sight]] — 与系统盲视互补，基模帮助发展系统视

## 关联案例

- [[wiki/cases/beer-game.md|Beer Game]] — 延迟调节 (Balancing Process with Delay) 的经典演示
- [[wiki/cases/wondertech.md|WonderTech]] — 成长上限 + 投资不足的复合案例
- People Express Airlines — 快速扩张→服务质量下降→客户流失，成长上限

## 常见误区

- **误区：简单归因替模式**: 遇到人员流失、执行力差等问题，直接归咎于个人态度，而非识别“成长上限”或“转移负担”等系统模式。
- **误区：忽略延迟效应**: 在培训投入后期待立即绩效提升，忽视学习转化与行为改变的时间延迟。
- **误区：误解增强反馈**: 将竞争性激励视为增强投入的利器，却忽略了内部恶性竞争导致的整体消耗。
- **误区：静态分析**: 一次性描绘系统原型后便不再更新，而组织动态性要求持续重新审视调节与增强回路。


## 实践含义

HR从业者在组织变革和问题诊断中，应运用系统基模来识别复发性问题的深层结构。例如，"增长上限"基模提醒HR在推行绩效改进项目时，要警惕早期的成功可能带来的自满或资源瓶颈，从而提前预设调节机制。通过绘制因果回路图，HR可以跨部门协作，共同识别抑制因素，并找到杠杆作用点，避免在症状解上浪费精力。

在团队建设和文化塑造中，系统基模同样有价值。"公地悲剧"基模可用于分析跨部门资源共用中的搭便车问题，从而设计更公平的绩效评估和奖励机制。此外，当面对员工敬业度滑坡时，"强者愈强"基模警示要关注差异化激励可能带来的内部分化。HR应定期组织系统思考工作坊，培养管理者的动态分析能力，从而从根源上解决组织问题而非头痛医头。

## 参考文献
- Senge, P.M. (1990): Chapter 6, Chapter 7, Appendix 2
