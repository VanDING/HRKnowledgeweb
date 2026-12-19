---
type: case
title: Axelrod 的以牙还牙策略 (Tit-for-Tat) — 进化博弈
description: Robert Axelrod 的计算机锦标赛发现以牙还牙是最稳定的合作策略，揭示了互惠利他行为的进化基础
domains:
  - culture
  - organization-development
  - strategy
book_source: "Barclay (2016): Ch33; Buss, Evolutionary Psychology 6e, Ch9"
related_concepts:
  - "[[wiki/concepts/reciprocal-altruism.md]]"
  - "[[wiki/concepts/negotiation-theory.md]]"
related_cases:
  - "[[wiki/cases/cosmides-tooby-cheater-detection.md]]"
status: stable
created: 2026-07-09
updated: 2026-07-09
---

# Axelrod 的以牙还牙 (Tit-for-Tat) — 进化博弈

## 背景

1980 年代，政治科学家 Robert Axelrod 提出一个根本性问题：在没有中央权威的情况下，合作如何从利己个体之间的互动中涌现？为了探索这个问题，他邀请世界各地的博弈论专家提交计算机程序，参加重复囚徒困境（Iterated Prisoner's Dilemma）锦标赛。

## 经过

Axelrod 组织了多轮计算机锦标赛，参赛程序在重复囚徒困境中相互对弈。每个程序根据自己和对手的历史行为决定合作或背叛。参赛程序从简单到复杂不等。最终胜出的策略是 Anatol Rapoport 提交的 **以牙还牙（Tit-for-Tat）**——一个极其简单的策略：

1. **第一轮总是合作**
2. **此后复制对手上一轮的行为**——对手合作就合作，对手背叛就背叛

Axelrod 识别了以牙还牙成功的四个关键特征：

- **友善（Nice）**：从不首先背叛
- **报复性（Retaliatory）**：立即惩罚背叛行为
- **宽容（Forgiving）**：对手恢复合作时重新合作
- **清晰（Clear）**：行为模式易于被对手理解

## 结果

以牙还牙在多次锦标赛中始终表现最佳。后续研究将其扩展到进化模拟中，发现即使初始种群完全由背叛者组成，以牙还牙策略也可以通过群体选择在进化动态中胜出。这一发现对理解动物（包括人类）的合作行为产生了深远影响。

## 启示

1. **合作可以在无中央权威下涌现**：以牙还牙证明，在重复互动中，合作可以通过互惠机制自发产生（Barclay Ch33）
2. **简单优于复杂**：最成功的策略是最简单的——复杂的策略反而容易因误解而导致合作破裂
3. **互惠利他的进化基础**：以牙还牙为人类合作行为的进化提供了计算模型支持

## 参考文献

- Axelrod, R. (1984). *The Evolution of Cooperation*. Basic Books.
- Barclay, P. (2016). Reciprocal Altruism. In Buss, D. M. (Ed.), *The Handbook of Evolutionary Psychology* (2nd ed.), Ch33.
- Buss, D. M. (2019). *Evolutionary Psychology: The New Science of the Mind* (6th ed.). Routledge, Ch9.
