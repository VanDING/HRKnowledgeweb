---
type: framework
title: 经典测量理论（Classical Test Theory）
aliases:
  - CTT
  - True Score Theory
  - 经典信度理论
description: 测量学的基础理论框架，将观测分数分解为真分数与误差分数，为所有量表设计和评估提供信度基础
domains:
  - talent-acquisition
  - hr-analytics
  - psychology-foundation
sources:
  - "Spearman, C. (1904). The proof and measurement of association between two things. American Journal of Psychology."
  - "Wikipedia, Wonderlic test"
related_concepts:
  - "[[wiki/concepts/psychometrics.md]]"
  - "[[wiki/concepts/reliability.md]]"
  - "[[wiki/concepts/validity.md]]"
related_frameworks:
  - "[[wiki/frameworks/wonderlic-test.md]]"
  - "[[wiki/concepts/item-response-theory.md]]"
status: stable
created: 2026-07-09
updated: 2026-07-09
---

# 经典测量理论（Classical Test Theory）

## 来源原文

> Classical test theory (CTT) is a foundational framework in psychometrics that posits that an observed test score (X) is composed of two components: a true score (T) and error (E), such that X = T + E. The true score is defined as the expected value of the observed score over an infinite number of independent administrations of the test.
>
> — Spearman, C. (1904). The proof and measurement of association between two things.

## 核心组件

### 核心公式
```
X = T + E
```
- **X** = 观测分数（Observed Score）
- **T** = 真分数（True Score）——无限次测量均值的期望值
- **E** = 误差分数（Error Score）——均值为0，与真分数不相关的随机误差

### 衍生概念
| 概念 | 定义 | 公式/说明 |
|:-----|:-----|:---------|
| **信度（Reliability）** | 测量结果的一致性程度 | Var(T)/Var(X) |
| **测量标准误** | 个体观测分数围绕真分数的变异 | SEM = SD × √(1-r) |
| **平行测验** | 测量同一特质且等值等信的多个测验形式 | 用于计算信度系数 |
| **信度系数范围** | 0到1之间 | >0.70 可接受, >0.90 优秀 |

### CTT 基本假定
1. 真分数与误差分数不相关
2. 不同测验的误差分数之间不相关
3. 误差分数的期望值为0
4. 真分数可以是任何分布

## 运作机制
CTT 通过将观测变异分解为真变异和误差变异，为评估测量工具的质量（信度）提供了理论基础。信度越高，观测分数越能反映真分数——即测量受随机误差的影响越小。

## 优缺点

### 优势
- 数学基础清晰，计算简单（不需要复杂统计软件）
- 信度系数在各类评估工具中广泛使用，有行业标准
- 作为心理测量学的奠基理论，影响深远

### 局限
- 信度依赖于样本的异质性（同质样本中信度被低估）
- 假设所有误差是随机的——但测量中可能存在系统误差
- 所有题目被认为以相同精度测量被试（对比 IRT 有优势）
- 真分数的"无限次假设"在实际测试中无法满足

## 相关案例
- 暂无

## 参考文献
- Spearman, C. (1904). The proof and measurement of association between two things. American Journal of Psychology, 15(1), 72-101.
- Wikipedia. "Wonderlic test." Retrieved from Wikipedia.
- Lord, F.M. & Novick, M.R. (1968). Statistical Theories of Mental Test Scores. Addison-Wesley.
