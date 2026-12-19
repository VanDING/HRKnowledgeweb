---
type: framework
title: 有限产能排程（Finite Capacity Scheduling）
description: 从排程初始就考虑产能约束的生产调度方法
domains:
  - hrm-foundation
sources:
  - "Cambridge IfM, Finite Capacity Scheduling"
status: stable
created: 2026-07-07
updated: 2026-07-07
related_frameworks:
  - "[[wiki/frameworks/mrp.md]]"
  - "[[wiki/frameworks/mrp-ii.md]]"
---

# 有限产能排程（Finite Capacity Scheduling）

## 来源原文

> Finite capacity scheduling takes capacity into account from the outset. Four approaches exist:
>
> **Electronic scheduling board:** Mimics old card-based loading boards; system calculates times automatically.
>
> **Order Based Scheduling:** Tasks scheduled based on order priority; gaps can appear on resources.
>
> **Constraint based / Synchronised Manufacturing:** Locates bottleneck and ensures it is always loaded; sensitive to small changes.
>
> **Discrete Event Simulation:** Loads all resources at a point in time, resolving contentions and queues.
>
> **Algorithms / Genetic algorithms:** Uses 'fitness' criteria (e.g. minimise total time); breeds new schedules through selection.
>
> - Cambridge IfM, Finite Capacity Scheduling

有限产能排程从初始就将产能纳入考量。存在四种主要方法：

## 核心方法

### 电子排程板
模拟传统的卡片式负载板，系统自动计算时间。

### 基于订单排程
根据订单优先级安排任务，资源上可能出现间隙。

### 约束基础/同步制造
定位瓶颈并确保其始终满载；对微小变化敏感。

### 离散事件模拟
在某一时间点加载所有资源，解决冲突和排队问题。

### 算法/遗传算法
使用"适应度"标准（如最小化总时间），通过选择培育新排程方案。

## 实践含义

有限产能排程基于实际产能约束（机器、人力、物料）制定可行调度计划。使用时需输入精确的产能数据、订单优先级与工艺路线，利用算法或系统优化。常见误区是忽略动态变化（如故障、缺料）或仅用无限产能假设。行动要点包括建立实时监控机制、定期更新产能参数、设置缓冲时间以吸收波动。

## 参考文献

- Cambridge IfM. "Finite Capacity Scheduling." Institute for Manufacturing, University of Cambridge.
- Harrison. M., "MRP II & Finite Capacity Scheduling", Works Management, December 1991.
- Kirchmier. W., "Finite capacity Scheduling", Proceedings of the 37th International Conference APICS, 1994.
