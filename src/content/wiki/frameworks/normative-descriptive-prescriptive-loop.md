---

type: framework

title: "规范-描述-干预循环(Normative–Descriptive–Prescriptive Loop)"

aliases: ["NDP loop", "BDR methodology", "规范-描述-干预框架", "行为决策研究方法论"]

description: "行为决策研究的核心方法论框架:规范分析确定理性基准,描述研究评估实际行为,干预设计弥合差距,形成迭代反馈循环"

domains: ["psychology", "decision-making", "HR-analytics", "research-methods", "policy"]


has_failure_modes: true

sources:

  - "Fischhoff (2012): Chapter 1"

  - "Fischhoff (2012): Chapter 16"

status: stable

created: 2026-07-05

updated: 2026-07-05

prerequisites:

  - "behavioral-decision-research"

leads_to:

  - "competence-assessment-approach"

  - "mental-models-approach"

related_concepts:

  - "[[wiki/concepts/behavioral-decision-research.md]]"

  - "[[wiki/concepts/curse-of-context-and-cleverness.md]]"

  - "[[wiki/concepts/decision-making-competence.md]]"

  - "[[wiki/concepts/materiality-standard.md]]"

  - "[[wiki/concepts/mental-models-approach.md]]"

  - "[[wiki/concepts/value-elicitation.md]]"

related_frameworks:

  - "[[wiki/frameworks/judgment-decision-making.md]]"

  - "[[wiki/frameworks/competence-assessment-approach.md]]"

related_cases:

  - "[[wiki/cases/fischhoff-graduate-admissions-dawes.md]]"

  - "[[wiki/cases/fischhoff-saw-palmetto.md]]"

  - "[[wiki/cases/fischhoff-plan-b.md]]"

source_lines:
  - [427, 785]
  - [5147, 5479]
---

# 规范-描述-干预循环(Normative–Descriptive–Prescriptive Loop)

## 书中定义(原文)

> "The study of judgment and decision making entails three interrelated forms of research: (1) normative analysis, identifying the be..."
>
> — Fischhoff (2012), Ch1, Ch16

NDP（规范-描述-干预）循环是行为决策研究的方法论内核，描述了从建立理性标准（规范分析）、到实证研究实际行为（描述分析）、再到设计干预方案（干预分析）的完整研究逻辑。

## 框架定位



规范-描述-干预循环是行为决策研究的核心方法论框架：以规范分析识别理性选择，以描述研究评估实际行为，以干预设计弥合差距，并通过迭代反馈实现自我修正。



## 框架全景



```mermaid

graph LR

    A[规范分析<br/>Normative Analysis<br/>'应该怎么做'] --> B[描述研究<br/>Descriptive Study<br/>'实际怎么做']

    B --> C[干预设计<br/>Prescriptive Intervention<br/>'如何改进']

    C -.->|反馈循环| A

    C --> D[评估效果]

    D -->|有效| E[采纳]

    D -->|无效| A

```



## 核心构成要素



### 要素 1：规范分析（Normative Analysis）



规范分析使用决策理论（如期望效用理论、贝叶斯更新、决策树分析）来确定在给定信念和偏好下，理性行动者的最优选择。它描述的是"决策应该如何做出"，而非"如何实际做出"。



**关键问题**：

- 在这个决策情境中，关键选项有哪些？

- 每个选项的可能结果和概率是什么？

- 决策者的真实关切和价值观是什么？

- 理性选择是什么？



### 要素 2：描述研究（Descriptive Study）



描述研究通过实证方法（实验、调查、观察、访谈）评估人们在决策情境中的实际行为，并用与规范分析相容的术语进行比较。



**关键问题**：

- 人们实际如何理解该决策？（他们使用的框架）

- 人们实际掌握了哪些信息？忽略了哪些？

- 人们实际使用了哪些决策规则？

- 实际选择与规范推荐的差距在哪些维度上？



### 要素 3：干预设计（Prescriptive Intervention）



干预设计旨在帮助人们弥合规范理想与描述现实之间的关键差距。干预可以是信息性的（提供更好的信息）、结构性的（改变选择架构）或教育性的（培训决策技能）。



**关键问题**：

- 差距的性质是什么？（知识缺失？理解偏差？激励错位？）

- 哪种干预方式最有可能弥合这一特定差距？

- 干预是否会产生意想不到的副作用？

- 干预效果如何评估？



### 要素 4：迭代反馈（Iterative Feedback）



这是 NDP 循环区别于线性"基准-诊断-治疗"模型的关键特征。当干预失败时，问题可能源于任意一个前序阶段：



| 失败来源 | 诊断问题 | 示例 |

|:---------|:---------|:-----|

| 规范分析不准确 | 规范模型未反映决策者的真实关切 | 风险决策中未纳入非金钱因素 |

| 描述研究不充分 | 描述方法未捕捉决策者的真实视角 | 封闭式问卷未能发现用户的认知框架 |

| 干预设计不当 | 干预策略未针对真实的差距来源 | 提供更多信息但问题在于激励而非知识 |



## 工作原理



### Step 1: 规范建模



使用决策分析工具（决策树、影响图、多属性效用分析）将决策问题形式化。这一步骤定义了"知情理性决策"的标准。



### Step 2: 描述性评估



用经验方法评估目标人群的实际决策表现。关键是将描述结果以规范模型可比较的维度表达——例如，不是简单报告"人们做了 A 选择"，而是报告"在规范模型下，A 选择的预期效用比 B 低 X%，但 70% 的人选择了 A"。



### Step 3: 差距分析



识别规范基准与实际行为之间的关键差距。不是所有差距都是需要干预的——只有那些对决策质量有实质性影响的差距才值得优先处理（参见[[wiki/concepts/materiality-standard.md]]）。



### Step 4: 干预设计与测试



基于差距的性质设计干预方案。Fischhoff（2012, Ch1）提出了五种诊断假设来指导干预选择（参见[[wiki/concepts/behavioral-decision-research.md]]中的五种诊断假设）。



### Step 5: 评估与迭代



衡量干预效果，并根据结果决定是否调整规范分析、描述方法或干预策略本身。



## 适用条件



- **存在明确的规范基准**：当决策问题能够用决策理论工具形式化，存在可识别的"更好选择"时

- **决策质量可衡量**：当决策的结果或过程可以量化评估时

- **干预空间可行**：当研究者或从业者有能力影响决策环境时

- **跨领域应用**：适用于医疗决策、环境决策、金融决策、管理决策等



## 局限性



1. **规范模型的简化性**：规范模型(如期望效用理论)本身是简化的，可能遗漏决策者关心的非货币因素。当规范分析本身有缺陷时，整个框架的基础就不牢固。

2. **描述方法的干扰性**：测量本身可能改变被测量的行为（参见[[wiki/concepts/curse-of-context-and-cleverness.md]]）。

3. **干预的副作用**：旨在改善决策的干预可能产生预料之外的负面效果（如过度监管削弱自主性）。

4. **资源密集**：完整的 NDP 循环需要大量研究投入，不适合快速决策场景。

5. **文化依赖性**：规范基准和描述发现可能在不同文化中存在显著差异。



## 支撑概念



- [[wiki/concepts/behavioral-decision-research.md]] — NDP 循环的理论基础

- [[wiki/concepts/decision-making-competence.md]] — 描述研究中的个体差异测量

- [[wiki/concepts/value-elicitation.md]] — 规范分析中价值观引出的挑战

- [[wiki/concepts/materiality-standard.md]] — 确定"哪些差距最重要"

- [[wiki/concepts/mental-models-approach.md]] — 描述研究的具体方法论实现



## 关联案例



- [[wiki/cases/fischhoff-graduate-admissions-dawes.md]] — 规范模型预测专家判断

- [[wiki/cases/fischhoff-saw-palmetto.md]] — 三步骤政策分析

- [[wiki/cases/fischhoff-plan-b.md]] — 青少年决策能力的规范与描述分析



## 常见失败模式



### 失败模式一：跳过描述阶段——直接从规范分析跳到干预设计



- **表现**：发现"人们应该这样做"（规范）和"人们实际没这样做"之间的差距后，不通过系统性的描述研究理解差距的原因，就仓促设计干预方案。常见于 HR 政策设计中——HR 团队直接基于"最佳实践"设计和实施新政策，跳过了对员工实际行为模式和认知框架的诊断

- **后果**：干预没有对准真实的差距来源。Fischhoff 的五种诊断假设表明：差距可能源于知识缺失、理解偏差、激励错位、能力不足或环境限制——每种原因需要不同的干预策略。跳过描述研究等于"未诊断就开始治疗"

- **典型案例**：公司发现员工退休储蓄参与率低（描述），直接设计了一场"金融知识培训"（干预），但真实原因可能是默认选项设置不合理（规范-描述差距的来源在激励层面而非知识层面）

- **避免方法**：在规范分析和干预设计之间，强制设置"描述研究"环节——通过观察、访谈、实验了解目标群体的真实决策框架。最小可行方法是 Fischhoff 的"心智模型方法"（mental models approach）

- **来源**：Fischhoff (2012), Ch1, Ch16



### 失败模式二：将 NDP 循环视为单向线性流程而非迭代循环



- **表现**：一次规范-描述-干预流程走完后就结束——认为干预要么有效要么无效，没有建立效果评估和迭代修正机制

- **后果**：当干预失败时，无法溯源问题出在哪个阶段——是规范模型有误？描述方法未捕捉真实情况？还是干预策略不对？Fischhoff 强调 NDP 的核心价值在于迭代性：当干预失败，需要回溯重新审视规范假设或描述方法

- **避免方法**：每次 NDP 流程至少预留"效果评估 → 溯源 → 迭代"的预算。在设计干预时就制定评估标准，并明确如果干预失败，回溯到哪个阶段重新开始

- **来源**：Fischhoff (2012), Ch1



### 失败模式三：过度依赖规范模型——将"规范"等同于"绝对正确"



- **表现**：将规范分析使用的决策理论模型（如期望效用理论、BSC 平衡计分卡）视为不可挑战的"理性基准"，忽视了这些模型本身是简化的事实

- **后果**：规范模型可能遗漏决策者关心的非货币因素（公平、尊严、关系、文化价值）。如果规范分析的假设有问题（例如假设员工只关注经济收益），整个框架的基础就不牢固。所有后续的"描述差距"和"干预设计"都建立在一个不恰当的基准之上

- **避免方法**：规范分析阶段保持审慎——问自己：这个规范模型确实捕捉了这一决策情境的核心价值维度吗？是否有其他合理规范模型能更好地反映决策者的真实关切？在跨文化 HD 实践中，规范模型更需要本地化校准

- **来源**：Fischhoff (2012), Ch1, Ch16



## 实践含义



在 HR 分析（People Analytics）项目中，该循环提供了严谨的方法论基础：首先构建"理想"人才管理流程或指标（规范），然后通过数据采集与诊断发现实际行为偏差（描述），最后设计干预措施推动改进（干预），并循环迭代。例如，在招聘流程中，先定义标准化的面试评分规则（规范），再收集面试官实际打分记录并对比，发现"光环效应"等偏差后，设计结构化评分培训与校准会（干预），并追踪后续偏差收敛。



在薪酬与绩效制度设计时，HR 可通过该循环验证制度有效性：先基于公平理论与战略目标设定理想薪酬结构（规范），描述员工实际感受与组织效率指标（描述），发现差距后设计程序公平干预（如沟通透明化、申诉渠道），再评估干预效果并重新审视规范假设。这种方法使 HR 政策持续优化而非一次制定即终稿，有助于提升员工对制度的信任与接受度。



## 参考文献



- Fischhoff, B. (2012). *Judgment and Decision Making*. Earthscan.

- Edwards, W. (1954). The theory of decision making. *Psychological Bulletin*, 51(4), 380-417.

- Kahneman, D., & Tversky, A. (1979). Prospect theory. *Econometrica*, 47(2), 263-291.

