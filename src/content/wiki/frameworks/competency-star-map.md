---
type: framework
title: 能力星图（Competency Star Map）
description: 基于 AI 的能力评估与学习路径推荐框架，包含三层能力拓扑和 PBA 技能诊断器
domains:
  - training-development
  - performance-compensation
  - hrm-foundation
sources:
  - "原创写作, AI人力资源转型模块 模块4：AI学习平台"
status: stable
created: 2026-07-07
updated: 2026-07-07
related_concepts:
  - "[[wiki/concepts/four-domain-resource-library.md]]"
  - "[[wiki/concepts/rag-architecture.md]]"
  - "[[wiki/concepts/m04-learning-platform.md]]"
related_frameworks:
  - "[[wiki/frameworks/three-layer-learning-topology.md]]"
  - "[[wiki/frameworks/persona-based-architecture.md]]"
  - "[[wiki/frameworks/external-training-quadrant.md]]"
---

# 能力星图（Competency Star Map）

## 来源原文

能力星图是部门级 AI 学习平台（"能力熔炉"）的核心框架，用以替代传统的"知识仓库"模式。传统知识仓库存在三大弊病：供给与需求脱节（学非所用，课程与真实工作脱钩）、学习体验反人性（违背 70-20-10 法则：70% 实践 / 20% 社交 / 10% 正式学习）、价值衡量黑洞（无法证明学习对业务的实际贡献）。

"能力熔炉"具备四大特征：需求驱动（非供给驱动）、个性化（非标准化）、融入式（非孤立式）、可衡量（非凭感觉）。

能力星图的核心机制是 **AI 技能诊断器（PBA 架构）**，通过三个层级运作：

- **感知器**：代码库分析、RAG 知识库活动、360 反馈 NLP、游戏化自测
- **大脑**：贝叶斯网络动态更新能力画像、基于能力差距 + 发展意愿生成路径、多模态资源匹配
- **执行器**：能力星图季报、学习冲刺建议、真实项目实践机会匹配

## 核心组件

### 三层能力拓扑
能力星图覆盖三层能力结构（详见 [[wiki/frameworks/three-layer-learning-topology.md|三层拓扑学]]）：
1. **核心素养**（长生命周期）：数据素养、计算思维、批判性思维、提示工程
2. **领域知识**（中生命周期）：体系化专业知识（HR 六大模块、行业合规等）
3. **工具与技能**（短生命周期）：具体技术工具（Python pandas、Figma、Power Automate 等）

### AI 技能诊断器（PBA 架构）
基于感知器-大脑-执行器架构的能力评估与路径推荐引擎：
- **感知层**：从多源数据采集能力信号（代码库、知识库活动、360 反馈、自测）
- **大脑层**：贝叶斯网络动态建模，生成个性化学习路径
- **执行层**：输出可操作的季报、建议和机会匹配

## 运作机制

能力星图遵循"评估 → 诊断 → 推荐 → 实践 → 再评估"的闭环流程：
1. 感知器采集多源能力信号
2. 大脑基于贝叶斯网络更新能力画像
3. 系统对比当前画像与目标岗位的能力差距
4. 结合个人发展意愿生成个性化学习路径
5. 匹配多模态资源（正式课程、实践项目、社区互动）
6. 执行器输出星图季报和行动建议
7. 实践后重新评估，更新画像

## 优缺点

### 优势
- 需求驱动，避免"学非所用"
- 个性化路径，适配不同发展节奏
- 数据驱动，可衡量学习对业务的实际贡献
- 与 70-20-10 法则高度吻合

### 局限
- 依赖多源数据采集和整合，初始建设成本高
- 贝叶斯网络的准确性依赖初始能力模型的成熟度
- 需要组织具备一定数字化基础

## 适用条件

- 组织中已建立初步的数字化学习基础设施
- 有 RAG 知识库或类似系统作为数据来源之一
- 组织文化支持个性化和需求驱动的学习模式
- 具备跨部门协作的数据共享机制

## 相关概念

- [[wiki/frameworks/three-layer-learning-topology.md]] — 能力星图的三层能力结构基础
- [[wiki/concepts/four-domain-resource-library.md]] — 能力星图的资源供给端
- [[wiki/concepts/rag-architecture.md]] — 感知器的知识库数据来源（M2）
- [[wiki/frameworks/persona-based-architecture.md]] — AI 技能诊断器的架构基础（M3）
- [[wiki/frameworks/external-training-quadrant.md]] — 学习路径的外部资源补充（M6）

## 实践含义

利用能力星图为员工生成个性化学习路径。HR收集技能数据，系统推荐发展课程。常见误区是数据不准确或推荐不相关，打击信心。行动要点：先建立高质量技能数据库；将星图与绩效系统整合；定期更新模型，确保算法公平无偏。

## 参考文献

- 原创写作. AI人力资源转型模块 模块4：AI学习平台.
