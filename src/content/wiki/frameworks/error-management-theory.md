---
type: framework
title: 错误管理理论
aliases:
  - Error Management Theory
  - EMT
  - adaptive bias
  - smoke detector principle
  - 适应性偏见
description: 当判断错误的代价不对称时,自然选择会偏向于犯代价较小的那类错误
domains:
  - culture
  - organization-development
tags:
  - bias
  - cognition
  - decision-making
sources:
  - "Haselton, Nettle & Murray (2016): Ch41"
source_lines: [32106, 32500]
status: stable
created: 2026-07-06
updated: 2026-07-06
prerequisites:
  - heuristics-and-biases
leads_to:
  - decision-making-biases
related_concepts:
  - "[[wiki/concepts/heuristics-and-biases.md]]"
  - "[[wiki/concepts/decision-making-biases.md]]"
  - "[[wiki/frameworks/error-management-theory.md]]"
  - "[[wiki/concepts/sociometer-theory.md]]"
  - "[[wiki/concepts/threat-management-theory.md]]"
---
# 错误管理理论

## 书中定义(原文)

错误管理理论（EMT）是进化心理学对传统"启发式与偏见"（Heuristics & Biases）研究纲领的根本性重释。传统观点认为认知偏差是人类理性的"缺陷"，EMT 则认为许多偏差是进化设计的适应性特征——当判断错误的代价不对称时，自然选择会优先避免代价更高的错误。

## 核心逻辑

EMT 的核心逻辑可以用一个判断矩阵表达：

| 真实状态 → | 威胁存在 (H₁) | 威胁不存在 (H₀) |
|:-----------|:-------------:|:---------------:|
| 判断为有威胁 | 正确接受 | 假阳性（错误警报） |
| 判断为无威胁 | 假阴性（漏报） | 正确拒绝 |

当 **假阴性的代价 > 假阳性的代价** 时，自然选择会塑造一个偏向假阳性的认知系统。

## 烟雾探测器原则

> Smoke Detector Principle: When the cost of a false negative (missing a real threat) is much greater than the cost of a false positive (false alarm), selection favors systems that err on the side of false alarms.

这一原则最早由 Nesse（Ch43）在焦虑领域提出，被 Haselton 和同事扩展到社会认知和决策领域。

## 经典实例：性感知偏差

> Sexual Overperception Bias: Men are biased to infer sexual interest in a woman's friendly behavior; women are biased to underestimate men's commitment intentions.

这一双重偏差的进化逻辑：
- **男性过度感知**：错失交配机会（假阴性）的代价 > 被拒绝（假阳性）的代价
- **女性低估承诺**：被利用后抛弃（假阴性）的代价 > 错过好机会（假阳性）的代价

## 关键引用

> The central premise of Error Management Theory (EMT) is that when making judgments under uncertainty, the costs of false positives and false negatives have been asymmetrical over evolutionary history, and selection has favored biases in judgment that minimize the more costly error.
>
> — Haselton, Nettle & Murray, The Handbook of EP 2e, Ch41

## 适用条件
1. 决策环境存在不确定性
2. 两种错误（假阳性与假阴性）的代价不对称
3. 这种不对称在进化历史中是稳定的

## 局限性
1. 难以确定哪些偏差是适应性设计还是认知限制的副产品
2. 现代环境与 EEA 的偏离可能使适应性偏差失效
3. 对偏差方向的精确预测需要已知进化历史中的代价结构

## 关联框架
- Smoke Detector Principle — 同一逻辑在焦虑机制中的表达
- Threat Management Theory — 对偏见/歧视领域的 EMT 应用

## 常见误区

- **误区：过度依赖烟雾报警器原理**: 认为所有潜在错误都需高度警惕，导致组织过度谨慎，错失创新机会。
- **误区：忽略现代环境中的适应偏差**: 单纯强调进化形成的认知偏差，未考虑这些偏差在当代工作场景中可能反效。
- **误区：不对称错误成本应用不当**: 在决策训练中未区分假阳性与假阴性错误的成本差异，导致资源分配失衡。


## 实践含义

错误管理理论对HR的根本启示是：判断错误不可避免，而且错误的成本往往是不对称的——HR应当主动识别这类不对称，并据此设计更科学的人才管理流程。在人才选拔中，"错过一个高潜力人才"（假阴性）和"招错一个员工"（假阳性）的成本通常不对等。例如，对于研发和创意岗位，错失天才会带来巨大的机会成本，因此HR的筛选过程应偏向于"不遗漏"（降低假阴性），如拓宽招聘渠道、设计试用期成果评估等；而对于涉及大量客户资金或合规要求的岗位（如金融交易员），选错人的代价极高，则筛选应偏向于"不误用"（降低假阳性），如多层背景调查、情境模拟测试等。HR应针对不同岗位进行错误成本矩阵分析，调整选拔流程的"偏置阈值"，而非在所有招聘中采用相同的决策框架。

在绩效管理和组织文化方面，EMT可以帮助HR理解员工和管理者的"适应性偏差"。例如，在许多组织中，创新提案很容易因为"可能失败的代价>可能成功的价值"而被拒绝（假阳性偏差），导致组织丧失创新能力。HR可以设计机制来纠正这种偏差：如为创新项目设置"安全失败"的范围和预算、建立季度"快速试错"实验文化、将试错成本从个人考核责任中剥离并归入组织学习费用。烟雾探测器原则提醒HR，组织中的监控和合规制度常常偏向于"宁多勿少"（假阳性过度），导致官僚主义蔓延——HR需要定期审查各项审批流程的"错误成本不对称性"，对低风险领域适度开放容错空间。最后，在培训管理者和员工时，引入EMT框架可以让他们理解自身决策中的偏差并非"不理性"，而是进化遗留的适应性策略——通过有意识地识别成本不对称，重构决策环境（如设定更合理的测试标准、改变默认选项），才能在现代工作场景中减少偏差带来的负面效应。
## 参考文献

- Haselton, Nettle & Murray (2016): Ch41
