---
type: framework
title: 物料需求计划（MRP）
description: 基于计算机的物料、零部件和子装配件需求计划系统
domains:
  - hrm-foundation
sources:
  - "Cambridge IfM, Materials Requirements Planning (MRP)"
status: stable
created: 2026-07-07
updated: 2026-07-07
related_frameworks:
  - "[[wiki/frameworks/mrp-ii.md]]"
  - "[[wiki/frameworks/kanbans.md]]"
  - "[[wiki/frameworks/finite-capacity-scheduling.md]]"
---

# 物料需求计划（MRP）

## 来源原文

> MRP is a computer-based system for planning the requirements for materials, components, and sub-assemblies. It uses the Master Production Schedule (MPS), bill of materials, and inventory status to calculate time-phased requirements.
>
> - Cambridge IfM, Materials Requirements Planning (MRP)

MRP 是一种基于计算机的物料、零部件和子装配件需求计划系统。它利用主生产计划（MPS）、物料清单（BOM）和库存状态来计算分时段需求。

## 核心输入与输出

| 输入 | 说明 |
|:-----|:------|
| 主生产计划（MPS） | 规定最终产品的生产计划 |
| 物料清单（BOM） | 产品的物料构成 |
| 库存状态 | 现有库存和在途库存信息 |

**输出**：分时段（time-phased）的采购和生产计划。

## 实践含义

物料需求计划根据BOM和库存计算物料需求，需结合粗能力计划。常见误区是忽略产能约束，或参数（提前期、安全库存）设置不合理。行动要点：保持BOM准确，定期检查参数，协调采购与生产计划，避免物料短缺或积压。

## 参考文献

- Cambridge IfM. "Materials Requirements Planning (MRP)." Institute for Manufacturing, University of Cambridge.
