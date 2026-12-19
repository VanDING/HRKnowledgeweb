---
type: framework
title: CO-STAR 提示词框架
description: 一个结构化的提示词编写框架，从 Context、Objective、Style、Tone、Audience、Response 六个维度系统化设计 AI 提示词
domains:
  - strategic-hrm
  - hr-analytics
  - technology-management
sources:
  - "原创写作, AI人力资源转型模块 模块1：构建部门级专家AI提示词库"
status: stable
created: 2026-07-07
updated: 2026-07-07
related_concepts:
  - "[[wiki/concepts/ai-and-hr.md]]"
  - "[[wiki/concepts/prompt-engineering.md]]"
  - "[[wiki/concepts/m01-prompt-library.md]]"
---

# CO-STAR 提示词框架

## 来源原文

CO-STAR 框架是模块1（构建部门级专家AI提示词库）的核心提示词框架，包含六个要素：

| 要素 | 含义 | 示例 |
|------|------|------|
| **C**ontext | 上下文/世界观设定 | "你是一位拥有15年经验的硅谷科技公司HRVP..." |
| **O**bjective | 具体可执行指令 | "为资深后端工程师岗位撰写一份JD" |
| **S**tyle | 文体/声音 | "模仿麦肯锡咨询报告的简洁风格" |
| **T**one | 情感温度 | "专业但不过于学术，有温度但不煽情" |
| **A**udience | 用户画像 | "目标是3-5年经验的Java开发者" |
| **R**esponse | 响应格式 | "Markdown格式，包含职责、要求、加分项三部分" |

## 核心组件

### Context（上下文/世界观设定）
为 AI 提供角色定位和背景信息，使其基于正确的世界观和专业知识进行回应。通过设定角色（如"资深HRVP""薪酬分析专家"），让 AI 进入特定专业领域的工作模式。

### Objective（目标/可执行指令）
明确告诉 AI 需要完成的具体任务。指令必须具体、可执行，避免模糊宽泛的描述。

### Style（文体/声音）
定义输出的文体风格——从正式报告到轻松对话，从图表分析到叙事故事，使输出符合组织的沟通惯例。

### Tone（情感温度）
控制输出的情感色彩——专业而不学术、有温度而不煽情、直接而不粗鲁。情感温度需匹配场景和受众。

### Audience（受众画像）
明确输出的接收者特征——职位、经验水平、文化背景、信息需求。受众画像决定内容的深度、术语密度和表达方式。

### Response（响应格式）
定义输出的结构格式——Markdown、表格、JSON、列表、对话脚本等，确保输出结果可直接使用或轻松整合。

## 运作机制

CO-STAR 的工作机制是"人格注入 + 任务分解 + 格式约束"的三层控制：

1. **人格注入**（C）：通过角色设定激活 AI 在该领域的专业知识库
2. **任务分解**（O+S+T+A）：将模糊需求拆解为可执行的指令参数
3. **格式约束**（R）：确保输出结构符合预期，减少二次编辑成本

### 框架原语（命令行参数）

**控制与结构类：**
- `Think step-by-step.` — 思维链，强迫 AI 展示推理过程
- `Act as a [persona].` — 角色扮演激活
- `Output in [format] format.` — 输出格式约束
- `Ask me questions to clarify...` — 交互式澄清

**质量与深度类：**
- `Critique your own response...` — 自我批判机制
- `Explain the 'why' behind your suggestions.` — 因果解释
- `Consider the counter-arguments.` — 反方观点
- `Use analogies, metaphors, and first-principle reasoning.` — 深度思考

**创意与多样性类：**
- `Generate [N] different and distinct variations.` — 多样本生成
- `Let's brainstorm. Quantity over quality at this stage.` — 头脑风暴模式

## 优缺点

### 优势
- **结构完整**：覆盖提示词设计的全部关键维度，不易遗漏
- **可复制性强**：框架化后可在组织内大规模推广
- **质量可控**：通过约束要素（S/T/R）实现输出质量标准化
- **便于迭代**：各要素独立修改，不影响整体结构

### 局限
- **学习成本**：初期使用需要刻意练习六个要素
- **模板化风险**：过度依赖可能导致缺乏创新
- **场景适配**：并非所有场景都需要完整使用六个要素，简短任务可能过度工程化

## 适用条件

- 需要高质量、一致性 AI 输出的专业场景
- 多人、多团队协作使用 AI 的组织环境
- 对 AI 输出有特定格式或风格要求的业务场景
- 需要将 AI 使用经验标准化和传承的知识管理场景

## 相关概念

- [[wiki/concepts/prompt-engineering.md]] — 提示词工程的战略价值
- [[wiki/concepts/ai-and-hr.md]] — AI 与 HR 融合全景

## 实践含义

HR运用CO-STAR精确设计AI提示词，提升招聘JD、培训脚本等输出质量。例如，明确背景、对象、风格，让AI生成更贴切内容。常见误区是忽略风格和受众调整，使响应过于通用；或过于机械失去灵活性。行动要点：建立HR提示词模板库，覆盖常见场景；每次使用前明确各维度；持续收集反馈优化提示词。

## 参考文献

- 原创写作, AI人力资源转型模块 模块1：构建部门级专家AI提示词库
