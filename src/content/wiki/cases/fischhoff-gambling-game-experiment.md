---
type: case
title: 赌博游戏实验——过度自信偏差的行为经济学验证
book_source: Fischhoff (2012), Chapter 7
source_lines: [2125, 2191]
status: draft
description: 通过精心设计的赌博游戏实验，实证验证被试对自身知识准确度的过度自信：被试愿意接受对自己极为不利的赌注，因为他们高估了自己答案的正确概率
domains:
  - decision-making
  - behavioral-economics
  - cognitive-psychology
tags:
  - case-study
  - overconfidence
  - calibration
  - gambling-experiment
sources:
  - Fischhoff (2012), Chapter 7
created: 2026-07-07
updated: 2026-07-07
related_concepts:
  - "[[wiki/concepts/overconfidence-effect.md]]"
  - "[[wiki/concepts/calibration.md]]"
  - "[[wiki/concepts/heuristics-and-biases.md]]"
related_frameworks:
  - "[[wiki/frameworks/judgment-decision-making.md]]"
---
## 背景

之前的研究（Fischhoff, Slovic & Lichtenstein, 1977）发现人们在对自身知识进行概率判断时存在系统性的过度自信。但这种过度自信是否真实——即人们是否真的相信自己的极端高概率判断？一个更进一步的检验是：如果让人们用真金白银为自己的判断下注，他们是否还会那么自信？

## 过程

**实验设计**：实验者设计了如下赌博游戏——

被试完成106道二选一知识题目（涵盖各种主题，如"1970年哪本杂志发行量最大？(a) Playboy (b) Time"），每道题需要判断正确答案并给出赔率形式的置信度（如50:1表示"我相信自己正确的可能性是50比1"）。

游戏规则：
1. 找出所有给出≥50:1赔率的题目
2. 袋子中有100个白筹码和2个红筹码（相当于50:1的赔率）
3. 每道≥50:1的题目，实验者从袋中抽一次签（放回）
4. 被试答错一道≥50:1的题目，付给实验者$1（"被试的意外"）
5. 实验者抽到红签一次，付给被试$1（"实验者的意外"）

如果被试的赔率判断是准确定标的（well-calibrated），这个游戏对被试有利——因为实验者平均每51次抽签才预期损失$1，而被试的赔率有时高于50:1，所以期望损失更少。

**实验4（假设性赌博，42名被试）**：
- 27人立即同意以$1的注额参与游戏
- 随着筹码加至$1.50、$2、$2.50，更多被试加入
- 只有3人拒绝在任何条件下参与
- 模拟结果显示，同意参与的39人期望损失总计$142.13
- 只有3人预期有收益，36人预期有损失
- 平均每人预期损失$3.64

**实验5（真实赌博，19名被试）**：
- 如实告知被试可能输掉所有实验收入，甚至更多
- 13人同意参与
- 实际游戏结果：全部13人输钱，损失从$1到$11不等
- 平均损失$2.64

## 结果

赌博游戏有力地验证了过度自信的真实性：

1. **严重过度自信**：在≥50:1的题目中，被试约每8题错1题（对应的是7:1而非50:1的赔率）
2. **行为一致性**：即使游戏对他\她们极为不利，绝大多数被试仍然自愿参与
3. **真实与假设无明显差异**：实验5（真实金钱）与实验4（假设性）的结果基本一致
4. **非少数人的病态现象**：大多数被试都存在极端过度自信，不是少数人的异常
5. **对风险判断的启示**：人们在评估高风险事件时，严重低估自身的无知程度

## 理论映射

- **过度自信效应**（[[wiki/concepts/overconfidence-effect.md]]）：该实验提供了最直观的行为经济学证据——人们不仅高估自己的准确率，还愿意据此下注
- **校准**（[[wiki/concepts/calibration.md]]）：主观概率与客观准确率之间的系统偏差在此实验中被量化为金钱损失
- **自我认知偏差**：即使经过详细讲解概率和校准概念，过度自信仍然存在

该实验揭示的"极端赔率下仍大量出错"现象对组织决策有重要意义：当管理者对成功概率给出极高估计时（如95%以上），实际成功率可能远低于此——过度自信不仅是一个实验室现象，而是带有经济损失的真实行为倾向。

## 引用于

- [[wiki/concepts/overconfidence-effect.md]] — 过度自信的核心实验证据
- [[wiki/concepts/calibration.md]] — 概率判断的校准偏差
- [[wiki/concepts/heuristics-and-biases.md]] — 启发式与偏差研究谱系

## 参考文献

- Fischhoff, B. (2012). *Judgment and Decision Making*. Earthscan, Chapter 7.
- Fischhoff, B., Slovic, P., & Lichtenstein, S. (1977). Knowing with certainty: The appropriateness of extreme confidence. *Journal of Experimental Psychology: Human Perception and Performance*, 3(4), 552–564.
