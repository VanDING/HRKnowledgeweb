---
type: framework
title: 看板系统（Kanban）
description: 通过拉动式信号系统实现准时制生产的工具，每个工序只在需要时拉动所需数量和类型的零部件
domains:
  - hrm-foundation
sources:
  - "Cambridge IfM, Kanban"
status: stable
created: 2026-07-07
updated: 2026-07-07
related_frameworks:
  - "[[wiki/frameworks/jit-just-in-time-manufacturing.md]]"
  - "[[wiki/frameworks/mrp.md]]"
---

# 看板系统（Kanban）

## 来源原文

> A Kanban system is a means to achieve JIT production. Each process pulls just the number and type of components required at just the right time.
>
> **Withdrawal Kanban** — specifies what a process should withdraw from a preceding process.
> **Production-ordering Kanban** — specifies what the preceding process must produce.
>
> Kanbans simplify day-to-day flexibility; changes to the production schedule need only be given to final assembly and work back automatically. Single-card systems use a push system for production with a pull system for delivery.
>
> - Cambridge IfM, Kanban

## 看板类型

| 类型 | 功能 |
|:-----|:------|
| 领取看板（Withdrawal Kanban） | 规定后工序从前工序领取的零件种类和数量 |
| 生产指令看板（Production-ordering Kanban） | 规定前工序必须生产的零件种类和数量 |

## 核心要点

- **拉动式生产**：后工序通过看板向前工序发出需求信号
- **简化调度**：排程变化只需传递给最终装配线，自动向前传递
- **单卡系统**：生产用推式 + 配送用拉式

## 实践含义

看板系统通过信号卡实现拉动式生产，需合理设定看板数量和流动规则。常见误区是仅引入卡片而不改变生产流程，或看板数量固定不变导致僵化。行动要点：根据需求波动动态调整看板数，结合可视化看板墙，推动全员参与改善。

## 参考文献

- Cambridge IfM. "Kanban." Institute for Manufacturing, University of Cambridge.
- Yasuhiro Monden, 1993, Toyota Production System, 2nd ed.
- Schonberger. R.J., 1982, Japanese Manufacturing Techniques, Free Press.
