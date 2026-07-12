---
type: concept
title: 通则式 vs. 个体式研究取向(Nomothetic vs. Idiographic Orientation)
aliases:
  - Nomothetic vs. Idiographic
  - 通则式 vs. 个体式
  - 研究取向选择
  - 定性先于定量
description: "Herzberg 有意识选择了个体式(idiographic)取向——先通过深度访谈收集个人叙事,再通过内容分析量化,而非像主流研究那样从预设的量表开始"
domains:
  - research-methodology
  - motivation
tags:
  - Herzberg
  - 方法论
  - 研究设计
  - 定性研究
  - 定量研究
sources:
  - "Herzberg, F., Mausner, B., & Snyderman, B.B. (1959). The Motivation to Work. Wiley, Ch1."
  - "Herzberg, F. (1966). Work and the Nature of Man."
  - "Windelband, W., History and Natural Science, 1894"
  - "Lewin, K., Field Theory in Social Science, 1951"
status: draft
created: 2026-07-04
updated: 2026-07-05
related_concepts:
  - "[[wiki/concepts/f-a-e-complex.md]]"
  - "[[wiki/concepts/sequence-of-events-methodology.md]]"
  - "[[wiki/concepts/origin-two-factor-hypothesis.md]]"
related_frameworks:
  - "[[wiki/frameworks/herzberg-motivation-hygiene-theory.md]]"
related_playbooks:
  - "[[wiki/playbooks/critical-incident-method.md]]"
  - "[[wiki/playbooks/content-analysis-methodology.md]]"
---
# 通则式 vs. 个体式研究取向（Nomothetic vs. Idiographic）

## 共识定义

> **"We felt strongly that a qualitative investigation of the factor-attitude-effect complex was a prerequisite to the quantification of attitudes and effects. Premature quantification might hinder the investigation of the whole complex as it exists for each individual."**
>
> — Herzberg, *The Motivation to Work*, Ch1

## 一句话定义

通则式（Nomothetic）与个体式（Idiographic）是 Herzberg 在本书中明确区分并做出有意识选择的两种研究取向——他拒绝了当时主流的组间比较、量表和观察法，转而通过个体叙事来探索工作态度的因果结构。

## 两种取向的对比

| 维度 | 通则式（Nomothetic） | 个体式（Idiographic） |
|:-----|:--------------------|:--------------------|
| **目标** | 发现群体的平均规律 | 理解个体内部的完整因果关系 |
| **分析单元** | 群体统计值 | 个人经历的整体 |
| **数据来源** | 量表、问卷、标准化测量 | 深度访谈、个人叙事 |
| **先决路径** | 先预设法因素 → 再打分 | 先收集叙事 → 再归纳因素 |
| **弱项** | 个体差异被平均化掩盖 | 难以直接归纳为一般规律 |
| **典型方法** | 组间比较、因子分析 | 关键事件法、内容分析 |
| **Herzberg 的选择** | ❌ 拒绝 | ✅ 采用 |

## 为什么 Herzberg 拒绝通则式取向

### 1. 组间比较法（Group Studies）的三个缺陷

**时间滞后问题**：士气测量和产出测量之间存在时间差。一个在"高士气"组的人可能在离职的那一刻士气极低。

**多单元测量问题**：态度量表由多个条目组成，各条目权重不明。"高士气"分数可能是因为对某几个条目的高度同意，但一个极端的负面感受可能主导整体态度。

**群体平均掩盖个体差异**：即使产出和士气的组间相关系数为 +0.30（统计显著），个体间可能的变异极大，对预测特定个体没有意义。

### 2. 量表测量法（Sealed Measures）的三个缺陷

**预设维度陷阱**：量表迫使被试在研究者预设的维度上回答，而非表达自己的真实经历。如果研究者的预设因素列表与实际影响员工的因素不匹配，结果必然有偏差。

**单维度谬误**：传统量表将满意-不满意视为同一连续体两端——正是这个假设让 155 篇前驱研究产生了矛盾结果。

**社会期待偏差**：当被试知道某个因素（如"金钱"）被视为"庸俗"时，他们可能不诚实地评分。

### 3. 观察研究法（Observational Studies）的局限性

成本高昂（长期观察需要大量资源），观察者效应（霍桑效应表明被观察本身就会改变行为），样本过小。

## Herzberg 的选择：个体式取向的流程

```mermaid
graph LR
    A["问题：工作态度的<br>因果结构是什么？"] --> B["Step 1: 个体叙事<br>（半结构化访谈）"]
    B --> C["Step 2: 内容分析<br>（编码 → 分类）"]
    C --> D["Step 3: 定量验证<br>（频率统计 + 交叉表）"]
    D --> E["Step 4: 发现规律<br>（两组因素独立运作）"]
    
    style A fill:#f9f,stroke:#333
    style E fill:#9cf,stroke:#333
```

> "The nomothetic method aims at the general, the idiographic at the specific; the one seeks laws, the other seeks events."
>
> — Wilhelm Windelband, *History and Natural Science* (1894)

## 学派分歧

在组织研究中，通则式与个体式取向的争论贯穿方法论发展。

**Herzberg (1959) 的个体式取向**：在《The Motivation to Work》中，Herzberg 采用先定性后定量的渐进策略。他通过关键事件访谈（个体式）提炼出满意与不满意因素，再发展为问卷。该方法立足于个人故事，从局部情境中归纳共性，属于典型的个体式路径。

**Lewin (1951) 的场论关联**：Lewin 的场论 (B = f(P, E)) 强调人与环境整体分析，其行动研究让参与者在真实情境中解决问题。Lewin 不拒绝通则，却主张通过理解特定心理情境来理解行为，实质上架起个体与通则的桥梁。

**现代主流 OB 的通则式批评**：当代组织行为学主流偏向大规模调查、实验和元分析，追求统计普遍性与预测力。该取向批评 Herzberg 依赖记忆、缺乏信度。它更愿寻求可推广的法则，如社会交换理论、公平理论等，将个体式研究视为前科学或探索阶段。

**对比**：Herzberg 从具体出发、Lewin 提供折中视域、主流 OB 强调普遍法则，三者对"知识从何而来"持不同认识论立场。

### 对后续研究的影响

Herzberg 的个体式取向是后来**事件系统理论**（Event System Theory, Morgeson et al.）、**经验取样法**（Experience Sampling Methodology, Csikszentmihalyi & Larson）以及**叙事身份理论**（Narrative Identity, McAdams）的重要方法论前身。

## 实践含义

1. **HR 调研的方法论启示**：传统满意度调研的"预设维度评分"（对十几个问题打分）可能错失关键信息。Herzberg 的方法论提醒我们：如果不知道员工关心什么，预设维度就是盲人摸象。

2. **诊断先于测量**：在投入大规模定量调研之前，先进行小规模的定性探索（深度访谈 5-10 人），看看员工实际在谈论什么——这比任何量表更能揭示核心问题。

3. **"简单精确"的代价**：个体式方法的洞察深度是有代价的——分析成本高、编码需要专业知识、结果难以用简单的数字呈现。组织需要在"精确且高成本"和"粗糙且低成本"之间做选择。

## 常见误区

### 误区 1："定性研究不如定量研究科学"

**澄清**：Herzberg 的方法论恰恰展示了先定性后定量是最"科学"的路径——他在不理解因果结构之前拒绝过早定量化。他的研究是先通过深度访谈理解个体体验，再通过内容分析量化。这是科学方法，只是顺序不同。

### 误区 2："个体式取向只能用于探索，不能用于验证"

**澄清**：Herzberg 的个体式研究不仅用于探索（发现双因素结构），也用于验证（通过 476 个序列的频率统计检验假设）。个体式取向可以做到两者兼备——从叙事中提取结构性分类，然后用频率数据验证。

## 关联案例

- 暂未提取

## 参考文献

- Herzberg, F., Mausner, B., & Snyderman, B.B. (1959). *The Motivation to Work*. Wiley, Ch1.
- Herzberg, F. (1966). *Work and the Nature of Man*. World Publishing.
- Flanagan, J.C. (1954). The critical incident technique. *Psychological Bulletin*, 51(4), 327-358.
- Herzberg, F. (1968). *One More Time: How Do You Motivate Employees?* Harvard Business Review.
- Lewin, K. (1951). *Field Theory in Social Science*. Harper & Row.