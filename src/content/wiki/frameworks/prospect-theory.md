---
type: framework
title: 前景理论 (Prospect Theory)
aliases:
  - Kahneman-Tversky theory
  - 前景理论
  - 损失厌恶
  - 损失规避
description: 人们面对收益时风险规避, 面对损失时风险寻求——损失比收益的心理影响大约两倍
domains:
  - hr-analytics
  - strategy
  - leadership-teams
tags:
  - 决策
  - 风险
  - 损失厌恶
  - 框架效应
sources:
  - 'Sternberg & Sternberg (2016): Ch12'
source_lines:
  - 22690
  - 22750
status: draft
created: 2026-07-06
updated: 2026-07-06
related_concepts:
  - "[[wiki/concepts/heuristics-and-biases.md]]"
  - "[[wiki/concepts/decision-making-biases.md]]"
  - "[[wiki/concepts/groupthink.md]]"
related_frameworks:
  - "[[wiki/frameworks/classical-decision-theory.md]]"
---

# 前景理论 (Prospect Theory)

## 书中定义（原文）

> We tend to choose options that demonstrate risk aversion when we are faced with an option involving potential gains. ... We tend to choose options that demonstrate risk seeking when we are faced with options involving potential losses.
>
> — Sternberg & Sternberg, Cognitive Psychology 7e, Ch12

## 核心逻辑

Kahneman和Tversky的前景理论是对古典决策理论（期望效用最大化）的替代。核心发现：**人们对收益和损失的反应不对称**。

```mermaid
graph LR
    subgraph 收益框架
    A1[获得 100% 概率得到 ¥100] --> B1[风险规避 ← 选确定收益]
    A2[获得 50% 概率得到 ¥200] --> B1
    end
    subgraph 损失框架
    A3[损失 100% 概率损失 ¥100] --> B2[风险寻求 → 选搏一搏]
    A4[损失 50% 概率损失 ¥200] --> B2
    end
```

### S形价值函数
前景理论的核心是一**S形（S-shaped）价值函数**：
- 对于收益：凹形 → 风险规避
- 对于损失：凸形 → 风险寻求
- **损失厌恶**：损失的心理影响约是等量收益的两倍（函数的损失部分比收益部分更陡峭）

### 框架效应
前景理论解释了**框架效应**——同一问题的不同表述方式如何改变选择。同样的决策问题，用收益框架表述时人们回避风险，用损失框架表述时人们寻求风险。

## 实践含义

1. **薪酬设计**：将奖金设计为"损失框架"（如用扣回机制）vs "收益框架"有不同的激励效果
2. **组织变革**：用损失框架描述现状的风险（"如果不改变，将损失X"）比收益框架更可能促使行动
3. **绩效沟通**：表述方式影响管理者和员工的决定

## 常见误区

- **误区：未考虑损失厌恶的薪酬沟通**: 在调薪或奖金发放时，直接告知员工"因成本控制，今年普降5%"，忽略损失厌恶心理。员工对损失的感知是同等收益的2倍，这种负面信息会引发强烈抵触，破坏信任。HR应使用"以收益为重"的框架，如将降薪表述为"维持90%的行业优势"，减少损失感。
- **误区：绩效反馈中的框架失衡**: 在绩效面谈中，HR或管理者倾向于先列出"改进点"再谈"优点"，但员工更易记住负面评价。这种"以损失为焦点"的沟通方式降低动机。应优先强化"收益视角"，先肯定成就（明确标注为"已获得收益"），再将其不足定位于"潜在损失"，避免直接批评。
- **误区：忽视参考点设定对公平感的影响**: 在设定薪酬基线或绩效目标时，未主动选择合理的参照点（如行业均值或内部历史数据），导致员工自行选择最有利的参考点（如同事最高薪酬），从而感到不公。HR应刻意引导参考点，例如在沟通中多次强调"基于市场75分位"，控制损失感知。

## 参考文献

- Sternberg, R. J., & Sternberg, K. (2016). *Cognitive Psychology* (7th ed.). Cengage Learning, Ch12.
- Kahneman, D., & Tversky, A. (1979). Prospect theory: An analysis of decision under risk. *Econometrica*, 47, 263–291.
