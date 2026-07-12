---
type: framework
title: 语义网络模型 (Semantic Network Models)
aliases: ["semantic network", "语义网络", "spreading activation theory", "Collins-Quillian", "Collins-Loftus"]
description: "知识组织为节点-链接网络的模型,激活沿连接扩散,解释语义启动和类别验证效应"
domains: ["training-development", "hr-analytics"]
tags: ["知识组织", "语义网络", "记忆", "启动效应"]
sources:
  - "Sternberg & Sternberg (2016): Ch8"
source_lines: [17030, 17120]
status: draft
created: 2026-07-06
updated: 2026-07-06
related_concepts:
  - "[[wiki/concepts/concepts-and-categories.md]]"
  - "[[wiki/concepts/declarative-procedural-knowledge.md]]"
related_frameworks:
  - "[[wiki/frameworks/schemas-scripts.md]]"
  - "[[wiki/frameworks/connectionist-memory.md]]"
---

# 语义网络模型 (Semantic Network Models)

## 书中定义（原文）

> The nodes closely related to the original node have a great deal of activation. However, nodes that are more remotely related are activated to a lesser degree.
>
> — Sternberg & Sternberg, Cognitive Psychology 7e, Ch8

## 框架全景

语义网络模型是知识表征的核心框架，知识被组织为一系列由链接连接的节点：

```mermaid
graph TD
    A[动物] --> B[鸟]
    A --> C[鱼]
    B --> D[金丝雀]
    B --> E[鸵鸟]
    C --> F[鲑鱼]
    C --> G[金鱼]
    D --> H[会唱歌 🎵]
    D --> I[黄色 💛]
    E --> J[不会飞]
    E --> K[高大]
    F --> L[产卵]
    F --> M[可食]
```

## 核心模型

### Collins & Quillian 层级网络模型（1969）
- 知识以层级结构组织，上层概念包含下层概念的属性
- **认知经济原则**：属性存储在最高适当层级（如"动物会呼吸"存储在顶层而非每个动物节点）
- 类别验证实验支持：反应时随层级距离增加而增加

### Collins & Loftus 扩散激活模型（1975）
- 节点间的连接强度不统一，取决于使用频率（典型性）
- 激活从原始节点扩散到相关节点，距离越近激活越强
- 解释**语义启动效应**：先呈现"医生"会加快对"护士"的识别

## 适用条件

1. 培训中的知识组织设计应利用网络的联想结构
2. 教学设计中的概念图（concept map）依赖于语义网络原则
3. 评估学习时考虑激活扩散的非线性特性


## 常见误区
- **误区：培训内容设计为线性结构，而非网络化结构**：在课程设计中采用严格的线性顺序（章节1→2→3），忽视知识在大脑中以语义网络方式组织的认知规律。有效的学习材料应使用概念图、超链接、交叉引用等网络化结构，使学习者能够按照自己的联想路径构建知识。
- **误区：忽视已有知识网络的激活扩散在迁移学习中的作用**：培训前不评估学员的已有知识结构，授课时不激活与新知识相关的旧知识点（启动效应）。根据扩散激活模型，新知识的编码效率取决于能否有效连接到既有节点——没有激活准备的知识灌输编码深度不够，遗忘更快。


## 实践含义

在课程设计与知识管理领域，HR可基于语义网络模型优化学习内容的组织方式。培训内容不应按线性顺序堆叠，而应构建概念节点的网络结构——例如，设计"概念地图"让学员可视化节点间层次与关联关系；采用"激活扩散"原理，在讲解新概念时先激活与之相连的已有知识（如类比引入），从而提升编码效率。对于远程学习平台，建议开发动态知识图谱，支持学习者按需探索而非固定路径。

在人才测评与胜任力建模中，语义网络模型解释了为什么专家比新手更快速地检索信息——专家的网络更结构化且连接更稠密。HR可使用"语义启动测试"或"关联回答准确性"作为隐性知识测量指标，用于识别高潜力员工；同时在专业面试中设计关联性问题（例如，"请画出该流程的影响因素网络"），以评估候选人知识结构的丰富度与整合程度。

## 参考文献

- Sternberg, R. J., & Sternberg, K. (2016). *Cognitive Psychology* (7th ed.). Cengage Learning, Ch8.
- Collins, A. M., & Quillian, M. R. (1969). Retrieval time from semantic memory. *Journal of Verbal Learning and Verbal Behavior*, 8, 240–247.
- Collins, A. M., & Loftus, E. F. (1975). A spreading-activation theory of semantic processing. *Psychological Review*, 82, 407–428.
