---
type: concept
title: 项目反应理论 Item Response Theory (IRT)
aliases:
  - IRT
  - 潜在特质理论
  - 项目特征曲线理论
  - Latent Trait Theory
  - Item Characteristic Curve Theory
description: 一种现代心理测量学理论，通过项目特征曲线描述个体潜在特质与测试项目反应之间的关系，比经典测量理论提供更精确的测量
domains:
  - hr-analytics
  - training-development
tags:
  - 心理测量
  - 测试设计
  - 项目分析
  - 能力评估
sources:
  - "Edwards, Predictive Analytics 3e, Ch8"
related_concepts:
  - "[[wiki/concepts/psychological-testing.md]]"
related_frameworks:
related_metrics:
status: draft
created: 2026-07-09
updated: 2026-07-09
---

# 项目反应理论 Item Response Theory (IRT)

## 来源原文

> Classical test theory can be used to further understand the mechanics of measurement. It considers all the types of influences on test scores. Item response theory (IRT) goes beyond classical test theory by modeling the relationship between a person's latent trait (ability) and their probability of responding correctly to a particular item.
>
> — Edwards, Predictive Analytics 3e, Ch8

项目反应理论（IRT）是心理测量学的现代范式。与经典测量理论（CTT）以测试总分取代个体能力和项目特性不同，IRT 通过建立数学模型描述个体潜在特质与对每个项目的反应概率之间的关系。

## IRT 的核心概念

### 项目特征曲线（Item Characteristic Curve, ICC）
每个测试项目都有一条描述"能力水平-正确概率"关系的S型曲线。关键的曲线参数包括：
- **难度参数（b）**：个体有50%概率正确回答时对应的能力水平
- **区分度参数（a）**：曲线在拐点处的斜率，反映项目的鉴别能力
- **猜测参数（c）**：低能力个体的正确概率（用于选择题）

### Logistic 模型
- **单参数模型（1PL/Rasch模型）**：仅估计难度参数
- **双参数模型（2PL）**：估计难度和区分度
- **三参数模型（3PL）**：估计难度、区分度和猜测参数

## IRT 的优势

- **项目参数不变性**：项目参数不依赖于样本的能力分布
- **能力估计不变性**：能力估计不依赖于测试项目的选择
- **自适应测试**：支持计算机化自适应测试（CAT）
- **精确的信息函数**：可计算各能力水平上的测量精度

## 参考文献

- Edwards, J.E. (2019). *Predictive Analytics for Human Resources* (3rd ed.). Wiley, Ch8.
- Embretson, S.E. & Reise, S.P. (2000). *Item Response Theory for Psychologists*. Lawrence Erlbaum.
