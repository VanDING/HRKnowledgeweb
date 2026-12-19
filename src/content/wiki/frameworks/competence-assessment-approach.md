---
type: framework
title: "决策能力评估方法(Competence Assessment Approach)"
aliases: ["competence assessment", "three-step policy analysis", "能力评估方法", "三步骤政策分析"]
description: "评估依赖于公民决策能力的公共政策的系统性方法:规范建模→描述评估→差距分析,为政策设计提供科学基础"
domains: ["psychology", "policy", "risk-management", "HR"]
sources:
  - "Fischhoff (2012): Chapter 17"
source_lines: [5479, 5821]
status: stable
created: 2026-07-05
updated: 2026-07-05
prerequisites:
  - "normative-descriptive-prescriptive-loop"
leads_to:
  - "mental-models-approach"
  - "materiality-standard"
related_concepts:
  - "[[wiki/concepts/behavioral-decision-research.md]]"
  - "[[wiki/concepts/decision-making-competence.md]]"
  - "[[wiki/concepts/materiality-standard.md]]"
  - "[[wiki/concepts/mental-models-approach.md]]"
  - "[[wiki/concepts/value-elicitation.md]]"
related_frameworks:
  - "[[wiki/frameworks/normative-descriptive-prescriptive-loop.md]]"
related_cases:
  - "[[wiki/cases/fischhoff-saw-palmetto.md]]"
  - "[[wiki/cases/fischhoff-carotid-endarterectomy.md]]"
  - "[[wiki/cases/fischhoff-cryptosporidium.md]]"
  - "[[wiki/cases/fischhoff-dirty-bomb-evacuation.md]]"
  - "[[wiki/cases/fischhoff-methylene-chloride.md]]"
  - "[[wiki/cases/fischhoff-plan-b.md]]"
---
# 决策能力评估方法(Competence Assessment Approach)
## 书中定义(原文)

> "An approach to competency-based policy making has three steps: Step 1: Normative analysis. What would a competent decision look like in this situation? Step 2: Descriptive analysis. How do people actually perform? Step 3: Prescriptive analysis. What interventions can bridge the gap?"
>
> — Fischhoff (2012), Ch17

决策能力评估方法是将 NDP 循环应用于公共政策的系统性框架：通过规范分析、描述评估和差距分析，为依赖于公民决策能力的政策提供科学的设计基础。

## 框架全景

```mermaid
graph TD
    subgraph "政策能力评估"
        A[Step 1: 规范分析<br/>NORMATIVE] --> B[Step 2: 描述分析<br/>DESCRIPTIVE]
        B --> C[Step 3: 差距分析<br/>PRESCRIPTIVE]
        C --> D[政策建议]
    end
    
    subgraph "决策核心要素"
        E[选项] --> A
        F[结果预测] --> A
        G[价值观权重] --> A
    end
    
    subgraph "能力维度"
        H[信念评估] --> B
        I[价值评估] --> B
        J[过程评估] --> B
    end
```

## 核心构成要素

### 要素 1：规范分析（Step 1）

使用当前可用的科学知识预测每个选项的结果，用决策者的价值观对结果进行加权，识别"知情理性"选择。

**关键问题**：
- 政策创造了一个什么决策情境？
- 理性决策者在完美信息下会选择什么？
- 不同价值观的理性决策者会有不同的选择吗？

### 要素 2：描述分析（Step 2）

预测在现有政策条件下（信息、激励、约束、社会规范），目标人群实际会做出什么选择。

**关键问题**：
- 目标人群实际如何理解这个决策？
- 他们掌握了什么信息？缺失了什么？
- 他们的信念和价值观是否准确反映了现实？
- 他们的决策过程是否系统？

### 要素 3：差距分析（Step 3）

评估规范理想与现实之间的差距，确定哪些差距对决策质量有实质性影响，并提出针对性的政策调整。

**关键问题**：
- 差距的大小和性质是什么？（信念错误？价值观不一致？过程缺陷？）
- 这些差距是否"实质性"——即它们是否会导致不同的选择？
- 哪些政策调整可以弥合这些差距？
- 如果差距无法弥合，政策是否需要限制选择？

### 要素 4：政策杠杆

Fischhoff（2012, Ch17）提供了一系列可操作的政策杠杆：

| 杠杆类型 | 描述 | 示例 |
|:---------|:-----|:-----|
| **信息要求** | 强制披露关键信息 | 标签、警告、说明书 |
| **决策协助** | 提供决策工具 | 决策辅助、计算器、咨询 |
| **教育提升** | 提高决策能力 | 健康教育、财务素养培训 |
| **选择限制** | 限制或排除某些选项 | 处方药、年龄限制 |
| **默认设计** | 改变选择架构 | 器官捐献默认加入 |

## 工作原理

### Step 1: 规范建模

识别政策相关决策的所有关键要素：可用选项、每个选项的潜在结果（基于科学证据）、结果对决策者的价值和概率，以及不同价值观下的最优选择。

### Step 2: 描述性评估

通过实证研究评估目标人群的：
- **信念**：他们如何理解决策？他们的信念是否准确？（参见[[wiki/concepts/mental-models-approach.md]]）
- **价值观**：他们真正关心什么？价值观是否稳定？（参见[[wiki/concepts/value-elicitation.md]]）
- **过程**：他们的决策过程是否系统？是否受到认知偏差的系统性影响？

### Step 3: 差距分析

比较规范基准（知情理性选择）与描述现实（实际选择），识别关键差距，并确定哪些政策杠杆最有效地弥合这些差距。

## 适用条件

- **政策涉及公民自主决策**：当政策要求公民在知情条件下做出有后果的选择时
- **科学依据充分**：当存在足够的科学知识来预测选项的结果时
- **价值观多元化**：当不同个体的价值观合理不同，且政策应尊重这种多样性时
- **干预可行**：当政策制定者有能力影响信息环境或选择架构时

## 局限性

1. **科学基础的限制**：规范分析依赖于当前的科学知识，而科学本身可能不足或不确定。
2. **价值观测量的困难**：准确引出决策者的价值观是一个挑战（参见[[wiki/concepts/value-elicitation.md]]）。
3. **政策时滞**：从研究到政策实施的时间差可能导致研究结论过时。
4. **政治可行性**：理性政策建议在政治过程中可能被扭曲。
5. **资源要求**：完整的三步骤分析需要大量研究投入，不适用于所有政策问题。

## 支撑概念

- [[wiki/concepts/behavioral-decision-research.md]] — 方法论基础
- [[wiki/concepts/decision-making-competence.md]] — 个体差异测量
- [[wiki/concepts/materiality-standard.md]] — 确定实质性差距
- [[wiki/concepts/mental-models-approach.md]] — 信念评估方法
- [[wiki/concepts/value-elicitation.md]] — 价值观引出方法

## 关联案例

- [[wiki/cases/fischhoff-saw-palmetto.md]] — 膳食补充剂标签政策
- [[wiki/cases/fischhoff-plan-b.md]] — 紧急避孕药非处方化
- [[wiki/cases/fischhoff-carotid-endarterectomy.md]] — 手术知情同意
- [[wiki/cases/fischhoff-dirty-bomb-evacuation.md]] — 疏散政策评估
- [[wiki/cases/fischhoff-methylene-chloride.md]] — 消费品安全沟通
- [[wiki/cases/fischhoff-cryptosporidium.md]] — 传染病警报

## 常见误区

- **误区：跳过规范分析直接进入评估**: 执行该框架时最常犯的错误是在没有明确知情理性选择的规范基准之前就直接开展描述性评估。没有规范的基准，后续的差距无从定义，评估结果只能呈现员工在做什么而无法判断应该做什么。
- **误区：低估价值观测量的复杂性和成本**: HR往往以为通过简单问卷就能获取员工的真实价值观，但 Fischhoff 指出价值观引出（Value Elicitation）本身就是一门精细科学。用粗糙的偏好调查代替系统性的价值观评估，会导致整个差距分析建立在不可靠的基础上。
- **误区：忽视实质性原则——不是所有差距都需要干预**: 在实践中，HR常试图弥合所有规范与现实之间的差距，忽略了一个核心判断：只有当差距导致不同的选择时才是实质性的。不区分实质性与非实质性差距，会导致政策杠杆过度干预，侵犯员工自主选择权。


## 参考文献

- Fischhoff, B. (2012). *Judgment and Decision Making*. Earthscan.
- Fischhoff, B. & Eggers, S. L. (2012). Questions of competence. In B. Fischhoff, *Judgment and Decision Making*.

## 实践含义

该决策能力评估方法为HR实践者提供了系统框架，用以评估和提升员工在自主决策任务中的选择质量。在企业场景中，员工时常面临福利套餐选择、培训课程报名、职业路径规划、弹性工作安排等涉及个人与组织利益的关键决定。借鉴NDP循环，HR可首先进行规范分析，基于组织战略、岗位胜任力与员工价值观明确"理想决策"标准；其次通过描述分析（如问卷、行为数据）掌握员工实际选择规律；最后通过差距分析识别决策障碍的关键环节。基于此，HR可综合运用政策杠杆：如通过信息要求（提供透明比较工具）、决策协助（个性化辅导）、教育提升（决策能力培训）、选择限制（预设合格选项）或默认设计（自动最优配置）来优化决策环境。

具体到各HR领域：在薪酬与福利管理中，采用默认设计（如自动加入退休计划并设合理默认率）能显著提升员工长期储蓄行为；在培训与发展中，通过决策协助与信息要求帮助员工基于能力差距理性选择培训项目，提高培训投资回报率；在绩效管理中，规范分析可设定目标标杆，描述分析评估员工目标设定偏差，差距分析为管理者提供教练干预依据。在组织发展（如推行混合办公政策）中，通过透明沟通与选择架构设计，既尊重员工自主又引导其做出与业务需求匹配的选择。该框架促使HR从"设计制度"转向"设计决策环境"，通过匹配干预策略与决策需求，系统性地提升人力资源政策效果与员工满意度。
