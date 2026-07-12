---
type: concept
title: 序列事件法(Sequence of Events Methodology)
aliases:
  - Sequence of Events Methodology
  - Sequence of Events
  - 序列事件法
  - 长程短程序列
  - Long-Range vs Short-Range Sequences
description: "Herzberg 研究的核心数据采集单元——要求受访者讲述工作中感受特别好或特别差的具体时段,并区分长程和短程序列两种类型"
domains:
  - research-methodology
  - motivation
tags:
  - Herzberg
  - 方法论
  - 关键事件法
  - 序列事件
  - 研究设计
sources:
  - "Herzberg, F., Mausner, B., & Snyderman, B.B. (1959). The Motivation to Work. Wiley, Ch4-5, Appendix I."
source_lines: [1300, 1550]
status: draft
created: 2026-07-04
updated: 2026-07-05
related_concepts:
  - "[[wiki/concepts/f-a-e-complex.md]]"
  - "[[wiki/concepts/nomothetic-vs-idiographic.md]]"
  - "[[wiki/concepts/effects-of-job-attitudes.md]]"
related_frameworks:
  - "[[wiki/frameworks/herzberg-motivation-hygiene-theory.md]]"
related_playbooks:
  - "[[wiki/playbooks/critical-incident-method.md]]"
  - "[[wiki/playbooks/content-analysis-methodology.md]]"
---
# 序列事件法（Sequence of Events Methodology）

## 书中定义（原文）

> **"The primary material for the study consisted of 'sequences of events,' defined as situations in which the respondent's feelings about his job were exceptionally high or exceptionally low."**
>
> — Herzberg, *The Motivation to Work*, Ch4

> **"We became aware early in our pilot work that there were two kinds of sequences of events that could be described. In one, the respondent related an incident which was sharply bounded in time, almost like an anecdote... In the other, the respondent described a period during which his feelings were high or low over weeks, months, or even years."**
>
> — Ibid., Ch5

## 一句话定义

序列事件法是 Herzberg 改编 Flanagan 关键事件法的工作态度的数据采集方法——通过让受访者讲述"感觉特别好或特别差"的工作时段，采集包含因素、态度、效应的完整叙事单元，并区分长程与短程两类序列。

## 完整定义

序列事件法（Sequence of Events Methodology）是 Herzberg 数据的核心采集和分析单元。受访者被要求："请回想一段你对自己的工作感受特别好或特别差的时刻。" 然后通过半结构化访谈（具体见 Appendix I 的 Patterned Interview 指南）从叙事中提取三个要素：导致感受的因素、感受的本质和强度、感受产生的效应。

序列事件法并非简单的"讲故事"。它有一个严格的数据结构定义：事件必须发生在工作情境中，必须是受访者自身的工作而非他人的，必须有明确的起止时间界标。每个被采集的序列被编码为"可接受序列"（acceptable sequence），在最终分析中 476 个序列被纳入编码。

## 核心逻辑/机制

### 机制一：两种序列的发现

在第一次试点研究（13 人，两家公司）中，Herzberg 团队发现受访者的故事分为两种截然不同的类型：

| 维度 | 短程序列（Short-Range） | 长程序列（Long-Range） |
|:-----|:----------------------|:----------------------|
| **时间跨度** | 数小时到数天 | 数周到数年 |
| **叙事性质** | 像轶事一样边界清晰 | 一个持续的高/低感受期 |
| **内容特征** | 具体的成就/短暂的人际冲突 | 工作性质、职业发展、长期关系 |
| **与 Flanagan 原法的关系** | 最类似 | 独特补充 |
| **典型因素** | 认可、短期成就 | 责任、工作本身、成长可能性 |

### 机制二：选择标准的关键转换

Flanagan 的关键事件法使用**外部表现标准**（"飞行员做了什么导致事故发生/安全降落"），而 Herzberg 使用**内部心理标准**（"受访者自己判断什么时刻是高峰/低谷"）。这个转换是方法论上的重大突破——受访者不是根据研究者的预设判断什么是"高士气"或"低士气"，而是根据自己的体验决定什么事件是重要的。

### 机制三：序列类别的六种组合

Herzberg 将序列分为六种基本类别（6 Basic Groups），基于三个二分变量：
1. **态度方向**：高峰（High）vs. 低谷（Low）
2. **事件范围**：长程（Long-range）vs. 短程（Short-range）
3. **感受持续时间**：感受长期持续 vs. 感受短期持续

这六种组合在分析时被编码，使得研究者可以比较：不同方向的态度是否由不同因素引起？不同类型的序列是否产生不同的效应？

## 序列的数据结构

每个序列（无论是短程还是长程）必须包含 F-A-E 三要素：

```
┌─────────────────────────────────────────┐
│           事件背景                       │
│  （有明确起止时点的真实工作事件）          │
├─────────────────────────────────────────┤
│  ↓                                      │
│ [因素] 什么工作事件导致了这种感受？       │
│  （编码为 16 种第一级因素之一）            │
│  ↓                                      │
│ [态度] 感受的性质（高/低）和强度           │
│  （不可用满意/不满意量表，用极端值识别）    │
│  ↓                                      │
│ [效应] 这种感受对我产生了什么影响？        │
│  （编码为 5 大类效应之一）                │
└─────────────────────────────────────────┘
    序列类别：短程 / 长程
    感受方向：高峰 / 低谷
    关键程度评分（1-21 点量表）
```

## 实践含义

### 1. HR 调研的序列事件替代

传统的年度满意度调研使用抽象量表，无法捕捉具体因果链。HR 如果能引入"序列事件"方法收集关键工作经历（如关键离职事件、关键激励事件），将获得比定量数据更深的洞察。当然，代价是分析成本更高——需要训练内容编码员。

### 2. 短程 vs 长程的区分价值

组织处理员工短期情绪波动（短程序列）和长期职业发展需求（长程序列）需要不同的策略。短期情绪波动——一次冲突、一次成功——的影响是暂时的。长期工作倦怠或不投入则需要检查工作内容本身的设计。

## 常见误区

### 误区 1："序列事件法就是员工满意度调查"

**澄清**：完全不同。传统的员工满意度调查（SRA、JDI 等）使用预设维度列表让员工评分，是"自上而下"的测量。序列事件法是"自下而上"的——从员工的个人叙事中归纳因素。Herzberg 对传统量表的批评是："They force the respondent to answer in terms of the investigator's preconceived dimensions."

### 误区 2："短程序列和长程序列是一回事，只是故事长短不同"

**澄清**：两者的区别不只是时间长度，而是引发因素的本质不同。长程序列更多地与工作本身、责任、成长可能性等深层因素相关；短程序列更多地与具体成就和认可相关。混用两者会误导分析。

## 关联案例

### 第二次试点（39 名工程师管理者, Ch2）

第二次试点验证了序列事件法的核心假设：① 短程和长程序列由不同的因素引起；② 短程和长程序列产生不同的效应；③ 高峰序列的因素和效应系统地不同于低谷序列。这三个假设后来在主要研究中得到了全面验证。

## 参考文献

- Herzberg, F., Mausner, B., & Snyderman, B.B. (1959). *The Motivation to Work*. Wiley, Ch4-5, Appendix I.
- Flanagan, J.C. (1954). The critical incident technique. *Psychological Bulletin*, 51(4), 327-358.
