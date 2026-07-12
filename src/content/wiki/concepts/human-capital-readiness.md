---
type: concept
title: 人力资本准备度 (Human Capital Readiness)
aliases:
  - HC Readiness
  - 战略岗位家族
  - 人力资本准备度
  - Strategic Job Families
description: 衡量组织在战略关键岗位上员工能力的准备程度,包括识别战略岗位, 评估差距和发展计划
domains:
  - strategy
  - talent
tags:
  - 人力资本
  - 战略岗位
  - 能力缺口
  - 准备度
sources:
  - Kaplan & Norton, Strategy Maps, 2004, Ch8
source_lines:
  - 6059
  - 6530
status: draft
created: 2026-07-03
updated: 2026-07-03
related_concepts:
  - "[[wiki/concepts/hr-alignment-measurement.md]]"
  - "[[wiki/concepts/hrm-and-performance.md]]"
  - "[[wiki/concepts/human-capital-management.md]]"
  - "[[wiki/concepts/intangible-assets.md]]"
  - "[[wiki/concepts/organization-capital.md]]"
  - "[[wiki/concepts/performance-management.md]]"
  - "[[wiki/concepts/personality-and-values.md]]"
  - "[[wiki/concepts/training-and-development.md]]"
related_frameworks:
  - "[[wiki/frameworks/strategy-map.md]]"
  - "[[wiki/frameworks/balanced-scorecard.md]]"
  - "[[wiki/frameworks/competency-model.md]]"
related_metrics:
  - "[[wiki/metrics/human-capital-value-added.md]]"
  - "[[wiki/metrics/revenue-per-employee.md]]"
---
# 人力资本准备度 (Human Capital Readiness)

## 书中定义（原文）

> "This measure represents the availability of employee skills, talent, and know-how to perform the internal processes critical to the strategy's success."
> —Kaplan & Norton, Strategy Maps, Ch8

## 四步框架

```mermaid
graph LR
    S1[Step 1<br/>识别战略岗位<br/>家族] --> S2[Step 2<br/>建立能力<br/>画像]
    S2 --> S3[Step 3<br/>评估准备度<br/>差距]
    S3 --> S4[Step 4<br/>制定发展<br/>计划]
    S4 -.->|循环改善| S1
    
    style S1 fill:#3a8fb7,color:#fff
    style S2 fill:#5cb85c,color:#fff
    style S3 fill:#f0ad4e,color:#fff
    style S4 fill:#d9534f,color:#fff
```

### Step 1: 识别战略岗位家族 (Strategic Job Families)

> "All jobs are important to the organization; otherwise it wouldn't hire and pay people to perform them. Many jobs, however, provide basic capabilities and requirements, but not distinctive ones that create differentiation."

- 战略岗位家族 = 对战略有最大影响的关键少数岗位
- 通常不到员工总数的 **10%**，却决定 80% 的战略优先事项
- **Williams-Sonoma**：John Bronson 估计 5 个岗位家族决定 80% 的战略优先事项
- **UNICCO**：3 个岗位家族（项目经理、运营总监、业务开发总监）= 215 人（<4%）提供关键杠杆
- **Chemico**：8 个战略岗位家族 = ~100 人（7%）覆盖 1,500 名员工

### Step 2: 建立能力画像 (Competency Profile)

能力画像包含三个核心维度：

```mermaid
graph TD
    K[知识 Knowledge<br/>· 岗位专业领域<br/>· 周围环境知识] --> CP[能力画像<br/>Competency Profile]
    S[技能 Skills<br/>· 咨询/谈判<br/>· 项目管理/变革管理] --> CP
    V[价值观 Values<br/>· 团队合作<br/>· 客户导向<br/>· 结果导向] --> CP
    
    style K fill:#5cb85c,color:#fff
    style S fill:#3a8fb7,color:#fff
    style V fill:#f0ad4e,color:#fff
```

**Chemico 示例**—方案工程师的能力画像：

| 维度 | 内容 |
|:-----|:------|
| **知识** | 客户行业及业务模式 + Chemico 产品线 + 客户最佳使用方案 |
| **技能** | 咨询技能（问题解决、项目管理、变革管理）+ 关系管理 |
| **价值观** | 创造持久、可信的客户合作关系 |

### Step 3: 评估准备度差距 (Assess HC Readiness Gap)

> "...assessing strategic readiness of employees in strategic job families should be treated differently from the routine performance management process used elsewhere in the organization."

- 评估工具：自评 + 360 度反馈 + 职业发展对话
- 战略岗位有时在组织内部尚不存在（Chemico 8 个战略岗位中 4 个是新设的）
- 产出：**HC Readiness %**（当前能力/目标能力）
- Chemico 案例：高级科学家 60%、方案工程师 40%、呼叫中心代表 75%

### Step 4: 制定人力资本发展计划 (HC Development Program)

> "By focusing human capital investments and development programs on the relatively small number (often less than 10 percent) of employees in strategic jobs, organizations can achieve breakthrough performance faster and less expensively than by diffuse HR spending."

两种操作模式：

| 模式 | 核心理念 | 适用场景 | 优势 | 风险 |
|:----|:--------|:--------|:----|:-----|
| **战略岗位家族模型** | 聚焦<10%的关键岗位 | 变革初期、资源有限 | 速度快、效率高 | 90%员工感被忽视 |
| **战略价值观模型** | 战略是每个员工的事 | 成熟期、文化转型 | 全员参与、可持续 | 资源分散、速度慢 |

建议：两种模型分开实施，战略岗位发展按项目管理（类似资本投资），全员价值观嵌入绩效管理。

**Chemico 的 HC 发展计划**由四项战略举措组成：
1. **新员工招聘计划** — 填补新设岗位
2. **正式培训计划** — 提升关键能力
3. **在岗发展计划** — 实践学习
4. **同行经验分享网络** — 最佳实践交流

每个战略主题的负责人作为举措的客户，提供资金并评估表现。

## 案例：Gray-Syracuse

Gray-Syracuse（精密铸造件生产商）通过战略地图发现前端的**模具组装工**（entry-level 岗位）对减少返工和提升品质的影响最大。30 名模具组装工因此被确定为战略岗位家族，公司集中培训资源，将达成目标的时削减了一半。

> "The identification of strategic job families brought something to the forefront that we wouldn't have seen otherwise. It showed us an entry-level job that was just as important. The benefits of focusing on this job will be huge."
> —Paul Smith, Gray-Syracuse HR Director (via Kaplan & Norton, Ch1)

## 常见误区

**误区：人力资本准备度就是教育水平。**澄清：涵盖技能知识健康适应能力等多维度。
**误区：将准备度视为静态指标。**澄清：准备度是动态的需要不断更新。
**误区：只有个人层面才有准备度。**澄清：组织行业和国家也有。

## 书中案例

- 暂未提取（待从原书补充）

## 参考文献
- Kaplan, R.S. & Norton, D.P. (2004). *Strategy Maps: Converting Intangible Assets into Tangible Outcomes*. Harvard Business School Press, Ch8.

## 连接
- [[wiki/concepts/human-capital-management.md|Human Capital Management]]
- [[wiki/concepts/performance-management.md|Performance Management]]
- [[wiki/concepts/personality-and-values.md|Personality And Values]]
- [[wiki/frameworks/competency-model.md|Competency Model]]
- [[wiki/frameworks/strategy-map.md|Strategy Map]]