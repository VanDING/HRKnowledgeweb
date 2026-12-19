---
type: framework
title: 组织影响模式(Modes of Organizational Influence)
aliases:
  - Modes of Organizational Influence
  - 组织影响决策的方式
  - 决策前提的影响机制
description: "Simon 提出的组织影响成员决策的五种方式——权威, 组织认同, 效率准则, 建议与信息, 培训——共同塑造成员的决策前提"
domains:
  - hrm-foundation
  - leadership
  - organizational-design
tags:
  - decision-making
  - authority
  - training-development
  - communication
sources:
  - "Simon(1947/1997): Chapter I, Chapter VII, Chapter VIII, Chapter IX, Chapter X"
source_lines: [251, 280]
status: stable
created: 2026-07-05
updated: 2026-07-05
prerequisites:
  - "bounded-rationality"
leads_to:
  - "organizational-design"
  - "authority-in-organizations"
  - "organizational-identification"
related_concepts:
  - "[[wiki/concepts/administrative-man.md]]"
  - "[[wiki/concepts/authority-in-organizations.md]]"
  - "[[wiki/concepts/efficiency-criterion.md]]"
  - "[[wiki/concepts/evidence-based-hrm.md]]"
  - "[[wiki/concepts/organizational-communication.md]]"
  - "[[wiki/concepts/organizational-identification.md]]"
related_frameworks:
  - "[[wiki/frameworks/bounded-rationality.md]]"
  - "[[wiki/frameworks/means-end-hierarchy.md]]"
related_cases:
  - "[[wiki/cases/waterloo-erlon-corps.md]]"
  - "[[wiki/cases/battleship-composite-decision.md]]"
---
# 组织影响模式（Modes of Organizational Influence）

## 书中定义(原文)

组织通过五种基本方式塑造成员的决策前提，使有限理性的个体在缺乏完全信息的情况下也能做出符合组织目标的决策。

## 框架全景

Simon 在《Administrative Behavior》ChI 中提出了这一元框架——它概括了全书的核心论点：**组织本质上是一个决策前提的影响系统。理解组织，就是理解它如何影响成员的决策过程。**

> "These influences fall roughly into two categories: (1) establishing in the operative employee himself attitudes, habits, and a state of mind which lead him to reach that decision which is advantageous to the organization, and (2) imposing on the operative employee decisions reached elsewhere in the organization."

```mermaid
graph TB
    subgraph "组织影响模式的分类"
        direction TB
        C1["第一类：内化影响<br/>改变态度、习惯、心态"]
        C2["第二类：外部施加<br/>传递他人做出的决策"]
    end

    C1 --> A1[组织认同<br/>Organizational Identification]
    C1 --> A2[效率准则<br/>Efficiency Criterion]
    C1 --> A3[培训<br/>Training]

    C2 --> B1[权威<br/>Authority]
    C2 --> B2[建议与信息<br/>Advice & Information]

    A1 & A2 & A3 & B1 & B2 --> R["塑造成员决策前提<br/>→ 使有限理性个体做出<br/>符合组织目标的决策"]

    style C1 fill:#e3f2fd
    style C2 fill:#fce4ec
    style R fill:#e8f5e9
```

Simon 的表述极简但含义深刻：**第一类是"改变人"——通过培训、文化和价值观使成员自动做出有利于组织的决策；第二类是"改变输入"——通过权威和建议系统向成员提供已经设定好的决策前提。**

## 核心构成要素

### 要素一：组织认同（Organizational Loyalty / Identification）

> "It is a prevalent characteristic of human behavior that members of an organized group tend to identify with that group. In making decisions their organizational loyalty leads them to evaluate alternative courses of action in terms of the consequences of their action for the group."

当成员认同组织时，他们会**自动**以组织的视角评估备选方案——无需上级的指令。这是最强大但也最不可控的影响方式。详见 [[wiki/concepts/organizational-identification.md|组织认同]]。

### 要素二：效率准则（Efficiency Criterion）

效率准则要求：在给定资源下选择最大化结果的方式，或在给定结果下选择最小化资源投入的方式。详见 [[wiki/concepts/efficiency-criterion.md|效率准则]]。

### 要素三：培训（Training）

培训通过内化决策的知识、技能和价值观，使成员在没有外部指令的情况下做出正确判断。Simon 特别强调培训的作用——它填补了权威无法覆盖的决策空白。

### 要素四：权威（Authority）

> "A subordinate is said to accept authority whenever he permits his behavior to be guided by the decision of a superior, without independently examining the merits of that decision."

权威是最直接的影响方式：上级做出决策，下级执行，无需重新检验。详见 [[wiki/concepts/authority-in-organizations.md|组织权威]]。

### 要素五：建议与信息（Advice and Information）

建议与信息与权威的关键区别在于：**建议不强迫接受。** 建议的接收者仍然保留判断权——他可以选择采纳、修改或拒绝建议。这包括参谋部门的分析报告、信息系统提供的统计数据、专家的技术意见。

## 工作原理

五种影响方式不是互斥的——它们在实践中协同运作：

1. **培训 + 认同**建立成员的"默认决策框架"——使其在没有外部输入时也有方向
2. **权威**在需要快速协调时提供直接指令——当常规框架不足时
3. **建议与信息**为权威决策提供事实基础——同时为被授权者提供决策所需的专业知识
4. **效率准则**为所有决策提供统一的评判标准——确保不同影响方式指向同一方向

Simon 特别强调：**有效的组织不是选择一个影响模式而排斥其他，而是同时运用所有五种模式的组合。** 过度依赖权威会扼杀主动性和创造力；过度依赖认同可能导致部门主义；缺乏效率准则则使决策缺乏统一标准。

## 适用条件

- 组织面临复杂的决策环境，无法预编所有应对程序
- 成员需要一定的自主裁量空间
- 组织追求长期有效性而非仅短期服从
- 任务相互依赖程度高，需要成员之间的决策协调

## 局限性

1. **各模式之间的张力**：权威与建议之间、权威与认同之间都存在天然张力。命令式权威可能削弱认同感；过度培训可能挑战权威。
2. **组织认同的"双刃剑"效应**：认同可以使成员自动做出符合组织利益的决策，但也可能导致部门本位主义——成员更关心"本部门的利益"而非组织整体利益。
3. **培训与正式化的替代关系**：培训越充分，需要的权威干预越少，但培训也耗时且昂贵——组织需要在培训投入与权威控制之间平衡。

## 支撑概念

- [[wiki/frameworks/bounded-rationality.md|有限理性]]：组织影响模式的根本原因——因为个体理性有限，组织才需要系统性地影响成员的决策前提
- [[wiki/concepts/administrative-man.md|行政人]]：被这些影响模式塑造的决策主体

## 常见误区

- **误区：过度依赖单一影响模式（尤其是权威）**：Simon 明确强调五种模式是协同运作的，最有效的组织同时运用所有模式的组合。但管理者最容易陷入的误区是——遇到执行力问题时本能地增加权威和指令控制。过度依赖权威会侵蚀认同、抑制培训效果、使建议系统流于形式。HR 在诊断组织问题时，不应只看到"指令是否传达"，而应评估五种影响模式的健康度。
- **误区：忽视培训的"内化决策前提"功能，将培训窄化为技能传授**：Simon 的核心洞见是培训通过内化知识、技能和价值观，使成员在没有外部指令的情况下也能做出符合组织目标的决策——这是权威无法覆盖的决策空白。HR 如果只把培训视为"教技能"的短期活动，而忽略了它在塑造成员默认决策框架方面的作用，就浪费了培训最强大的组织影响功能。
- **误区：低估组织认同的"双刃剑"效应**：组织认同是五种影响模式中最强大但也最不可控的。当员工过度认同本部门而非整个组织时，认同反而导致部门本位主义和地盘保护行为。HR 在推动文化建设时，如果只强调"团队认同"而不培育"组织整体认同"的大局观，结果可能是部门墙越建越厚。


## 实践含义

在组织设计与文化塑造中，HR 应有意识地组合五种影响模式来引导员工决策。例如，在推行新战略时，通过培训（模式5）统一认知前提，通过信息共享（模式4）提供决策支持，同时建立明确的权威链（模式1）以保证关键决策效率。HR 还需评估组织当前影响模式的结构性失衡——例如过度依赖权威而忽视认同或培训，可能导致员工被动服从而非主动贡献。

在员工发展与绩效管理实践中，HR 可以利用效率准则（模式3）培养成本意识，通过组织认同（模式2）强化使命感。例如，在领导者选拔中考察其"认同影响力"——即能否在团队中培育共同目标感。培训设计应优先开发使员工内化效率准则的案例教学。同时在绩效反馈环节，管理者应结合信息建议（模式4）而非单纯下达指令，以提升员工决策质量与承诺度。

## 参考文献

- Simon, H.A. (1947/1997). *Administrative Behavior* (4th ed.). Free Press. ChI, ChVII, ChVIII, ChIX, ChX.
