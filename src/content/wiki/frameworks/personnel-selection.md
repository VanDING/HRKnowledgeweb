---
type: framework
title: Personnel Selection Framework（人员选拔框架）
description: 基于 KSAO 模型和证据驱动实践的人员选拔系统化框架，含七类选拔方法分类、结构化 vs 非结构化面试效度对比、预测因子效度与选拔比率模型
domains:
  - talent-acquisition
  - assessment
sources:
  - "Wikipedia, Personnel selection"
status: stable
created: 2026-07-08
updated: 2026-07-08

related_concepts:
  - "wiki/concepts/selection.md"
  - "wiki/concepts/talent-acquisition.md"
  - "wiki/concepts/recruiting.md"
  - "wiki/concepts/employment-testing.md"
  - "wiki/concepts/assessment-centers.md"
  - "wiki/concepts/work-sampling.md"
related_frameworks:
  - "wiki/frameworks/competency-model.md"
---

# Personnel Selection Framework（人员选拔框架）

## 来源原文

> Personnel selection is the methodical process used to hire individuals. The professional standards of I-O psychologists require that any selection system be based on a job analysis to ensure that the selection criteria are job-related. The requirements for a selection system are characteristics known as KSAOs – knowledge, skills, ability, and other characteristics.
>
> — Wikipedia, Personnel selection

人员选拔是将合格候选人与不合格申请人分离的系统化流程，目的是选出对组织做出最有价值贡献的人。I-O 心理学专业标准要求所有选拔系统必须基于工作分析。

## 核心组件

### KSAO 框架

| 要素 | 英文 | 说明 |
|:-----|:-----|:------|
| K | Knowledge（知识） | 完成工作所需的事实性和程序性知识 |
| S | Skills（技能） | 可训练的操作能力 |
| A | Ability（能力） | 相对稳定的认知或身体能力 |
| O | Other Characteristics（其他特征） | 人格特质、动机、价值观等 |

### 七类选拔方法

| 方法 | 说明 |
|:-----|:------|
| 申请表（Application Forms） | 收集候选人背景信息 |
| 面试（Interviews） | 结构化 > 非结构化（效度 0.63 vs 0.20） |
| 人格测试（Personality Tests） | 大五人格维度；尽责性和情绪稳定性有效预测绩效 |
| 传记数据（Biographical Data） | 基于过去行为预测未来表现 |
| 认知能力测试（Cognitive Ability Tests） | 所有心理测试中效度最高；对所有职业有效 |
| 身体能力测试（Physical Ability Tests） | 特定岗位的体能要求 |
| 工作样本（Work Samples） | 直接评估实际工作能力 |

### 面试效度对比框架

| 面试类型 | 预测工作绩效效度 | 预测培训绩效效度 |
|:---------|:----------------:|:----------------:|
| 结构化面试 | 0.63 | — |
| 非结构化面试 | 0.20 | — |
| 结构化小组面试（共识评分） | 0.64 | — |
| 情境面试 | 0.50 | — |
| 工作相关面试 | 0.39 | — |
| 心理面试 | 0.29 | 0.40 |

### 预测因子效度与选拔比率模型

```
预测因子效度（Predictor Validity）× 选拔比率（Selection Ratio）
        ↓
选拔系统质量 → 真正阳性/真正阴性/假阳性/假阴性
```

- **选拔比率（SR）** = 职位空缺数 / 申请人数（0-1，越低越具选择性）
- **基准率（Base Rate）** = 当前员工中绩效满意者的百分比
- **Banding**：分数带内按其他因素（非测试分）选择以减少不利影响

### 认知能力 + 人格测试复合预测

最佳预测效度来自：认知能力测试 + 人格测试的复合预测因子。单独使用认知能力测试效度最高但会产生不利影响；单独使用人格测试效度较低但不产生显著群体差异。复合使用既提高效度又需应对不利影响。

## 运作机制

```
工作分析 → 确定 KSAO → 选择选拔方法 → 验证效度 → 设定 cutoff → 选拔决策
                ↓                       ↓              ↓
        内容效度/构念效度          结构化面试     预测因子效度
        效标关联效度            认知+人格复合       选拔比率
```

## 优缺点

### 优势
- KSAO 框架确保选拔标准与工作相关
- 认知能力测试是所有心理测试中预测效度最高的
- 结构化面试比非结构化面试效度高 3 倍+

### 局限
- 认知能力测试产生不利影响（Griggs v. Duke Power, 1971）
- 人格测试历史上效度较低且易被伪造
- 选拔误差（假阳性/假阴性）不可避免

## 参考文献

- Muchinsky, P. (2012). Psychology Applied to Work, 10th ed.
- Schmidt, F.L. & Hunter, J.E. (1998). The validity and utility of selection methods in personnel psychology. Psychological Bulletin.
- McDaniel, M.A. et al. (1994). Comprehensive Review and Meta-analysis of the Validity of Interviews. Journal of Applied Psychology.
- Wikipedia, Personnel selection. Retrieved from https://en.wikipedia.org/wiki/Personnel_selection
