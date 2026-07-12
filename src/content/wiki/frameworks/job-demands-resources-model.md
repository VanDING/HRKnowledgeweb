---
type: framework
title: 工作需求-资源模型（Job Demands-Resources Model, JD-R）
aliases:
- JD-R Model
- Job Demands-Resources Theory
description: 解释工作压力与投入的双路径模型——健康损耗路径与动机激发路径，核心假设是工作资源可缓冲高需求对倦怠的影响
domains:
- wellbeing
- organization-dev
tags:
- occupational-stress
- burnout
- work-engagement
- employee-wellbeing
sources:
- Wikipedia, Job demands-resources model
has_failure_modes: true
related_concepts:
- "[[wiki/concepts/burnout.md]]"
- "[[wiki/concepts/employee-wellbeing.md]]"
related_frameworks:
- "[[wiki/frameworks/maslach-burnout-inventory.md]]"
- "[[wiki/frameworks/job-strain.md]]"
- "[[wiki/frameworks/employee-engagement.md]]"
status: draft
created: 2026-07-08
updated: 2026-07-08
---
# 工作需求-资源模型（JD-R）

## 来源原文

> The JD-R model suggests that strain is a response to imbalance between demands on the individual and the resources he or she has to deal with those demands. [...] Whereas every occupation may have its own specific risk factors associated with job stress, these factors can be classified in two general categories: job demands and job resources.
>
> — Wikipedia, Job demands-resources model

JD-R 模型由 Bakker 与 Demerouti（2001, 2007）提出，作为对需求-控制模型和付出-回报失衡模型的替代方案。其核心前提是：无论具体职业如何，所有工作特征都可以归入"工作需求"和"工作资源"两个通用类别。

## 核心组件

### 工作需求（Job Demands）
工作中需要持续付出生理或心理努力的方面，包括工作压力、情感需求、角色冲突等。高需求本身不一定有害，但长期高需求若缺乏资源缓冲，会通过**健康损耗路径**导致倦怠和健康问题。

### 工作资源（Job Resources）
工作中帮助实现目标、降低需求成本、或促进个人成长的因素，包括自主性、社会支持、绩效反馈、职业发展机会、主管辅导等。资源通过**动机激发路径**提升工作投入和绩效。

### 个人资源（Personal Resources）
区别于工作场所资源，指员工自带的心理资本——自我效能感、乐观、韧性等（Huang et al., 2016）。个人资源在需求-资源动态中起中介作用。

## 运作机制

```mermaid
graph LR
    JD[工作需求] --> HIP[健康损耗路径]
    HIP --> BO[倦怠/健康问题]
    JR[工作资源] --> MP[动机激发路径]
    MP --> ENG[工作投入/绩效]
    JR -->|缓冲效应| JD
```

**双路径假设**：
- **健康损耗路径**：高工作需求 → 持续耗竭 → 倦怠与健康问题
- **动机激发路径**：高工作资源 → 内在/外在动机 → 高投入、低犬儒主义、卓越绩效

**缓冲效应**：工作资源可缓冲高需求对倦怠的影响。例如，当面临高情感需求时，同事的社会支持变得更加关键（Bakker et al., 2005）。不过，缓冲效应的实际效应量通常较小（平均解释约 0.5% 的变异，Bakker et al., 2010）。

**资源突显假说**：基于资源保存理论（Hobfoll, 2001），资源在高需求情境下获得其动机突显性——当员工面临高压时，可用资源变得更具价值。

## 优缺点

### 优势
- 适用于所有职业，不受特定需求/资源限制
- 同时纳入消极（倦怠）和积极（投入）结果变量
- 可灵活纳入特定职业的工作特征
- 可作为人力资源管理诊断工具

### 局限
- 需求-资源交互效应在实践中较小
- 最新研究（Bakker & Demerouti, 2016）指出需求有时可具有积极挑战性
- 需求与资源的累积效应（增益螺旋/损耗螺旋）机制尚不清晰

## 适用条件
- 组织层面的员工健康诊断与干预设计
- 工作重塑（job crafting）干预——通过调整需求和资源改善匹配
- 适用于从医疗、教育到制造业的广泛行业

## 相关案例
- 暂无

## 常见失败模式

### 失败模式一：忽视双路径之间的交互效应

- **表现**：在应用JD-R模型进行组织诊断时，将健康损耗路径（demands→倦怠）和动机激发路径（resources→投入）视为两条独立运行、互不影响的平行通道，分别测量需求水平和资源水平
- **后果**：JD-R的核心价值恰恰在于双路径的交互——工作资源在高需求情境下具有"缓冲效应"（buffer effect），即当工作要求很高时，资源的动机突显性达到最大（Bakker et al., 2010）。若忽视这种交互，JD-R诊断就退化成了两个独立的相关性分析，丧失了作为"压力管理诊断工具"的独特优势
- **避免方法**：在JD-R诊断中不仅看需求和资源的"主效应"，更要测量两者的交互项——识别"哪些资源在哪些高需求情境下最有效"
- **来源**：Bakker, A.B. & Demerouti, E. (2007), JMP; Demerouti et al. (2001), JAP

### 失败模式二：只关注Demands端（减少需求），忽视Resources端（增加资源）

- **表现**：组织应用JD-R模型时，重心完全落在"降低工作需求"——减少工作量、降低情感需求、减轻时间压力
- **后果**：JD-R模型包含两条路径——减少需求只是"止损"，而增加资源是"激活"。如果只减少需求而不增加资源，员工虽然不会倦怠，但也无法投入。动机激发路径（资源→投入→绩效）需要组织主动建设资源——自主性、社会支持、反馈、发展机会
- **避免方法**：JD-R干预必须同时覆盖"降低需求"和"增加资源"两个方面。对于资源水平低的岗位（如事务性工作），增加资源（工作重塑、反馈机制）可能比减少需求更有效
- **来源**：Bakker, A.B. & Demerouti, E. (2007), JMP; Bakker & Demerouti (2016), JOOP

### 失败模式三：将JD-R用作静态的一次性诊断

- **表现**：做一次JD-R问卷调查，生成一份报告，然后就结束了——将JD-R视为"年度健康检查"
- **后果**：JD-R的本质是动态理论——需求和资源会随时间相互影响，形成"增益螺旋"（资源→投入→更多资源）和"损耗螺旋"（需求→倦怠→更多障碍）。一次性横截面诊断无法捕捉这些动态过程，也无法区分"因果关系"和"相关关系"
- **避免方法**：建议纵向追踪设计（至少两轮测量，间隔6-12个月），不仅看"当前水平"，更看"变化轨迹"——哪些需求在上升？哪些资源在流失？
- **来源**：Bakker & Demerouti (2016), JD-R Theory: Taking Stock and Looking Forward; Wikipedia, Job demands-resources model

## 参考文献
- Bakker, A.B.; Demerouti, E. (2007). "The Job Demands-Resources model: State of the art". Journal of Managerial Psychology, 22(3), 309–328.
- Demerouti, E.; Bakker, A.B.; Nachreiner, F.; Schaufeli, W.B. (2001). "The job demands-resources model of burnout". Journal of Applied Psychology, 86(3), 499–512.
- Bakker, A.B.; Demerouti, E. (2016). "Job Demands–Resources Theory: Taking Stock and Looking Forward". Journal of Occupational Health Psychology, 22(3), 273–285.
- Wikipedia, Job demands-resources model. Retrieved from https://en.wikipedia.org/wiki/Job_demands-resources_model
