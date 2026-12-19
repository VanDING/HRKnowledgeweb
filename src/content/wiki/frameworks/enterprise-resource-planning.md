---
type: framework
title: 企业资源规划（Enterprise Resource Planning, ERP）
description: 集成管理核心业务流程的软件架构框架，涵盖功能模块、实施方法论和后现代ERP演进
domains:
  - hris
  - technology-hr
  - technology-management
sources:
  - "Wikipedia, Enterprise resource planning"
related_frameworks:
  - "[[wiki/frameworks/e-hrm.md]]"
status: stable
created: 2026-07-08
updated: 2026-07-08
---

# 企业资源规划（Enterprise Resource Planning, ERP）

## 来源原文

> ERP is integrated management of main business processes, often in real-time, via software. It typically consists of a suite of applications to collect, store, manage, and interpret data from various business activities. The finance module is essential and serves as the system of record (general ledger).
>
> — Wikipedia, Enterprise resource planning

ERP 是通过软件实时集成管理核心业务流程的系统。2026年全球ERP市场规模估计为$780-810亿。核心模块始终是财务模块（总账作为记录系统），HR模块是ERP的重要组成部分。

## 核心组件

### 功能模块架构

| 模块 | 功能 |
|:-----|:-----|
| **财务/管理会计** | 总账、应收应付、资产会计 |
| **人力资源** | 员工主数据、薪资、组织管理 |
| **制造** | 生产计划、物料清单、工单管理 |
| **订单处理** | 从报价到收款的完整订单生命周期 |
| **供应链管理** | 采购、库存、仓储、物流 |
| **项目管理** | 项目计划、资源分配、成本追踪 |
| **CRM/SRM** | 客户/供应商关系管理 |

### 实施方法论

| 要素 | 说明 |
|:-----|:-----|
| **典型周期** | 大型企业约14个月，约150名顾问 |
| **配置 vs 定制** | 配置（标准，升级安全）vs 定制（额外成本，可能阻碍升级） |
| **数据迁移** | 实施中最关键的步骤之一 |
| **双层ERP（Two-Tier）** | 企业总部和子公司分别运行独立但互联的ERP系统 |

### 后现代ERP（Gartner, 2013）

从单体定制套件转向**云+本地混合应用**的松散耦合架构：核心ERP覆盖基本功能+专业解决方案扩展功能。优势：速度、灵活性、更易升级；劣势：更多供应商、集成挑战。

## 运作机制

ERP通过**单一数据源（Single Source of Truth）**运作：所有模块共享同一数据库→消除数据同步问题→实时跨部门可见性→加速决策。HR模块与其他模块（财务、项目）的数据整合使人力成本分析更加精确。

## 优缺点

### 优势
- 集成节省时间和成本
- 集中化数据消除同步需求
- 改善安全性和协作

### 局限
- 定制化可能适得其反
- 流程再造可能损害竞争力
- 高转换成本→供应商锁定
- 需要大量培训

## 适用条件

- 年收入$5000万+的组织（传统ERP）
- 中小型企业（云ERP降低了准入门槛）
- 多部门/多地点的组织需要统一数据视图

## 相关概念

- [[wiki/frameworks/e-hrm.md]] — ERP中HR模块的专项框架

## 参考文献

- Wikipedia, Enterprise resource planning. Retrieved from https://en.wikipedia.org/wiki/Enterprise_resource_planning
