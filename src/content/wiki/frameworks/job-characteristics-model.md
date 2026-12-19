---
type: framework
title: Job Characteristics Model (JCM)
aliases:
  - JCM
  - job design model
  - 工作特征模型
description: The Job Characteristics Model describes jobs in terms of five core dimensions—skill variety, task identity, task
  significance, autonomy, and feedback—that create three critical psychological states leading to improved motivation, performance,
  and satisfaction.
domains:
  - organizational-behavior
  - hr
  - management
tags:
  - motivation
sources:
- 'Robbins & Judge (2019): Chapter 8'
source_lines:
  - 16276
  - 16450
status: stable
created: 2026-07-05
updated: 2026-07-08
related_concepts:
  - "[[wiki/frameworks/employee-engagement.md]]"
  - "[[wiki/concepts/job-attitudes.md]]"
  - "[[wiki/concepts/motivation-applications.md]]"
  - "[[wiki/concepts/motivation-theories.md]]"
  - "[[wiki/playbooks/job-crafting.md]]"
  - "[[wiki/concepts/contextual-performance.md]]"
  - "[[wiki/concepts/job-enrichment.md]]"
  - "[[wiki/concepts/job-design.md]]"
  - "[[wiki/concepts/job-crafting.md]]"
related_frameworks:
- "[[wiki/frameworks/employee-engagement.md]]"
related_cases: []
---
# Job Characteristics Model (JCM)
## 书中定义(原文)

The Job Characteristics Model (JCM), developed by Hackman and Oldham, describes how five core job dimensions create three critical psychological states that produce improved work outcomes, moderated by individual differences in growth need strength.

## 框架全景

```mermaid
graph LR
    subgraph "Core Job Dimensions"
        SV["Skill Variety"]
        TI["Task Identity"]
        TS["Task Significance"]
        AU["Autonomy"]
        FB["Feedback"]
    end
    subgraph "Psychological States"
        MEAN["Experienced Meaningfulness"]
        RESP["Experienced Responsibility"]
        KNOW["Knowledge of Results"]
    end
    subgraph "Outcomes"
        MOT["High Internal Motivation"]
        PERF["Quality Performance"]
        SAT["Satisfaction"]
        LOWA["Low Absenteeism & Turnover"]
    end
    SV --> MEAN
    TI --> MEAN
    TS --> MEAN
    AU --> RESP
    FB --> KNOW
    MEAN --> MOT
    MEAN --> PERF
    MEAN --> SAT
    RESP --> MOT
    RESP --> PERF
    KNOW --> MOT
    KNOW --> PERF
    GNS["Growth Need Strength"] -.-> MOT
    GNS -.-> PERF
```

## 核心构成要素

### Five Core Job Dimensions

1. **Skill Variety (技能多样性)**: The degree to which a job requires a variety of different activities using specialized skills and talents. High variety engages more of the person's capabilities.

2. **Task Identity (任务完整性)**: The degree to which a job requires completion of a whole and identifiable piece of work—doing a job from beginning to end with a visible outcome.

3. **Task Significance (任务重要性)**: The degree to which a job has a substantial impact on the lives or work of other people—whether in the immediate organization or the external environment.

4. **Autonomy (自主性)**: The degree to which a job provides substantial freedom, independence, and discretion to the individual in scheduling work and determining procedures. Autonomy creates a sense of personal responsibility for outcomes.

5. **Feedback (反馈)**: The degree to which carrying out work activities required by the job results in the individual obtaining direct and clear information about the effectiveness of their performance. Feedback from the job itself is more powerful than feedback from supervisors.

### Three Critical Psychological States

- **Experienced meaningfulness of work**: The degree to which the individual experiences the work as generally meaningful, valuable, and worthwhile. Created by skill variety, task identity, and task significance.
- **Experienced responsibility for outcomes**: The degree to which the individual feels personally accountable for the results of the work. Created by autonomy.
- **Knowledge of actual results**: The degree to which the individual knows and understands, on a continuous basis, how effectively they are performing. Created by feedback.

### Motivating Potential Score (MPS)

The five dimensions combine into a single predictive index:

> MPS = (Skill Variety + Task Identity + Task Significance) ÷ 3 × Autonomy × Feedback

Jobs high on at least one of the three meaningfulness dimensions, and high on both autonomy and feedback, have high motivating potential.

### Moderators

The model's effectiveness depends on individual differences, primarily growth need strength—the degree to which individuals desire personal challenge, accomplishment, and learning. Employees with high growth need strength respond most positively to enriched jobs. Additional moderators include knowledge and skill (must be capable of performing enriched work) and context satisfaction (satisfaction with pay, supervision, and coworkers affects receptiveness to enrichment).

## 工作原理

The JCM operates through psychological mechanisms rather than direct behavior modification. By designing jobs with high levels of the five core dimensions, organizations create conditions in which employees naturally experience their work as meaningful, feel accountable, and receive performance information. These psychological states produce internal work motivation—motivation that is self-generated and self-sustaining rather than dependent on external rewards.

The practical application is job redesign: systematically assessing existing jobs against the five dimensions and modifying them to increase motivating potential. This can involve combining tasks (increasing skill variety and task identity), forming natural work units (increasing task identity and significance), establishing client relationships (increasing skill variety, autonomy, and feedback), expanding jobs vertically (increasing autonomy), and opening feedback channels.

## 适用条件

1. **Manufacturing and production roles**: Particularly effective for countering the demotivating effects of extreme specialization
2. **Knowledge work**: Aligns with needs for autonomy and meaningful work
3. **Service roles**: Task significance is naturally high when employees see customer impact
4. **Not applicable**: Jobs where enrichment is technically impossible, employees lack requisite skills, or growth need strength is low

## 局限性

1. **Individual differences**: Not all employees desire enriched jobs; individual growth need strength and context satisfaction moderate effectiveness
2. **Implementation complexity**: Comprehensive job redesign is organizationally disruptive and requires sustained management commitment
3. **Measurement challenges**: The MPS formula implies strict multiplicative relationships that may not hold empirically in all contexts
4. **Global applicability**: The model reflects Western assumptions about autonomy and meaningfulness that may not translate universally

## 支撑概念

- [[wiki/concepts/motivation-theories.md]] — Self-determination theory, goal-setting, and expectancy theory underpin JCM predictions
- [[wiki/concepts/motivation-applications.md]] — Practical applications including job rotation, enrichment, and relational design
- [[wiki/concepts/job-attitudes.md]] — Job satisfaction as a key JCM outcome
- [[wiki/concepts/employee-engagement.md]] — Engagement as a broader outcome of enriched work design

## 关联案例

The JCM has been applied extensively in manufacturing (Volvo's team-based assembly), healthcare (nursing role redesign), and technology (agile development practices that increase autonomy and feedback). The model provides the theoretical foundation for modern job crafting and work design interventions.

## 实践含义

对于人力资源从业者而言，工作特征模型提供了设计高激励性岗位的理论框架。在岗位分析与再设计中，HR可借助五项核心维度诊断现有工作的激励潜力，并通过工作丰富化、轮岗、任务合并等方式提升技能多样性与任务完整性；例如在生产管理中赋予员工从原料到成品全流程的可见性，或在服务岗位中增设客户反馈渠道以强化任务重要性。招聘环节可引入成长需求强度（Growth Need Strength）测评，为高挑战岗位筛选更匹配的候选人；培训开发则围绕三个心理状态设计课程，如通过角色模拟让员工体验工作意义，通过授权培训增强对结果的责任感。

在绩效管理、薪酬决策和组织发展层面，JCM同样具有操作价值：将自主性和反馈融入绩效考核周期，分阶段给予员工过程控制权和及时的结果反馈，能显著提升对实际结果的感知；薪酬设计中可考虑将激励性奖金与岗位的激励潜力分数挂钩。组织发展实践者可将MPS公式作为岗位评估的量化工具，优先改善低分岗位，同时注意成长需求强度这一调节变量——对高成长需求员工实施工作丰富化，对低成长需求员工则侧重团队协作与流程优化，从而实现差异化激励。

## 常见误区

- **误区：追求 MPS 公式的"最高分"而非平衡设计**: 有些 HR 将 MPS（激励潜力分数）公式视为优化目标，试图在五个维度上都做到最高。实际上，公式中的乘法关系意味着提升瓶颈维度比锦上添花更有效。同时，不是所有岗位都需要高 MPS——对于标准化操作岗位，过度丰富化可能导致角色混淆和效率降低。
- **误区：忽略成长需求强度的调节作用**: 工作丰富化并非对所有员工都有效。HR 在推广 JCM 时，常将工作丰富化视为"标配改革"，忽略了低成长需求强度的员工可能对高度丰富化的岗位感到焦虑和压力。应根据团队构成差异化实施工作再设计策略。
- **误区：将 JCM 作为孤立的岗位设计工具而非系统变革**: 许多 HR 只调整岗位的核心维度（如增加技能多样性），却不改变与之配套的薪酬、培训、绩效管理系统。这种孤立应用的效果难以持久——比如增加了自主性但绩效评估仍依赖严格的过程监控，员工收到的信号是矛盾的。

## 参考文献
- Robbins & Judge (2019): Chapter 8
- Wrzesniewski, A. & Dutton, J.E. (2001). Crafting a Job: Revisioning Employees as Active Crafters of Their Work. Academy of Management Review, 26(2), 179-201.
- Zhang, F. & Parker, S.K. (2018). Reorienting job crafting research: A hierarchical structure of job crafting concepts and integrative review. Journal of Organizational Behavior, 40(2), 126-146.
