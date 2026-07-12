---
type: framework
title: 六西格玛（Six Sigma）
aliases:
  - Six Sigma
  - 6σ
description: 由 Motorola 于 1986 年创建的流程改进方法论，通过统计质量管理减少缺陷和变异，目标为每百万机会 3.4 个缺陷（DPMO），核心方法论为 DMAIC 和 DMADV
domains:
  - operations
  - quality
tags:
  - 流程改进
  - 质量管理
  - 统计分析
  - DMAIC
sources:
  - "Wikipedia, Six Sigma"
related_frameworks:
  - "[[wiki/frameworks/kaizen.md]]"
  - "[[wiki/frameworks/total-quality-management.md]]"
  - "[[wiki/frameworks/lean-management.md]]"
  - "[[wiki/frameworks/pdca.md]]"
status: draft
created: 2026-07-08
updated: 2026-07-08
---

# 六西格玛（Six Sigma）

## 来源原文

> Six Sigma (6σ) is a set of techniques and tools for process improvement. It was introduced by American engineer Bill Smith while working at Motorola in 1986. Six Sigma strategies seek to improve manufacturing quality by identifying and removing the causes of defects and minimizing variability in manufacturing and business processes. The maturity of a manufacturing process can be described by a sigma rating indicating its yield or the percentage of defect-free products it creates—specifically, to within how many standard deviations of a normal distribution the fraction of defect-free outcomes corresponds.
>
> — Wikipedia, Six Sigma

六西格玛是一套流程改进技术和方法论，由 Bill Smith 于 1986 年在 Motorola 提出。通过识别和消除缺陷原因、最小化流程变异来提升质量水平。目标为长期缺陷率 3.4 DPMO（每百万机会缺陷数），对应 6σ 水平（含 1.5σ 偏移）。Motorola 至 2005 年累计节省超过 170 亿美元。GE 在 Jack Welch 领导下 1998 年节省 3.5 亿美元，后超过 10 亿美元。

## 核心组件

### DMAIC — 改进现有流程
1. **Define（定义）**：明确问题、客户需求和项目目标
2. **Measure（测量）**：收集基线数据，确定当前绩效水平
3. **Analyze（分析）**：识别缺陷的根本原因
4. **Improve（改进）**：实施解决方案，消除根本原因
5. **Control（控制）**：维持改进成果，防止回退

### DMADV / DFSS — 设计新流程
1. **Define（定义）**：定义设计目标和客户需求
2. **Measure（测量）**：测量关键质量特性
3. **Analyze（分析）**：分析设计选项
4. **Design（设计）**：设计优化方案
5. **Verify（验证）**：验证设计绩效

### 专业角色体系
- **Executive Leadership**：高层支持，战略整合
- **Champions**：项目发起人，组织资源
- **Master Black Belts**：方法论专家，培训和辅导
- **Black Belts**：全职项目负责人
- **Green Belts**：兼职项目执行者
- Yellow/White/Orange Belts（可选层级）

### 常用工具
5 Whys、控制图、FMEA、SIPOC、回归分析、实验设计（DOE）、统计过程控制（SPC）、假设检验

## 运作机制

六西格玛通过 DMAIC 循环实现持续的流程改进，以统计方法为核心，强调数据驱动决策。项目由经过认证的 Belt 角色领导，遵循结构化的阶段门控流程（各阶段之间设立评审关口）。

## 优缺点

### 优势
- 严格的统计基础和数据驱动决策
- 角色体系（Belt 层级）提供清晰的职业路径
- 跨行业适用：制造、工程、金融、医疗、供应链
- Motorola $17B、GE $350M+、Bechtel $200M 等大量实证案例

### 局限
- 项目失败率超过 60%（Fortune 调查）
- Juran 批评其缺乏原创性；Crosby 认为不适用于复杂制造
- 1.5σ 偏移假设被批评为任意
- 过度依赖统计可能抑制 R&D 创造力（如 3M 案例）
- "六西格玛"名称可能造成统计误导

## 适用条件

- 已有稳定流程需要系统化改进
- 组织具备数据收集和分析能力
- 需要培养内部流程改进人才
- 管理层承诺长期投入（项目周期通常 3-6 个月）

## 相关案例

- 暂无

## 参考文献

- Harry, Mikel; Schroeder, Richard (2000). Six Sigma: The Breakthrough Management Strategy Revolutionizing the World's Top Corporations. Currency.
- Pyzdek, Thomas; Keller, Paul (2014). The Six Sigma Handbook (4th ed.). McGraw-Hill.
- ISO 13053:2011 — Quantitative methods in process improvement — Six Sigma.
- Wikipedia, Six Sigma. Retrieved from https://en.wikipedia.org/wiki/Six_Sigma
