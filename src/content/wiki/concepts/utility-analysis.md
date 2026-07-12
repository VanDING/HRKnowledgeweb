---
type: concept
title: 效用分析 (Utility Analysis)
aliases:
  - 成本效益分析
  - 效用分析
  - HR Utility
  - 决策效用
  - HR经济分析
description: 评估HR干预措施(选拔, 培训等)的财务收益与成本的量化分析方法
domains:
  - hr-analytics
  - strategy
tags:
  - 分析
  - ROI
  - 效用
  - 成本效益
  - 决策
sources:
  - "Cascio, W.F. & Boudreau, J.W. (2011). Investing in People (2e). FT Press, Chapter 2, 7"
  - "Milkovich, G.T., Newman, J.M. & Gerhart, B. (2014). Compensation (11e). McGraw-Hill, Chapter 7-A"
status: stable
created: 2026-07-06
updated: 2026-07-06
related_concepts:
  - "[[wiki/concepts/people-analytics.md]]"
  - "[[wiki/concepts/analytics-designer-interpreter.md]]"
  - "[[wiki/concepts/human-capital-management.md]]"
related_playbooks:
  - "[[wiki/playbooks/jd-writing-process.md]]"
  - "[[wiki/playbooks/job-analysis-process.md]]"
---
# 效用分析 (Utility Analysis)

## 共识定义

效用分析是衡量HR干预措施（如员工选拔方案、培训项目、绩效改进计划）的财务收益与成本的投资收益量化方法。Cascio & Boudreau（2011）将效用分析定义为"在考虑成本和收益后，对各种可行方案的预期组织增益或损失进行确定"的决策工具。其核心逻辑是：当面临众多选项时，组织应选择在所有可能结果中预期效用最大的方案。Milkovich等（2014）在专门章节（Appendix 7-A）中将效用分析应用于薪酬决策——制定薪酬方案时，不仅要比较成本，还要量化方案对绩效产出、保留率等的差异化财务影响。

---

## 核心逻辑/机制

Cascio & Boudreau详述了效用分析的决策理论基础：

- **多属性效用理论（MAUT）**：MAUT是效用分析的核心决策模型——首先识别决策选项的重要属性（如薪资、晋升机会、地点），为各属性分配重要性权重，为各选项在各属性上评分，最后加权求和得到总效用值并选择最高者。以MBA选择工作为例：薪资(权重0.35)、晋升机会(0.40)、地点(0.25)——工作A总分3.15，工作B总分3.60，选择B。
- **Naylor-Shine模型**：用于量化改进选拔方案的经济收益。公式：ΔU = (r_xy2 - r_xy1) × SD_y × Z_x × N——其中ΔU为效用变化，r_xy为选拔效度，SD_y为绩效标准差（以美元计），Z_x为预测因子均值，N为聘用人数。
- **敏感性分析**：逐一改变效用参数（从低到高值），观察哪些参数的变化对总效用影响最大。Cascio & Boudreau指出，员工质量参数（选拔效度和绩效标准差）的变化对总效用影响最大。
- **盈亏平衡分析**：评估多个参数同时变化时的效用结果，弥补敏感性分析只能测试单变量的不足。

---

## 实践应用

效用分析的实操步骤：**界定决策选项**（如旧选拔方案 vs 新选拔方案）→ **识别关键参数**（效度系数、绩效标准差、聘用人数、测试成本等）→ **收集估算数据**（从已有研究或内部数据获取）→ **计算效用值**（使用Naylor-Shine或更复杂的Brogden-Cronbach-Gleser模型）→ **敏感性分析**（测试不同参数假设下的结果稳定性）→ **呈现决策建议**（向管理层呈现以美元计量的预期净收益）。

Cascio & Boudreau强调，效用分析的关键挑战在于为"绩效标准差（SD_y）"赋予合理的货币值——这通常是对标准绩效（50百分位）与卓越绩效（85百分位）之间年产值差异的估算。研究支持SD_y通常约为员工年薪的40%-70%。

---

## 常见误区

**误区：效用分析只看经济收益。**澄清：涵盖心理满意度不仅经济。
**误区：效用分析完全客观。**澄清：基于个人主观评价存在差异。
**误区：效用分析一定要数值化。**澄清：可定性比较不强制数值。

## 关联概念

- [wiki/concepts/people-analytics.md](wiki/concepts/people-analytics.md) — 效用分析是人员分析工具箱中的经济效益量化方法
- [wiki/concepts/analytics-designer-interpreter.md](wiki/concepts/analytics-designer-interpreter.md) — 分析设计师的角色决定何时以及如何使用效用分析
- [wiki/metrics/human-capital-value-added.md](wiki/metrics/human-capital-value-added.md) — HCVA衡量人力资本投资的经济效率，效用分析为HCVA提供量化基础

## 关联案例

- 暂未提取

## 参考文献
- Cascio, W.F. & Boudreau, J.W. (2011). Investing in People (2e). FT Press, Chapter 2, 7
- Milkovich, G.T., Newman, J.M. & Gerhart, B. (2014). Compensation (11e). McGraw-Hill, Chapter 7-A