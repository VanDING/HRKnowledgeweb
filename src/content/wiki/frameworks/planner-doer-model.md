---
type: framework
title: "规划者-行动者模型 (Planner-Doer Model)"
aliases: ["planner-doer model", "规划者-行动者模型", "self-control model"]
description: "解释自我控制冲突的双重自利模型——长期导向的'规划者'与当下导向的'行动者'在同一身体内博弈"
domains: ["decision-making", "behavioral-economics", "change-management", "compensation"]
tags: ["self-control", "behavioral-economics", "intertemporal-choice", "commitment"]
sources:
  - "Thaler, R. H. (2015). Misbehaving: The Making of Behavioral Economics. W. W. Norton, Ch12"
source_lines: [3500, 3966]
status: draft
created: 2026-07-05
updated: 2026-07-05
related_concepts:
  - "[[wiki/concepts/behavioral-economics.md]]"
  - "[[wiki/concepts/behavioral-life-cycle-hypothesis.md]]"
  - "[[wiki/concepts/commitment-device.md]]"
  - "[[wiki/concepts/hyperbolic-discounting.md]]"
related_playbooks:
  - "[[wiki/playbooks/save-more-tomorrow.md]]"
---

# 规划者-行动者模型 (Planner-Doer Model)

## 书中定义（原文）

> We propose that at any point in time an individual consists of two selves. There is a forward-looking 'planner' who has good intentions and cares about the future, and a devil-may-care 'doer' who lives for the present.

规划者-行动者模型由 Thaler & Shefrin（1981）提出，是对传统理性经济人自我控制理论的行为经济学替代。模型的核心洞察是：每个人内部有两个"自我"，它们的利益并非完全一致——

- **规划者（Planner）**：面向未来，有良好意图，关心长期利益，但缺乏直接控制行为的能力
- **行动者（Doer）**：活在当下，追求即时满足，受眼前诱惑驱使，但直接控制行为

自我控制本质上就是规划者通过各种机制（承诺策略、内疚感、自我约束规则）来影响行动者行为的过程。

## 框架全景

```mermaid
graph TD
    subgraph Internal["个体内部"]
        P[规划者 Planner] -->|设定规则和承诺| D[行动者 Doer]
        P -->|内疚感激励| D
        D -->|直接行为| B[实际行动]
        D -->|即时满足冲动| B
    end

    subgraph External["外部工具"]
        C[承诺工具] -->|限制选择| D
        CD[默认选项] -->|利用惯性| B
        SM[SMarT 计划] -->|未来承诺| P
    end

    B -->|行动偏离计划| I[内疚感]
    I -->|反馈| P
```

## 核心构成要素

### 1. 规划者（Planner）
面向未来的理性自我。她关心长期福祉，制定储蓄计划、健康饮食、锻炼等目标。但她的权力是有限的——不能直接控制行为，只能通过规则、承诺和内疚感来间接影响行动者。

### 2. 行动者（Doer）
活在当下的冲动自我。她追求即时满足——好吃的食物、舒适的休息、轻松的娱乐。她不长远考虑，只关心当下的快乐。她直接控制身体行为。

### 3. 内疚感（Guilt）
规划者影响行动者的主要武器。如果行动者屈服于诱惑，偏离了规划者设定的目标，内疚感就会被激活。内疚感是"规划者"在"行动者"偏离计划时的心理惩罚机制。

### 4. 承诺策略（Commitment Strategy）
规划者预见到自己未来的自我控制问题，因此在当下采取行动限制未来的选择。从奥德修斯把自己绑在桅杆上，到退休储蓄的自动加入计划，都是承诺策略的具体应用。

## 工作原理

1. **目标设定**：规划者制定长期目标（"每月存 10% 的工资"）
2. **诱惑出现**：行动者面临即时诱惑（"这个月少存一点，去买新手机"）
3. **冲突产生**：规划者 vs 行动者——自我控制冲突爆发
4. **承诺执行**：如果规划者提前设置了自动机制（自动扣款），行动者无法偏离
5. **没有承诺时**：行动者往往获胜——延期满足被即时满足取代
6. **内疚反馈**：行动者的偏离导致内疚，内疚感可能促使行动者在未来更服从规划者

## 适用条件

- 适用于任何涉及**跨期选择**的决策（现在 vs 未来）
- 当**诱惑**（immediate gratification）与**长期利益**（long-term welfare）冲突时最为明显
- 在**重复性决策**（储蓄、饮食、锻炼）中比一次性决策（买房、结婚）更显著
- 对**有认知能力的成年人**（能理解长期后果）有效，对儿童或认知障碍者不适用

## 局限性

1. **过度简化**：两个"自我"的比喻虽然直观，但在神经科学层面过于简化。实际自我控制涉及多个脑区（前额叶皮层、纹状体等）的复杂互动。

2. **忽视情境因素**：模型侧重内部冲突，对外部环境的压力（如同伴压力、社会文化规范、物理环境设计）关注不足。

3. **预测力有限**：模型描述"什么会发生"，但不精确预测"何时规划者会赢"或"何时行动者会赢"。

## 数学模型发展

**β-δ 模型**（Laibson, 1997）将规划者-行动者模型形式化为数学框架：
- β 衡量现时偏向（present bias）——对当下的额外权重
- δ 衡量长期耐心——标准指数折扣率
- 当 β < 1 时，存在自我控制问题
- 精明的（sophisticated）主体知道自己的 β < 1，会使用承诺工具
- 天真的（naïve）主体不知道自己的 β < 1，屡次拖延

## 支撑概念

- [[wiki/concepts/hyperbolic-discounting.md|Hyperbolic Discounting]] — 现时偏向的折扣模式为规划者-行动者模型提供了形式化基础
- [[wiki/concepts/behavioral-life-cycle-hypothesis.md|Behavioral Life-Cycle Hypothesis]] — 行为生命周期假说将规划者-行动者模型应用于储蓄行为

## 关联案例

- [[wiki/playbooks/save-more-tomorrow.md|Save More Tomorrow]] — SMarT 是最成功的承诺策略应用：员工提前承诺在未来加薪时增加储蓄，利用"规划者"设定规则约束"行动者"
- [[wiki/concepts/commitment-device.md|Commitment Device]] — 承诺工具是规划者-行动者模型的直接制度产物

## 常见误区

- **误区：长期激励设计忽略"行动者"偏好**：在中国的薪酬实践中，HR常推出复杂的长期股票期权或递延奖金计划，但由于员工当下更关注短期现金回报，这些工具未能激发应有的长期激励作用，反而被员工视为"画饼"。
- **误区：强制储蓄计划与员工自控脱节**：企业强制储蓄或年金计划如缴费比例过高，可能触发员工的"行动者"心态，即认为剥夺当前消费自由，从而产生抵触，导致参与人数下降或出现消极怠工现象。
- **误区：福利选项设计未考虑时间偏好**：一些公司提供灵活福利账户或免费食宿，但未注意到不同年龄段员工的时间偏好差异：年轻员工更倾向即时消费，年长员工偏好储蓄或保健类福利，统一的设计难以满足多样化的自控需求。

## 参考文献

- Thaler, R. H. (2015). *Misbehaving: The Making of Behavioral Economics*. W. W. Norton, Ch12.
- Thaler, R. H., & Shefrin, H. M. (1981). An economic theory of self-control. *Journal of Political Economy*, 89(2), 392-406.
- Laibson, D. (1997). Golden eggs and hyperbolic discounting. *The Quarterly Journal of Economics*, 112(2), 443-478.

## 实践含义

该模型为HR提供了理解员工决策冲突的行为经济学视角。在薪酬福利领域，可运用"承诺策略"设计自动储蓄计划、健康储蓄账户或延迟发放的奖金，帮助员工克服短期消费冲动，提升长期财务健康和保留率。在绩效管理中，应允许员工预先设定自我约束机制（如目标承诺书、惩罚条款），强化"规划者"对"行动者"的监督；同时利用定期复盘带来的内疚感反馈，促使员工主动修正行为偏差。招聘环节可结合情境测试或延迟满足任务，评估候选人的跨期决策倾向，有选择地用于高自律性岗位。

在培训与发展方面，模型揭示学员对即时回报的偏好——需通过"未来自我"可视化、学习契约或小组公开承诺来压制中途放弃的冲动。组织发展中的变革推进也可借鉴此框架：将长远转型分解为短期里程碑以降低"行动者"的抵触，并通过阶段性成果的即时反馈（如认可、小额奖励）维持行动动力。员工关系管理中，处理纪律或健康问题时，可引入"预承诺"选项（如自愿酒精测试、出勤保证书），引导员工自觉约束当下行为，减少强制执行引发的对抗。

整体而言，HR应主动将规划者-行动者冲突纳入制度设计，而非仅依赖员工的自我控制。通过构建环境架构（如默认选项、提醒机制、承诺工具）来支持员工的长期利益，可有效提升福利利用率、培训转化率和组织合规性，最终实现个人与组织的双赢。
