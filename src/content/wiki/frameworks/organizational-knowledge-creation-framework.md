---
type: framework
title: 组织知识创造理论(SECI 模型)
aliases:
  - SECI Model
  - SECI 模型
  - Knowledge Spiral Model
  - Organizational Knowledge Creation Theory
  - 知识创造理论
  - Nonaka SECI Framework
description: Nonaka & Takeuchi (1995) 提出的组织知识创造理论——通过隐性知识与显性知识的四种转化模式(社会化, 外显化, 组合化, 内隐化),在个体, 群体, 组织, 跨组织四个层面实现知识的螺旋式创造
domains:
  - strategy
  - organization-development
  - learning
tags:
  - 知识管理
  - SECI
  - 隐性知识
  - 显性知识
  - 知识创造
  - Nonaka
  - 日本管理
sources:
  - "Nonaka, I. & Takeuchi, H. (1995): Chapter 3"
source_lines: [994, 1193]
status: draft
created: 2026-07-04
updated: 2026-07-05
related_concepts:
  - "[[wiki/concepts/hypertext-organization.md]]"
  - "[[wiki/concepts/knowledge-management.md]]"
  - "[[wiki/concepts/knowledge-spiral.md]]"
  - "[[wiki/concepts/middle-up-down-management.md]]"
  - "[[wiki/concepts/tacit-explicit-knowledge-foundations.md]]"
related_frameworks:
  - "[[wiki/frameworks/five-phase-knowledge-creation-process.md]]"
related_cases:
  - "[[wiki/cases/honda-city-development.md]]"
  - "[[wiki/cases/matsushita-home-bakery.md]]"
---
# 组织知识创造理论（SECI 模型）

## 书中定义(原文)

SECI 模型是 Nonaka & Takeuchi 提出的组织知识创造核心框架：四种知识转化模式（社会化、外显化、组合化、内隐化）与五个促成条件共同驱动知识在个体、群体、组织、跨组织层面的螺旋式增长。

## 框架全景

SECI 模型由三个相互嵌套的结构层组成：

**第一层：认识论维度——四种知识转化模式**

```
                    隐性知识 → 显性知识
                  ┌─────────────────────────┐
    隐性知识 →    │  社会化 (Socialization)  │  外显化 (Externalization)
                  │  共感化知识             │  概念化知识
                  │  触发：场域建设         │  触发：对话与集体反思
                  ├─────────────────────────┤
    显性知识 →    │  内隐化 (Internalization) │  组合化 (Combination)
                  │  操作化知识             │  系统化知识
                  │  触发：做中学           │  触发：网络化联结
                  └─────────────────────────┘
```

**第二层：本体论维度——知识创造的五项促成条件**

```
┌──────────────────────────────────────────────────────────────┐
│                    五项促成条件                                │
│  (1) 意图 (Intention)           — 知识愿景与战略方向           │
│  (2) 自主性 (Autonomy)          — 个体与团队自主行动空间       │
│  (3) 波动与创造性混沌            — 打破常规与认知框架的刺激     │
│      (Fluctuation & Creative Chaos)                           │
│  (4) 冗余 (Redundancy)          — 超越即时操作需求的信息重叠   │
│  (5) 必要多样性 (Requisite Variety) — 内部多样性匹配环境复杂性  │
└──────────────────────────────────────────────────────────────┘
```

**第三层：知识螺旋——认识论 × 本体论的动态交织**

```mermaid
graph TD
    subgraph 认识论维度
        T[隐性知识 Tacit] -->|外显化 Externalization| E[显性知识 Explicit]
        E -->|组合化 Combination| E2[系统化显性知识]
        E2 -->|内隐化 Internalization| T2[内化的隐性知识]
        T2 -->|社会化 Socialization| T3[共享的隐性知识]
        T3 -->|外显化| E
    end
    subgraph 本体论维度
        I[个体 Individual] --> G[群体 Group]
        G --> O[组织 Organization]
        O --> IO[跨组织 Inter-Organization]
    end
    T -.-> I
    E -.-> O
```

## 核心构成要素

### 要素一：两种知识类型

组织知识创造理论的认识论基石是隐性知识与显性知识的区分。

> The cornerstone of our epistemology is the distinction between tacit and explicit knowledge. The key to knowledge creation lies in the mobilization and conversion of tacit knowledge. (Nonaka & Takeuchi, 1995: Chapter 3)

| 特征 | 隐性知识 (Tacit) | 显性知识 (Explicit) |
|:-----|:-----------------|:--------------------|
| 本质 | 主观的、身体的、个人化 | 客观的、理性的、可编码 |
| 表达 | 难以用语言表达 | 可用文字、数字、公式表达 |
| 获取 | 经验、实践、观察 | 阅读、学习、讲授 |
| 转移 | 慢，需要共处和共享体验 | 快，可用媒介传播 |
| 两个维度 | 技术维度（know-how）+ 认知维度（心智模型、信念） | — |

> Tacit knowledge is highly personal and hard to formalize, making it difficult to communicate or to share with others. Subjective insights, intuitions, and hunches fall into this category of knowledge. Tacit knowledge is deeply rooted in an individual's action and experience, as well as in the ideals, values, or emotions he or she embraces. (Nonaka & Takeuchi, 1995: Chapter 1)

> Tacit knowledge can be segmented into two dimensions. The first is the technical dimension, which encompasses the kind of informal and hard-to-pin-down skills or crafts captured in the term 'know-how.' ... At the same time, tacit knowledge contains an important cognitive dimension. It consists of schemata, mental models, beliefs, and perceptions so ingrained that we take them for granted. (Nonaka & Takeuchi, 1995: Chapter 1)

### 要素二：四种知识转化模式（SECI）

#### 社会化（Socialization）：隐性知识 → 隐性知识

社会化是通过共享体验创造隐性知识的过程。学徒通过与师父一起工作，不依赖语言，而是通过观察、模仿和实践来学习技艺。

> Socialization is a process of sharing experiences and thereby creating tacit knowledge such as shared mental models and technical skills. An individual can acquire tacit knowledge directly from others without using language. Apprentices work with their masters and learn craftsmanship not through language but through observation, imitation, and practice. (Nonaka & Takeuchi, 1995: Chapter 3)

社会化产生的知识内容是**共感化知识（sympathized knowledge）**，如共享的心智模型和技术技能。触发社会化的关键是建设"场域"（field of interaction）——成员面对面互动、共享时空的物理或虚拟空间。

#### 外显化（Externalization）：隐性知识 → 显性知识

外显化是将隐性知识表达为显性概念的过程，是知识创造中"最精粹"的环节。表达手段包括隐喻（metaphor）、类比（analogy）、概念、假设和模型。隐喻创造全新的意义关联，类比澄清结构相似性并减少矛盾。

> Externalization is a process of articulating tacit knowledge into explicit concepts. It is a quintessential knowledge-creation process in that tacit knowledge becomes explicit, taking the shapes of metaphors, analogies, concepts, hypotheses, or models. (Nonaka & Takeuchi, 1995: Chapter 3)

外显化产出的知识内容是**概念化知识（conceptual knowledge）**。触发外显化的关键是"对话与集体反思"（dialogue or collective reflection）。

#### 组合化（Combination）：显性知识 → 显性知识

组合化是将不同来源的显性知识系统化整合的过程。通过文件、会议、电话交谈、计算机网络等媒介，个体交换和组合知识。对已有信息进行排序、添加、组合和分类可以产生新知识。

> Combination is a process of systemizing concepts into a knowledge system. This mode of knowledge conversion involves combining different bodies of explicit knowledge. Individuals exchange and combine knowledge through such media as documents, meetings, telephone conversations, or computerized communication networks. (Nonaka & Takeuchi, 1995: Chapter 3)

组合化产出的知识内容是**系统化知识（systemic knowledge）**，如原型、新组件技术。触发组合化的关键是"网络化联结"（networking）。

#### 内隐化（Internalization）：显性知识 → 隐性知识

内隐化是将显性知识内化为个人隐性知识的过程，与"做中学"（learning by doing）密切相关。当社会化、外显化和组合化的经验被内化为个体的隐性知识基础（以共享心智模型或技术诀窍的形式），它们就成为组织的宝贵资产。

> Internalization is a process of embodying explicit knowledge into tacit knowledge. It is closely related to 'learning by doing.' When experiences through socialization, externalization, and combination are internalized into individuals' tacit knowledge bases in the form of shared mental models or technical know-how, they become valuable assets. (Nonaka & Takeuchi, 1995: Chapter 3)

内隐化产出的知识内容是**操作化知识（operational knowledge）**。触发内隐化的关键是"做中学"。

### 要素三：知识螺旋

四种转化模式不是孤立的，而是通过连续的相互作用形成"知识螺旋"。知识螺旋从个体层面启动，逐步扩展到群体、组织，乃至跨组织层面，每一次跃迁都使知识在质和量上获得增长。

> Organizational knowledge creation is a spiral process, starting at the individual level and moving up through expanding communities of interaction, that crosses sectional, departmental, divisional, and organizational boundaries. (Nonaka & Takeuchi, 1995: Chapter 3)

> The interaction between tacit knowledge and explicit knowledge will become larger in scale as it moves up the ontological levels. (Nonaka & Takeuchi, 1995: Chapter 3)

### 要素四：五项促成条件

#### 意图（Intention）

组织意图是组织的抱负和对目标的渴望，通常以战略的形式呈现。最关键的战略要素是将"应当开发什么类型的知识"概念化为愿景。

> The knowledge spiral is driven by organizational intention, which is defined as an organization's aspiration to its goals. Efforts to achieve the intention usually take the form of strategy within a business setting. The most critical element of corporate strategy is to conceptualize a vision about what kind of knowledge should be developed. (Nonaka & Takeuchi, 1995: Chapter 3)

#### 自主性（Autonomy）

组织应允许所有成员在条件允许的范围内自主行动。自主性增加个体自我激励创造新知识的可能性，也增加引入意外机会的机会。自组织团队（self-organizing team）是实现自主性的有力工具——跨功能、跨部门的成员在自主设定任务边界的同时追求组织目标。

> At the individual level, all members of an organization should be allowed to act autonomously as far as circumstances permit. By allowing them to act autonomously, the organization may increase the chance of introducing unexpected opportunities. Autonomy also increases the possibility that individuals will motivate themselves to create new knowledge. (Nonaka & Takeuchi, 1995: Chapter 3)

#### 波动与创造性混沌（Fluctuation and Creative Chaos）

波动是一种"无递归的秩序"（order without recursiveness），不同于完全无序。当波动被引入组织，成员面临惯例、习惯和认知框架的"断裂"（breakdown）。创造性混沌是领导者有意制造的波动，用于唤起危机感，增加组织张力，将注意力聚焦于问题定义和危机解决。

> When fluctuation is introduced into an organization, its members face a 'breakdown' of routines, habits, or cognitive frameworks. This continuous process of questioning and reconsidering existing premises by individual members of the organization fosters organizational knowledge creation. (Nonaka & Takeuchi, 1995: Chapter 3)

#### 冗余（Redundancy）

冗余指的是超越组织成员即时操作需求的信息存在。在商业组织中，冗余指有关业务活动、管理责任和公司整体的信息被有意识地重叠。冗余促进隐性知识的共享——因为个体可以感知他人试图表达什么。冗余通过战略人事轮岗、重叠的产品开发团队和频繁会议来建立。

> Redundancy is the existence of information that goes beyond the immediate operational requirements of organizational members. Sharing redundant information promotes the sharing of tacit knowledge, because individuals can sense what others are trying to articulate. (Nonaka & Takeuchi, 1995: Chapter 3)

#### 必要多样性（Requisite Variety）

基于 Ashby（1956）的控制论原理：组织的内部多样性必须匹配环境的多样性和复杂性，才能有效应对环境挑战。可以通过更灵活、更快速地组合信息，以及确保组织中所有人以最少环节获取最广泛信息来增强必要多样性。

> An organization's internal diversity must match the variety and complexity of the environment in order to deal with challenges posed by the environment. Organizational members can cope with many contingencies if they possess requisite variety, which can be enhanced by combining information differently, flexibly, and quickly, and by providing equal access to information throughout the organization. (Nonaka & Takeuchi, 1995: Chapter 3)

### 要素五：知识创造的角色——知识团队（Knowledge Crew）

> We shall use the term 'knowledge-creating crew' to refer to all the individuals engaged in knowledge creation within the company. The knowledge-creating crew is made up of knowledge practitioners, knowledge engineers, and knowledge officers. (Nonaka & Takeuchi, 1995: Chapter 5)

| 角色 | 担任者 | 核心职责 |
|:-----|:-------|:---------|
| **知识管理者（Knowledge Officer）** | 高层管理者 | 阐明宏大概念、建立知识愿景、设定知识验证标准 |
| **知识工程师（Knowledge Engineer）** | 中层管理者 | 连接高层愿景与一线现实、创造中层产品与业务概念、推动四种转化模式 |
| **知识实践者（Knowledge Practitioner）** | 一线员工 | 积累和生成隐性与显性知识，"行走的档案"，包括知识操作者（偏隐性）和知识专家（偏显性） |

## 工作原理

SECI 模型的工作原理可以通过"触发→转化→产出→跃迁"的四步机制理解：

**第一步：场域建设触发社会化。** 组织通过自组织团队或师徒关系建立共享体验的场域。在这个场域中，来自不同功能部门的个体通过面对面互动共享各自的隐性知识。Matsushita 的面包机团队中，软件工程师 Ikuko Tanaka 通过在大阪国际酒店向首席面包师学徒，直接获得了揉面技术的隐性知识——这是社会化的经典案例。

**第二步：对话与集体反思触发外显化。** 共享的隐性知识通过持续的对话、隐喻和类比被表达为显性概念。Honda City 开发团队使用"汽车进化"（Automobile Evolution）隐喻和"人最大化、机器最小化"（man-maximum, machine-minimum）口号，将团队成员关于理想汽车的隐性直觉转化为显性的产品概念"高个子男孩"（Tall Boy）。

**第三步：网络化联结触发组合化。** 新创造的显性概念与已有的显性知识体系（技术规格、市场数据、制造能力）相联结。Matsushita 团队将"扭转拉伸"（twisting stretch）的揉面概念与现有的电机制造知识、加热控制技术相组合，构建出面包机的原型。

**第四步：做中学触发内隐化。** 原型的使用和测试使显性知识内化为新的隐性知识。Matsushita 团队成员通过操作和改良面包机原型，获得了关于面团发酵的深层直觉理解，这种理解随后触发了"中种法"（Chumen）的创新——将酵母在揉面后期加入，既提升了面包品质又降低了成本。

**第五步：跨层跃迁。** 创造的知识从项目团队跃迁到整个事业部乃至全公司层面。Matsushita 面包机项目催生了"人性电子学"（Human Electronics）的宏大概念和"自愿个体"（voluntary individuals）的企业愿景，知识从产品层面跃迁到战略层面。

## 适用条件

1. **组织承认隐性知识的价值且愿意投资于非效率导向的活动**——如师徒制、长期轮岗、跨功能对话，这些活动的短期回报难以量化
2. **组织能够容忍模糊性和波动**——知识创造需要打破现有认知框架，这会带来暂时性的混乱和效率下降
3. **中层管理者被赋予实质性的概念开发权力**——他们必须能够在高层愿景和一线现实之间自由穿梭，而非仅仅是信息传递者
4. **组织有能力建设并维护冗余**——信息重叠意味着短期效率的"损失"，但对于隐性知识共享至关重要
5. **存在多样化的自组织团队机制**——跨功能、跨层级的团队是知识螺旋的载体

## 局限性

1. **文化依赖性**：SECI 模型高度依赖日本式的高语境文化特征——长期雇佣、集体主义、面对面密集互动。在低语境、高流动性、远程优先的组织环境中，社会化和外显化的成本急剧上升。Ch7 中 Nissan Primera 的案例表明，即使在日本企业内，跨文化知识创造也需要数以千计的人员跨国流动来实现社会化。
2. **对中层管理者角色的理想化**：模型将中层管理者视为"知识工程师"的核心假设，在扁平化组织中难以成立。当组织削减中层时（如 1990 年代西方企业的做法），知识螺旋的"桥梁"可能断裂。
3. **隐性知识显性化的乐观假设**：Polanyi 本人的论断是"我们知道的比我们能说的多"（we can know more than we can tell），暗示并非所有的隐性知识都能被外显化。Nonaka & Takeuchi 假设隐喻和类比可以有效外显化隐性知识，但对深度内嵌于身体和文化的隐性知识（如匠人的"手感"）的外显化程度可能被高估。

## 关联案例

- [[wiki/cases/honda-city-development.md]]：SECI 全过程的最佳例证。从"让我们赌一把"高层口号（意图），到 Watanabe 团队的"Tall Boy"概念创造（外显化），到最终产品上市。
- [[wiki/cases/matsushita-home-bakery.md]]：最完整地展示了五个阶段的知识创造过程，且包含了从产品创新到企业愿景的跨层跃迁。

## 常见误区

- **误区：忽视社会化过程**：硬性要求员工将经验写成文档，却不提供师徒制、项目协作等隐性知识传递场景。
- **误区：强制外部化导致知识流失**：用标准化模板强迫员工描述难以言传的诀窍，反而丢失了知识的精髓。
- **误区：内部化环节缺乏实践**：将知识文档存入系统后便结束，没有安排实践演练帮助员工真正吸收。


## 实践含义

在知识管理策略制定中，HR 应依据 SECI 模型设计促进知识转化的组织机制。社会化（隐性→隐性）：通过学徒制、轮岗、非正式交流区（咖啡馆、社区实践）创造面对面知识传递机会。外显化（隐性→显性）：推动专家经验结构化——编写案例库、最佳实践手册、知识图谱；举办复盘会或经验萃取工作坊。组合化（显性→显性）：将分散知识整合为新文档、培训课程或系统，例如创建企业 wiki 或学习管理系统（LMS）。内隐化（显性→隐性）：通过模拟训练、师徒辅导、行动学习协助员工将知识内化为个人技能。

HR 还应推动组织文化变革以支持知识螺旋升级。例如，设立知识贡献者激励机制，表彰那些主动外显化知识的员工；在绩效指标中加入"知识分享行为"。其次，在团队设计与跨部门合作中，创造多样性的知识组合机会——跨职能团队、项目复盘会、创新工作坊，促进知识在个体、团队、组织、跨组织层级的流动。培训课程设计应强调"从做中学"与"反思"，加速内隐化过程。最后，HR 需建立知识资产库，并指派专人维护质量的迭代更新。

## 参考文献

- Nonaka, I., & Takeuchi, H. (1995). *The Knowledge-Creating Company: How Japanese Companies Create the Dynamics of Innovation*. Oxford University Press, Chapter 3.
- Polanyi, M. (1966). *The Tacit Dimension*. Doubleday.
- Ashby, W. R. (1956). *An Introduction to Cybernetics*. Chapman & Hall.
