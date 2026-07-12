---
type: dataset
title: 2026 人才市场洞察及薪酬指南
source: 科锐国际（Career International）
year: 2026
coverage:
  industries:
    - 大健康
    - 人工智能
    - 集成电路
    - 数智化
    - 新能源/新能源汽车
    - 金融
    - 消费品
    - 农业与食品
    - 教育
    - 人力资源
    - 法务
    - 财务
    - 采购/供应链
  regions:
    - 大湾区
    - 环渤海
    - 江浙
    - 长江中游
    - 成渝
    - 东北
    - 西北
    - 海外
status: current
supersedes: null
superseded_by: null
raw_source: "[[raw/datasets/compensation-benchmarking-2026/report.pdf]]"
created: 2026-07-12
updated: 2026-07-12
---

# 2026 人才市场洞察及薪酬指南

科锐国际市场研究中心通过内部专家顾问访谈、实际委托招聘岗位及人才库数据分析、大数据对比分析编制。

## 子数据集
- `zhaopin/` — 智联招聘2026年度企业薪酬调研报告（薪酬政策、离职率、毕业生起薪、30行业现金收入等）
- `kos-hk-2025/` — KOS International 2025香港特区薪酬指南（港币计价，14行业，按经验年限分级）

## 数据来源
- 科锐国际市场研究中心（内部专家访谈+委托招聘数据）
- 智联招聘（全国薪酬调研，覆盖337个城市，30行业）

## 使用说明
- 科锐国际数据为岗位级薪酬范围（人民币，万元）
- 智联招聘数据为行业级分位值薪酬数据（10/25/50/75/90分位+平均数）
- 各行业/岗位薪酬受地区、企业规模、个人经验等多因素影响
- 每年更新一版，新旧版本以 `supersedes`/`superseded_by` 字段关联
