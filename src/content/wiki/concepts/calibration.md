---

type: concept

title: 概率判断的校准性(Calibration)

aliases:

  - calibration

  - 校准性

  - confidence calibration

  - 概率校准

  - overconfidence calibration

description: 主观概率判断与实际频率之间的匹配程度——校准良好的判断者,XX% 的概率判断对应 XX% 的正确率

domains:

  - psychology

  - hr-analytics

  - decision-making

  - risk-management

tags:

  - probability

  - calibration

  - overconfidence

  - judgment

  - uncertainty

sources:

  - 'Fischhoff (2012): Chapter 7'

  - 'Fischhoff (2012): Chapter 9'

  - 2005

  - 2311

  - "[[wiki/concepts/overconfidence-effect.md]]"

  - "[[wiki/concepts/decision-making-biases.md]]"

  - "[[wiki/concepts/behavioral-decision-research.md]]"

  - "[[wiki/frameworks/normative-descriptive-prescriptive-loop.md]]"

  - "[[wiki/cases/fischhoff-graduate-admissions-dawes.md]]"

source_lines:
  - [2005, 2313]
  - [2631, 2861]
status: stable

created: 2026-07-05

updated: 2026-07-05

related_concepts:

  - "[[wiki/concepts/behavioral-decision-research.md]]"

  - "[[wiki/concepts/decision-making-biases.md]]"

  - "[[wiki/concepts/fifty-fifty.md]]"

  - "[[wiki/concepts/overconfidence-bias.md]]"

related_cases:

  - "[[wiki/cases/fischhoff-gambling-game-experiment.md]]"

  - "[[wiki/cases/fischhoff-velocity-of-light.md]]"

---



# 概率判断的校准性(Calibration)

## 书中定义(原文)

> ""
>
> — Fischhoff (2012), Ch7, Ch9

Fischhoff 将校准性（Calibration）定义为概率判断准确性的度量标准——即判断者的置信水平与实际正确率之间的一致性程度。
## 共识定义



概率判断的校准性是指主观概率与实际正确频率的一致性程度——校准良好的判断者在说了"80% 确定"的场合中，大约 80% 的时间是正确的。



## 完整定义



校准性（Calibration）是行为决策研究中衡量概率判断质量的核心概念。Fischhoff（2012, Ch6）将其表述为："对于校准良好的评估者，XX% 的概率判断与 XX% 的真实假设正确率相关联。"



实际研究发现，人们的概率判断存在系统性的**置信过度**（overconfidence）：当人们说"100% 确定"时，正确率远低于 100%；在高置信区间（如 90%-100%），正确率始终低于主观置信度。这一模式在各种知识领域（常识、专业判断、医学诊断）中都得到了重复验证（Fischhoff, 2012, Ch7）。



Fischhoff 与 Slovic、Lichtenstein（Ch7）通过一系列实验系统验证了这一现象。在经典实验中，被试回答常识问题并给出自己的正确概率（如"我 90% 确定答案正确"）。结果显示，被试系统性地过高估计了自己的正确率。当被试说"100% 确定"时，实际正确率只有 70-85%；当说"90% 确定"时，实际正确率约为 75%。



## 核心逻辑/机制



### 校准曲线的形态



校准曲线（Calibration Curve）将主观概率（x轴）与实际正确比例（y轴）进行对比：



- **完美校准**：曲线沿对角线（y=x），100%的置信区间中 100%正确，50%的置信区间中50%正确

- **过度自信**：曲线在对角线下方——主观置信度 > 实际准确率

- **自信不足**：曲线在对角线上方——实际准确率 > 主观置信度

- **典型模式**：高置信区间过度自信，低置信区间可能自信不足



### 测量校准性的指标



Fischhoff（2012, Ch9）讨论了多种校准性测量指标：



| 指标 | 定义 | 在物理常数测量中的示例 |

|:-----|:-----|:---------------------|

| **Birge 比**（RB） | 测量组间变异性与报告不确定性的比值 | 对于 1875-1958 年的光速测量，Birge 比为 1.42，表明不确定性被低估 |

| **惊奇指数**（Surprise Index） | 真实值落在 98% 置信区间之外的比例 | 期望值为 2%，但实际远超 |

| **四分位指数**（Interquartile Index） | 真实值落在 25%-75% 置信区间之间的比例 | 期望值为 50%，但实际远低于 |



### 物理常数测量中的过度自信



Fischhoff（2012, Ch9）与 Henrion 合作，将校准性研究从实验室扩展到了**科学测量**领域。他们分析了大量物理常数（光速、电子电荷、基本物理常数）的历史测量记录，发现：



- 科学家的不确定性估计系统性地偏短——报告的不确定性实际上低估了真实误差

- Birge 比普遍大于 1，表明测量之间的变异大于它们各自报告的不确定性

- 后续更精确的测量常常超出先前声明的不确定性范围

- 不同测量方法之间的系统误差未被充分识别



这一发现具有深刻含义：即使在最严谨的科学领域中，**校准性偏差同样存在**，并且随着时间推移，推荐值的修正幅度远超过先前的不确定性估计。



## 关键引用



> "How often are people wrong when they are certain that they know the answer to a question? ... subjects were consistently overconfident." — Fischhoff (2012), Chapter 7



> "people tend to be overconfident, that is, they exaggerate the extent to which what they know is correct." — Fischhoff (2012), Chapter 7



> "reported uncertainties have a consistent bias towards underestimating the actual errors." — Fischhoff (2012), Chapter 9 (discussing physical constants)



## 实践含义



1. **绩效预测的校准**：管理者在预测项目完成时间、销售目标、招聘周期时，系统性地过度自信。对策：使用**参考类预测**（Reference Class Forecasting）——将当前项目放入同类项目中，以历史分布而非主观估计作为预测基础。



2. **风险评估的结构化方法**：HR 在评估合规风险、人才流失风险、项目失败风险时，使用**区间估计**取代点估计，并系统性地追踪校准性。如果一个"80% 置信区间"在 10 次中有 5 次包含真实值，那就是校准不良的证据。



3. **决策过程中的"校准训练"**：在关键会议中使用概率化语言（"概率 60% vs '很可能'"），并要求参与者事后追踪自己的校准性。定期反馈校准曲线可以逐步改善判断质量。



## 常见误区



1. **"专家校准更好"** — 在特定领域（如天气预报师、职业桥牌选手）中校准确实更好，但这是因为他们获得了即时、明确、频繁的反馈。多数管理判断缺乏这种反馈结构，因此专家和非专家的校准差异不大。



2. **"更自信 = 更准确"** — 自信度与准确度之间的相关性往往很低，甚至为负。那些声称"100% 确定"的人并不比说"80% 确定"的人更准确。



3. **"校准不可改善"** — 虽然简单的培训效果有限，但结构性干预（如使用决策树、结构化检核表、参考类预测）可以显著改善校准性。



## 关联概念



- [[wiki/concepts/overconfidence-bias.md]] — 过度自信是校准偏差的主要表现

- [[wiki/concepts/decision-making-biases.md]] — 校准偏差在决策偏差中的位置

- [[wiki/concepts/fifty-fifty.md]] — 50% 作为"不知道"的替代回应

- [[wiki/concepts/behavioral-decision-research.md]] — 校准研究是 BDR 的核心主题



## 关联案例



- [[wiki/cases/fischhoff-gambling-game-experiment.md]] — 过度自信导致不利赌注

- [[wiki/cases/fischhoff-velocity-of-light.md]] — 科学测量中的校准偏差



## 参考文献



- Fischhoff, B. (2012). *Judgment and Decision Making*. Earthscan.

- Lichtenstein, S., Fischhoff, B., & Phillips, L. D. (1982). Calibration of probabilities: The state of the art to 1980. In D. Kahneman, P. Slovic, & A. Tversky (Eds.), *Judgment under Uncertainty: Heuristics and Biases*. Cambridge.

