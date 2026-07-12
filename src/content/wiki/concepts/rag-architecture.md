---
type: concept
title: RAG 架构 (Retrieval-Augmented Generation Architecture)
aliases:
  - 检索增强生成
  - RAG
  - Retrieval-Augmented Generation
  - RAG Architecture
  - 检索增强生成架构
description: 检索增强生成的两阶段架构——通过离线知识消化与在线问答生成，将 LLM 的生成能力与外部知识库的精确检索相结合，实现可溯源、可控制的 AI 问答
domains:
  - ai-hr
  - hr-analytics
  - talent-development
  - technology-management
tags:
  - AI
  - RAG
  - 检索增强生成
  - 知识管理
  - 向量检索
  - 智能知识库
  - LLM
sources:
  - "原创写作, AI人力资源转型模块 模块2：智能知识库(RAG)"
status: draft
created: 2026-07-07
updated: 2026-07-07
related_concepts:
  - "[[wiki/concepts/ai-and-hr.md]]"
  - "[[wiki/concepts/four-domain-resource-library.md]]"
related_frameworks:
  - "[[wiki/frameworks/smart-knowledge-base.md]]"
  - "[[wiki/frameworks/competency-star-map.md]]"
  - "[[wiki/frameworks/co-star-framework.md]]"
---
# RAG 架构 (Retrieval-Augmented Generation Architecture)

## 来源原文

<!-- B3: N/A, original Chinese writing, no English original -->

RAG（检索增强生成）是一种将信息检索与文本生成相结合的 AI 架构。它通过两阶段工作流——离线知识消化与在线问答生成——为 LLM 的每次回答构建一个可控的"安全沙箱"，从根本上绕过了 LLM 的幻觉问题，同时实现了回答的精准性、可溯源性。

> RAG 没有修复 LLM 的幻觉问题，而是聪明地绕过了它——为每次回答创造一个小型、可控的安全沙箱。
>
> — AI人力资源转型模块 模块2：智能知识库(RAG)

RAG 的核心认知范式是知识管理的革命性跃迁：从 1.0 的"文档检索"升级为 2.0 的"答案生成"。用户不再需要在 10 份文档中自行寻找答案，而是直接获得精准的、带引用溯源的个性化答案。

## 两阶段架构

### 第一阶段（离线）：知识消化与索引

| 步骤 | 功能 | 关键技术 |
|:----|:-----|:---------|
| 文档加载与解析 | 读取多格式文档（PDF/Word/PPT/Excel/HTML） | 通用文档阅读器，处理半结构化数据（表格+文本混合） |
| 知识分块 (Chunking) | 将文档切割为语义完整的知识片段 | 混合分块策略（递归字符 + 语义分块） |
| 嵌入与向量化存储 | 将文本转化为高维向量并存储 | text-embedding-3-large, 向量数据库（Pinecone/Weaviate/ChromaDB） |

**分块策略对比：**

| 策略 | 方法 | 优点 | 缺点 |
|:----|:-----|:-----|:-----|
| 固定大小 | 按 token 数切割 | 实现简单 | 易切断语义完整性 |
| 递归字符 | 按分隔符优先级切割 | 保持段落结构 | 片段可能过长或过短 |
| 语义分块 | LLM 判断语义断裂点 | 语义完整性最佳 | 计算成本较高 |
| **混合分块** | 递归 + 语义结合 | **HR 场景最佳实践** | 实现复杂度高 |

### 第二阶段（在线）：问题理解与回答

RAG 的在线阶段执行一套完整的五步认知工作流：

1. **理解用户真实意图**：将自然语言问题转化为查询向量
2. **高速精准检索知识片段**：通过 K-近邻搜索 + 混合搜索（语义 + 关键词）+ 重排（Re-ranking），从向量库中召回 Top-K 最相关片段；支持多轮对话上下文感知
3. **深度阅读理解**：LLM 对检索到的片段进行理解
4. **信息融合与合成**：将检索片段、系统指令与用户原始问题组合为"超级提示词"
5. **生成精准个性化答案（附引用溯源）**：LLM 基于"开卷材料"生成答案，强制引用溯源（Citation）作为建立信任的"生命线"

## 战略意义

RAG 架构对组织知识管理具有深远的战略价值：

- **赋能一线**：使新人能像十年专家般自信应答
- **员工体验**：提供即时、无摩擦的精准答案服务
- **HR 释放**：将 HR 从重复性问答中解放，聚焦战略工作
- **知识传承**：抵抗核心人才流失带来的知识断层风险

## 相关模块

- M1 提示词库（CO-STAR 框架）— RAG 的上下文增强步骤将检索片段与 CO-STAR 结构化指令结合，形成"超级提示词"
- M4 学习平台 — RAG 知识库为学习平台提供知识检索基础，是"能力熔炉"的知识底座

## 常见误区

**误区：RAG只是简单拼接检索和生成。**澄清：涉及有效嵌入检索融合等技术挑战。
**误区：RAG可以解决所有知识问题。**澄清：仍有限制检索质量依赖源数据。
**误区：RAG不需要微调。**澄清：微调可提高整合能力。

## 参考文献

- AI人力资源转型模块 模块2：智能知识库(RAG)
