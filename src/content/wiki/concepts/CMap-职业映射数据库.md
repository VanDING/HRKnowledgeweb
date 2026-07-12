---
type: concept
title: CMap 职业映射数据库 (Career Map Database)
aliases:
  - CMap
  - Career Map
  - 职业映射数据库
  - Specialization Index
domains:
  - hr-analytics
  - talent-acquisition
  - talent
sources:
  - "Subhani, Memon & AlShebli, CMap: a database for mapping job titles..., Nature Scientific Data (2025)"
related_frameworks: []
related_concepts:
  - "[[wiki/concepts/job-analysis.md]]"
  - "[[wiki/concepts/workforce-planning.md]]"
  - "[[wiki/concepts/competency-modeling.md]]"
  - "[[wiki/concepts/labor-market-analysis.md]]"
related_metrics: []
related_playbooks: []
description: 大规模职业映射数据库，包含 5.2M 标准化职位名称、专业度指数(SI)和 93K 晋升路径数据
tags:
  - 职业映射
  - 职位分析
  - 劳动力市场
  - 数据驱动HR
  - HR分析学
status: draft
created: 2026-07-10
updated: 2026-07-10
has_misconceptions: false
has_evidence: true
---

# CMap 职业映射数据库 (Career Map Database)

## 来源原文

CMap（Career Map）是一个由纽约大学研究团队构建的大规模职业映射数据库，发表于 *Nature Scientific Data*（2025）。该数据库从 2.2 亿份公开 LinkedIn CV（5.46 亿条职业经历、197 个国家）中提取并标准化了 5.2M 个职位名称，覆盖 24 个行业。

### 核心组成部分

1. **职位名称标准化**：通过 NLP + GPT-3.5/4，将 1.14 亿原始唯一职位名称清洗为 123K 唯一标题，分为 cleaned / generalized / simplified 三级
2. **专业度指数 (SI)**：Sector Exclusivity (SE) × Sector Dominance (SD) 的复合指标，量化职位与行业的绑定程度（阈值 SI > 0.092 为"专业化"）
3. **晋升映射**：32K 人工验证晋升（US/UK）+ 61K 统计推断晋升（全球），含 EPS、JSS、promotion_prob 等评估指标
4. **SOC 编码映射**：职位关联 O*NET SOC 编码，可与其他 HR 数据集集成

### 来源引用

- 论文：Subhani, S., Memon, S.A. & AlShebli, B. *CMap: a database for mapping job titles, sector specialization, and promotions across 24 sectors*. Nature Scientific Data (2025). DOI: [10.1038/s41597-025-05526-3](https://doi.org/10.1038/s41597-025-05526-3)
- 数据集：Zenodo [10.5281/zenodo.15260189](https://doi.org/10.5281/zenodo.15260189)

## 关键指标

| 指标 | SE (Sector Exclusivity) | SD (Sector Dominance) | SI (Specialization Index) |
|------|------------------------|----------------------|--------------------------|
| 定义 | 该职位在该行业的集中度 | 该行业对该职位的支配度 | SE × SD 的综合指标 |
| 范围 | 0–1 | 0–1 | 0–1 |
| 高值示例 | Surgeon in Healthcare: 0.95 | Surgeon in Healthcare: 1.0 | Surgeon in Healthcare: 0.95 |
| 低值示例 | Manager in any sector: <0.05 | Manager in any sector: <0.03 | Manager in any sector: <0.02 |

## 应用场景

| HR 域 | 应用 | 数据支持 |
|-------|------|---------|
| HR 分析学 | 行业人才分布量化 | SI 指数分析 |
| 人才获取 | 基于 SI 的候选人行业匹配 | 职位名称标准化 + SI |
| 人才管理 | 晋升路径规划 | Promotions dataset |
| 薪酬管理 | 行业薪酬对标基础 | SOC 编码映射 |
| 组织发展 | 跨行业流动分析 | Sector mobility data |

## 已知限制

- 数据采集于 2017 年，反映 1970–2017 年的职业历史
- LinkedIn 用户群偏向白领/专业人士，蓝领覆盖有限
- 中国地区数据可能不如欧美完整

## 数据位置

原始数据集位于独立知识库 `knowledge/cmap-database/`，包含完整 CSV 文件和分析工具。

## 当代研究证据

该数据库经过 **Nature 期刊同行评审**（Scientific Data 是 Nature 旗下的数据期刊），具备学术级别的质量控制。数据处理使用 GPT-3.5/4 进行标题标准化，并辅以人工验证晋升路径。
