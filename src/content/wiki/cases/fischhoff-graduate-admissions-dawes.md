---
type: case
title: 研究生录取委员会判断——简单模型 vs 专家直觉
book_source: Fischhoff (2012), Chapter 1
source_lines: [407, 606]
status: stable
created: 2026-07-05
description: 背景
domains:
  - hr
  - decision-making
tags:
  - case-study
sources:
  - Fischhoff (2012), Chapter 1
updated: 2026-07-05
related_concepts:
  - "[[wiki/concepts/behavioral-decision-research.md]]"
  - "[[wiki/concepts/decision-making-biases.md]]"
  - "[[wiki/concepts/overconfidence-effect.md]]"
related_frameworks:
  - "[[wiki/frameworks/normative-descriptive-prescriptive-loop.md]]"
---
## 背景

Dawes 对俄勒冈大学心理学系研究生招生委员会评审 384 名申请者的过程进行了系统研究。虽然每份申请档案包含多个维度（推荐信、完整成绩单、研究成果），但研究旨在揭示：专家评审的复杂性是否是"必要的"——或者说，简单线性模型是否能够捕捉评审过程的核心。

## 过程

Dawes 的研究发现了四个经常被复现的模式：

1. **简单模型预测复杂过程**：虽然委员会认为自己在使用复杂的多维判断，但实际上只需三个变量就能很好地预测委员会的评分——研究生入学考试（GRE）分数、本科 GPA、以及本科院校质量排名（QI）。

2. **描述策略 ≠ 使用策略**：委员会成员描述自己使用的判断策略与模型"捕获"的统计策略显著不同。他们自以为使用了复杂、非线性的整合规则，但实际判断基本服从简单的线性加权模型。

3. **更简单也足够好**：即使将回归权重替换为单位权重（标准化变量的等加权），预测效果同样好。这意味着委员会使用的"复杂权重"实际上并不比简单等权重更好。

4. **预测真实标准**：简单模型不仅预测了委员会判断，还较好地预测了研究生阶段的实际成功——即，专家评审本质上可以简化为一个加权公式，而该公式对学业成功的预测效度与专家本身的判断相当。

## 结果

这一研究揭示了一个被广泛验证的悖论：**专家的判断可以很好地被简单模型预测，但专家本人既不相信自己的判断如此简单，也不相信简单模型能做得一样好。**

## 理论映射

该案例体现了行为决策研究（BDR）中规范-描述-干预循环的诊断价值：

- **规范分析**：如果专家判断可以简单地建模为三个变量等权重，那么"复杂判断"的规范基准应该是什么？
- **描述研究**：专家描述的策略与实际使用的策略之间存在显著差距，表明专家对自己的认知过程缺乏准确洞察（元认知偏差）。
- **干预设计**：专家应该使用模型辅助的决策（如结构化评分表）而非完全依赖直觉判断。

该案例还与以下理论相关：
- **过度自信**（与[[wiki/concepts/overconfidence-bias.md]]相关）——专家高估了自己判断的复杂性和独特性
- **临床 vs 统计预测**（Meehl, 1954）——该经典争议的核心证据
- **学术评审效度**——对招聘面试、晋升评审等组织决策有直接启发

## 引用于

- [[wiki/concepts/behavioral-decision-research.md]] — BDR 方法的经典演示
- [[wiki/concepts/decision-making-biases.md]] — 专家判断的元认知偏差
- [[wiki/frameworks/normative-descriptive-prescriptive-loop.md]] — 规范分析的权力与局限

## 参考文献

- Dawes, R. M. (1971). A case study of graduate admissions: Application of three principles of human decision making. *American Psychologist*, 26(2), 180-188.
- Fischhoff, B. (2012). *Judgment and Decision Making*. Earthscan.
- Meehl, P. E. (1954). *Clinical vs. Statistical Prediction*. University of Minnesota Press.
