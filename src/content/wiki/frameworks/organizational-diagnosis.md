---
type: framework
title: 组织诊断框架
aliases:
  - Organizational Diagnosis
  - Open Systems Diagnosis
  - 系统诊断模型
description: "Cummings & Worley基于开放系统理论提出的三层面诊断框架——从环境输入到组织, 群体和岗位设计要素再到有效性输出,强调要素间的一致性(alignment)"
domains:
  - organization-development
  - hr-analytics
tags:
  - organization-development
sources:
  - "Ulrich, D. (1997). Human Resource Champions, Ch3"
  - "Cummings & Worley, Organization Development & Change 9e, Ch5-Ch6"
source_lines:
  - [2397, 3506]
status: stable
created: 2026-07-04
updated: 2026-07-21
prerequisites:
  - planned-change-model
leads_to:
  - intervention-design
related_concepts:
  - "[[wiki/concepts/job-design.md]]"
  - "[[wiki/concepts/organization-development.md]]"
  - "[[wiki/concepts/organization-structure.md]]"
  - "[[wiki/concepts/organizational-culture-ob.md]]"
  - "[[wiki/concepts/people-analytics.md]]"
  - "[[wiki/concepts/strategic-hrm.md]]"
  - "[[wiki/concepts/victory-through-organization.md]]"
  - "[[wiki/concepts/outside-in-hr.md]]"
related_frameworks:
  - "[[wiki/frameworks/planned-change-model.md]]"
  - "[[wiki/frameworks/intervention-design.md]]"
  - "[[wiki/frameworks/job-characteristics-model.md]]"
  - "[[wiki/frameworks/ulrich-hr-roles.md]]"
---
# 组织诊断框架

## 书中定义(原文)

Ulrich（1997, Ch3）在 Strategic Partner 角色下提出的组织诊断框架，是 HR 将战略转化为行动的核心机制：

> "The key to moving from strategy to action is organizational diagnosis, that is, the systematic process of identifying the strengths and weaknesses of the organization's current functioning and identifying what changes are needed to accomplish the strategy."
>
> — Ulrich (1997), Human Resource Champions, Ch3, p. 67

> "More strategies are written than acted upon. More visions are created than realized. More missions are espoused than executed. More goals are stated than accomplished. Without creating a disciplined, rigorous, and thorough mechanism for translating aspirations into actions, strategies remain Strategic Plans on Top Shelf (SPOTS)."
>
> — Ulrich (1997), Human Resource Champions, Ch3, p. 57 — SPOTS 框架

Ulrich 的 SPOTS 框架（Strategic Plans on Top Shelf）诊断了战略无法落地的最常见原因：缺乏将战略转化为组织行动的严格机制。诊断本身是一个系统性的过程——识别组织当前运作的优势和劣势，确定战略执行所需要的变革。

## 框架全景

```mermaid
graph TB
    ENV[环境<br/>一般环境 + 任务环境] --> INPUTS[输入]
    INPUTS --> ORG[组织层面<br/>战略·结构·文化·HR系统·技术·测量]
    ORG --> GROUP[群体层面<br/>目标·任务·构成·规范·过程]
    GROUP --> JOB[岗位层面<br/>技能多样性·任务完整性·自主性·反馈]
    ORG --> OUTPUTS[输出<br/>组织绩效·生产力·利益相关者满意度]
    GROUP --> OUTPUTS
    JOB --> OUTPUTS
    OUTPUTS -.->|反馈| INPUTS
```

## 书中定义（原文）

> "Diagnosis is the process of understanding how the organization is currently functioning, and it provides the information necessary to design change interventions."
>
> — Cummings & Worley, *Organization Development & Change* 9e, Ch5

> "Conceptual frameworks that people use to understand organizations are referred to as 'diagnostic models.'"
>
> "The general diagnostic model based on systems theory that underlies most of the OD is called the 'open systems model.'"
>
> — Cummings & Worley, *Organization Development & Change* 9e, Ch5

## 核心构成要素

### 开放系统基础

组织诊断的根本框架是**开放系统模型（Open Systems Model）**——组织存在于更大的外部环境中，从环境获取输入（信息、能量、资源），通过转化过程（社会子系统和技术子系统的互动）将输入转化为输出，输出返回环境形成反馈循环。这一基本逻辑在所有三个诊断层面都适用。

### 组织层面诊断（Organization-Level Diagnosis）

**输入**：
- **一般环境（General Environment）**：社会、技术、经济、生态、政治/监管力量——构成组织运营的宏观背景
- **任务环境（Task Environment/Industry Structure）**：Porter五力模型（供应商力量、买方力量、替代品威胁、进入威胁、竞争者强度）——直接决定竞争压力
- **设定环境（Enacted Environment）**：组织成员对环境的感知和表征——主观解释驱动实际决策

**设计要素**：
- **战略（Strategy）**：组织使用资源（人力、经济、技术）实现目标和竞争优势的方式
- **技术（Technology）**：将输入转化为产品/服务的核心转化过程——包括生产方法、工作流和设备
- **结构（Structure）**：如何将组织工作分解为子单元并协调子单元以完成整体工作
- **测量系统（Measurement Systems）**：收集、评估和传播群体和个体活动信息的方法
- **人力资源系统（Human Resources Systems）**：选择、发展、评估和奖励组织成员的机制
- **组织文化（Organization Culture）**：组织成员共享的基本假设、价值观和规范——既是设计要素（影响行为）也是中间输出

**输出**：组织绩效（财务）、生产力（内部效率）、利益相关者满意度（客户、员工、投资者）

### 群体层面诊断（Group-Level Diagnosis）

**输入**：组织设计（战略、结构、文化等）形成群体工作的前提条件
**设计要素**：目标清晰度、任务结构、团队构成、群体规范、互动过程
**输出**：团队有效性（任务完成、成员满意度、群体存续能力）

### 岗位层面诊断（Job-Level Diagnosis）

**输入**：群体设计（任务结构、规范等）影响个体岗位特征
**设计要素**：技能多样性、任务完整性、任务意义、自主性、反馈（工作特征模型的五个核心维度）
**输出**：个体有效性（绩效、满意度、内在动机、发展）

### 一致性（Alignment）

一致性（Alignment）是诊断框架的核心逻辑——有效性不是取决于单个要素的优劣，而是取决于要素之间的匹配程度：

> "Alignment refers to a characteristic of the relationship between two or more parts. It represents the extent to which the features, operations, and characteristics of one system support the effectiveness of another system."
>
> — Cummings & Worley, *Organization Development & Change* 9e, Ch5

需要诊断的一致关系包括：环境-战略一致性、战略-结构一致性、技术-结构一致性、HR系统-文化一致性、以及跨层面一致性（如组织设计是否支持有效的群体功能）。

## 工作原理

组织诊断的运作逻辑是：**输入→设计要素→输出的因果链**。诊断的核心任务是找出因果链中的"断裂点"——输入与设计要素不匹配之处、设计要素之间的冲突之处、设计要素与期望输出之间的差距。

诊断的起点是**呈现问题（Presenting Problem）**——客户感知到的问题（如"士气低落"、"质量下降"）。但呈现问题通常只是症状——诊断的任务是追溯到根本原因。如果"士气低落"的根本原因是组织文化与战略不一致（战略要求创新但文化惩罚风险承担），那么在士气上做干预只是治标。

诊断在三个层面之间是**嵌套和互动的**。例如，组织层面的结构重组会影响群体层面的团队构成和规范，进而影响岗位层面的任务完整性和自主性特征。有效的诊断必须在所有相关层面进行——仅关注一个层面可能忽略问题的真正来源。

## 适用条件

- 变革的触发问题是系统性的而非孤立事件——需要理解问题在组织系统各层面的根源
- 组织具有基本的透明度和信息可获取性——诊断需要真实数据的支持
- 客户系统愿意参与协作性诊断过程——接受"我们可能需要审视我们创造的系统"而非"找个人来修复这些人"
- 有足够时间进行深入诊断——在极端危机中可能需要先稳定再诊断

## 局限性

- 开放系统模型的抽象性使得诊断结论可能过于一般化——需要结合具体组织的行业和情境特征进行细化
- 模型的因果假设（输入→设计→输出）在现实中更为复杂——设计要素之间存在复杂的双向影响
- 组织文化的诊断最具挑战性——文化是"难以捉摸的"且组织成员通常难以客观审视自己共享的假设
- 诊断本身已是干预——收集数据的过程改变被观察对象的行为，这使得"先诊断后干预"的线性逻辑在现实中更模糊

## 书中案例

- **Application 5.1 Steinway's Strategic Orientation**：组织层面战略诊断——以Steinway钢琴公司为例
- **Application 6.1 Top-Management Team at Ortiv Glass Corporation**：群体层面诊断——高管团队互动模式
- **Application 6.2 Job Design at Pepperdine University**：岗位层面诊断——工作设计分析

## 支撑概念

- [[wiki/concepts/organization-development.md|组织发展（OD）]]：诊断是OD过程的核心阶段
- [[wiki/concepts/job-design.md|工作设计]]：岗位层面诊断的核心内容
- [[wiki/concepts/organizational-culture-ob.md|组织文化]]：诊断的关键设计要素之一
- [[wiki/concepts/organization-structure.md|组织结构]]：组织层面诊断的关键设计要素

## 关联框架

- [[wiki/frameworks/planned-change-model.md|计划变革模型]]：诊断是通用模型的第二阶段
- [[wiki/frameworks/job-characteristics-model.md|工作特征模型（JCM）]]：岗位层面诊断的核心框架
- [[wiki/frameworks/intervention-design.md|OD干预设计]]：诊断的结果指向——干预方案的设计

## 常见误区

- **误区：将诊断视为事先变革的"中立"活动**：Cummings & Worley 明确指出"诊断本身已经是干预"——收集数据的过程会改变被观察对象的行为和预期。员工在接受访谈或填写问卷时，就已经开始思考组织的问题、形成变革预期。HR 如果只把诊断当作"收集数据为后续变革做准备的冷阶段"，而忽略了诊断过程本身对组织的影响，可能会在无意中抬高或降低变革的心理准备度。
- **误区：仅关注呈现问题（Presenting Problem）而忽视根本原因**：客户报告的"士气低落"或"离职率高"通常是症状而非病因。有效的诊断需要追溯到组织系统的根本原因——可能是战略-文化不一致、结构不匹配或测量系统失灵。如果 HR 直接针对呈现问题做干预（"士气低落 → 增加团队建设活动"），就可能错过了真正的杠杆点，最终干预效果有限且不可持续。
- **误区：在单一层面（组织/群体/岗位）进行诊断而忽略跨层面影响**：组织诊断的三层面模型是嵌套且互动的——组织层面的结构重组影响群体层面的团队构成和规范，进而影响岗位层面的任务完整性和自主性。如果 HR 仅关注岗位层面的工作设计而不审视组织战略和文化是否与之对齐，相当于在摇摇晃晃的地基上盖房子。


## 实践含义

在进行组织变革前，HR 应依据三层面诊断框架进行系统性评估。首先，分析组织层面的输入（环境不确定性、战略导向）、设计要素（战略、结构、流程、人力资源体系）与输出（组织绩效）。接着，群体层面诊断群体设计要素（任务分配、群体构成、群体效能）与输出，确保团队结构与任务匹配。最后，个体层面诊断个体岗位设计要素（任务多样性、自治性、反馈、工作丰富度）与个体输出。通过这三层面诊断，HR 可定位问题根因——例如员工满意度低可能源于个体岗位设计不当而非组织文化。

在诊断基础上，HR 应输出"一致性矩阵"呈现各设计要素之间的匹配程度，识别出关键张力点。例如，若组织战略转向创新，但岗位设计仍然强调标准化流程，则产生不一致。HR 需据此设计多层面干预——可能同时涉及组织结构扁平化（组织层）、跨职能团队重组（群体层）、以及工作轮换与扩大化（个体层）。同时，诊断需定期重复，以跟踪干预效果与环境变化，保持组织在动态中持续对齐。

## Ulrich (1997) 补充视角：战略诊断与 SPOTS

### 战略诊断的核心问题

Ulrich（1997）从 HR 作为 Strategic Partner 的角度，提出了一个不同于开放系统模型的组织诊断出发点：诊断的目的是回答**"如何创建一个组织来实现业务目标"**。诊断的起点不是系统理论，而是**战略执行差距**——已制定的战略与未实现的行动之间的鸿沟。

> "HR professionals acted as strategic partners. They were given the task of answering the question a strategic partner must answer: How do we create an organization to accomplish business objectives?"
>
> — Ulrich (1997), Human Resource Champions, Ch3

### SPOTS 框架：避免"顶层搁置战略"

Ulrich 提出了 SPOTS（Strategic Plans On Top Shelf）概念——指那些经过精心制定但从未实施、最终"葬在书架上"的战略。

> "More strategies are written than acted upon. More visions are created than realized. More missions are espoused than executed. More goals are stated than accomplished. Without creating a disciplined, rigorous, and thorough mechanism for translating aspirations into actions, strategies remain Strategic Plans on Top Shelf (SPOTS)."
>
> — Ulrich (1997), Human Resource Champions, Ch3

**SPOTS 的典型症状**：高管团队参加"战略务虚会"，深入讨论竞争策略和资源分配，制定雄心的愿景和使命声明，但这些声明未能涉及组织执行所需的所有流程——最终沦为架子上的文件。

**破解 SPOTS 的方法**：HR 专业人员必须在战略决策之前就将组织议题纳入讨论。诊断不是战略制定后的"对齐检查"，而是战略制定过程中的关键输入。

### 对组织诊断的启示

Ulrich 的战略诊断视角与 Cummings & Worley 的开放系统模型形成互补：

| 维度 | Cummings & Worley | Ulrich (1997) |
|:-----|:------------------|:---------------|
| **诊断起点** | 呈现问题 → 输入-设计-输出 | 战略执行差距 → 组织障碍 |
| **核心问题** | 组织如何运作？ | 如何创建组织实现战略？ |
| **诊断主体** | OD 专业人员主导 | HR + 直线经理**共同**诊断 |
| **聚焦** | 一致性（alignment） | 执行差距（execution gap） |
| **输出** | 干预方案设计 | 组织行动与战略对齐 |

**共同诊断原则**：Ulrich 强调战略伙伴角色要求 HR 与直线经理联合进行组织诊断——不是 HR 独立完成诊断然后将报告提交给业务部门，而是双方从各自角度共同识别组织中阻碍战略执行的障碍。

## 参考文献
- Ulrich, D. (1997). *Human Resource Champions*, Ch3.
- Cummings & Worley, Organization Development & Change 9e, Ch5-Ch6
