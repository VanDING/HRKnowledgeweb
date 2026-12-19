---
type: framework
title: 控制图 (Control Charts / SPC)
description: 通过统计过程控制（SPC）方法监控和控制过程变异的质量工具
domains:
  - hrm-foundation
sources:
  - "Cambridge IfM, Control Charts (SPC)"
status: stable
created: 2026-07-07
updated: 2026-07-07
related_concepts: []
related_frameworks:
  - "[[wiki/frameworks/tqm-tools.md]]"
---

# 控制图 (Control Charts / SPC)

## 来源原文

> Control charts are a method of Statistical Process Control (SPC). They enable control of distribution of variation rather than attempting to control each individual variation. Upper and lower control and tolerance limits are calculated, and sampled measures are plotted about a central line. Action can be taken based on trend rather than individual variation, preventing over-correction.

控制图是统计过程控制（SPC）的一种方法。它能够控制变异的分布而非试图控制每一次个体变异。计算上下控制限和公差限，将抽样测量值围绕中心线绘制。可根据趋势而非个体变异采取行动，防止过度修正。

## 核心组件

### 控制限
- 上控制限 (UCL)
- 下控制限 (LCL)
- 中心线 (CL)

### 质量公差限
规格上限 (USL) 和规格下限 (LSL)，代表客户可接受的边界。

## 运作机制

将过程输出数据按时序绘制在控制图上，观测数据点是否在控制限内以及是否存在系统性模式。当数据点超出控制限或呈现非随机模式时，表明过程失控，需要干预。

## 优缺点

### 优势
- 区分普通原因变异和特殊原因变异
- 基于趋势决策，避免过度修正
- 早期预警机制

### 局限
- 需要基本的统计知识才能正确解读
- 对数据收集频率和质量有要求

## 适用条件

- 需要持续监控生产过程稳定性
- 质量管理体系中的过程控制

## 相关概念

- [[wiki/frameworks/tqm-tools.md|TQM Tools]] — 控制图是 7 种基本质量工具之一

## 实践含义

HR可用控制图监控离职率、招聘周期等过程指标，识别正常波动与异常信号。常见误区是误解控制限度，或对异常原因不加区分。行动要点：选择关键指标，设定基线；每月更新控制图；数据超限时调查特殊原因；持续改进。

## 参考文献

- Cambridge IfM Decision Support Tools: [Control Charts](https://www.ifm.eng.cam.ac.uk/research/dstools/control-charts/)
