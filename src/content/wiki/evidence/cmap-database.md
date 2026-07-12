---
type: evidence
title: "CMap Database — 大规模职业映射数据库 (Nature Scientific Data 2025)"
source: Nature Scientific Data
report_type: 学术论文
year: 2025
url: "https://doi.org/10.1038/s41597-025-05526-3"
dataset_doi: "10.5281/zenodo.15260189"
credibility_level: A
methodology: "基于 2.2 亿份 LinkedIn CV（5.46 亿条职业经历，197 个国家）构建。使用 NLP 进行文本清洗和分词，GPT-3.5/4 进行职位名称泛化标准化，构建三层标准化体系（清洗→泛化→简化）。SI 指标通过条件概率计算 SE × SD。晋升路径通过时间序列职业转型→层级构建→Welch's t 检验（EPS/JSS/EPDR/SPDR 四维）统计验证。"
key_findings:
  - "5.2M 个标准化职位名称被压缩为 123K 唯一标题，覆盖 24 个行业"
  - "SI（专业度指数）量化职位与行业的绑定程度——'Surgeon' 在 Healthcare 的 SI=0.95，'Manager' 跨行业 SI≈0.02"
  - "93K 晋升路径（32K 人工验证 + 61K 统计推断），覆盖 144 个行业-大洲组合"
  - "职位标准化可消除招聘中的名称歧义——同一技能的 'Software Engineer'/'Developer'/'Programmer' 被归并为同一泛化标题"
  - "跨行业流动性数据揭示：高度通用职位（SI<0.092）更易跨行业流动"
  - "层级映射（level 字段）为企业职位层级设计提供外部基准"
related_concepts:
  - "[[wiki/concepts/people-analytics.md|人员分析]]"
  - "[[wiki/concepts/hr-metrics.md|HR 指标]]"
  - "[[wiki/concepts/predictive-modeling.md|预测建模]]"
  - "[[wiki/concepts/workforce-analytics.md|劳动力分析]]"
  - "[[wiki/concepts/sourcing-strategy.md|寻源策略]]"
  - "[[wiki/concepts/career-development.md|职业发展]]"
  - "[[wiki/concepts/workforce-planning.md|劳动力规划]]"
  - "[[wiki/concepts/staffing.md|人员配置]]"
applicability:
  industry: 全行业
  region: 全球（LinkedIn 数据偏向白领）
  scale: 中大型企业
---

# CMap Database — 大规模职业映射数据库

> Subhani, S., Memon, S.A. & AlShebli, B. *CMap: a database for mapping job titles, sector specialization, and promotions across 24 sectors*. **Nature Scientific Data** 12, 1181 (2025).

## 概述

CMap 是目前公开可用的最大规模职业映射数据库。它并非传统的"研究"，而是一个**结构化数据基础设施**——为 HR 分析、人才获取、职业发展和劳动力规划提供量化基准。

### 核心数据结构

| 数据层 | 内容 | 规模 |
|:-------|:-----|:-----|
| `titles/map/` | 职位名称三级标准化（清洗→泛化→简化） | 968 MB, 24 CSV |
| `titles/si/` | 专业度指数（SE×SD，含 SOC 编码） | 101 MB, 24 CSV |
| `promotions/validated/` | 人工验证晋升路径（US/UK） | 17.5 MB, 32K 条 |
| `promotions/unvalidated/` | 统计推断晋升路径（全球 6 大洲） | 35.3 MB, 61K 条 |

## HR 分析价值

### 1. 方法论价值——复合指标设计

SI（Specialization Index）是一个优秀的**复合指标教学案例**：

```
SE（行业排他性）= P(行业 | 职位) / max_{其他行业} P(行业 | 职位)
SD（行业主导性）= P(职位 | 行业) / max_{其他行业} P(职位 | 行业)
SI = SE × SD
```

这一指标设计可应用于 HR 分析中的：
- **岗位稀缺度**衡量
- **人才流动性**量化
- **内部流动性**指标构建

### 2. 基准数据价值

| HR 场景 | CMap 提供 | 用途 |
|:--------|:----------|:-----|
| 职位分类 | 5.2M→123K 标准化标题 | JD 撰写、招聘关键词优化 |
| 行业对标 | 24 行业 SI 分布 | 人才市场定位 |
| 职业路径 | 93K 晋升路径 | 培训需求、继任规划 |
| 层级设计 | level 字段 | 薪酬等级外部基准 |
| 跨行业招聘 | SI < 0.092 通用职位识别 | 扩大候选人池 |

### 3. 局限性

- 数据采集于 **2017 年**，部分职位和行业格局可能已变化
- **LinkedIn 用户偏白领**，蓝领覆盖有限
- 中国地区数据**可能不如欧美完整**
- 晋升概率基于统计推断，不能替代组织内部数据

## 数据位置

原始 CSV 数据存储在 VanBrain 知识库中：
```
/Users/van/projects/VanBrain/knowledge/cmap-database/data/
```

完整文档和查询示例见：
- `raw/evidence/cmap-database/_data-guide.md`
- `raw/general/cmap-database/data-dictionary.md`
- `raw/general/cmap-database/query-patterns.md`

## 引用格式

当在 HR Knowledge 中引用 CMap 数据时，使用以下格式：

> Subhani, S., Memon, S.A. & AlShebli, B. (2025). CMap: a database for mapping job titles, sector specialization, and promotions across 24 sectors. *Scientific Data*, 12, 1181. https://doi.org/10.1038/s41597-025-05526-3
>
> Dataset: https://doi.org/10.5281/zenodo.15260189
