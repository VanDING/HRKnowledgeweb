---
type: view
view_type: decision
id: selection-method-selection
title: "选拔方法选择"
description: "结构化面试 vs 评价中心 vs 工作样本 vs 测评工具 — 当组织需要招聘关键岗位时，如何选择最有效的选拔方法组合"
decision_context: "招聘关键岗位或建设选拔体系时，从多种人才评估方法中选择最匹配岗位需求的组合"
decision_target: "TA 负责人 / HRBP / 招聘经理"
views_related:
  "views/domains/talent-acquisition.md": "核心域——选拔是人才获取的核心环节"
  "views/domains/psychology-foundation.md": "心理测量理论是选拔方法的科学基础"
  "views/domains/performance-compensation.md": "选拔效度最终由绩效表现来验证"
  "views/domains/legal-ethics.md": "选拔方法的反歧视法律框架"
  "views/domains/hr-compliance.md": "选拔中的公平就业合规操作"
  "views/paths/hr-foundation.md": "招聘选拔是 HR 通识的基础模块"
  "views/topics/evidence-based-hr.md": "循证视角下的选拔方法效度研究"
  "views/topics/employee-experience.md": "候选人体验与选拔流程设计"
  "views/topics/ob-psychology.md": "个体差异心理学的实践应用"
wiki_related:
  - "wiki/concepts/selection.md"
  - "wiki/concepts/assessment-centers.md"
  - "wiki/concepts/structured-interview.md"
  - "wiki/concepts/competency-based-interviewing.md"
  - "wiki/concepts/test-validation.md"
  - "wiki/concepts/adverse-impact.md"
  - "wiki/frameworks/structured-interview-framework.md"
  - "wiki/frameworks/competency-model.md"
  - "wiki/playbooks/selection-process.md"
  - "wiki/playbooks/conduct-effective-interview.md"
  - "wiki/playbooks/test-validation-process.md"
  - "wiki/templates/interview-evaluation-form.md"
  - "wiki/metrics/selection-ratio.md"
  - "wiki/metrics/quality-of-hire.md"
created: 2026-07-07
updated: 2026-07-07
status: draft
---

# 选拔方法选择

## 决策背景

> 招聘选错人的成本因岗位而异——基层岗位是薪资的 1-2 倍，高管岗位可达年薪的 5-10 倍。但"选对人"不是靠面试技巧，而是靠**选拔方法的预测效度**。不同的方法对不同的岗位类型有不同的预测力。

## 方案速览

| 维度 | 非结构化面试 | 结构化面试 | 评价中心 | 工作样本 | 认知能力测试 | 人格测验 |
|:-----|:------------|:-----------|:---------|:---------|:------------|:---------|
| **预测效度** | ~0.20 | 0.45-0.62 | 0.50-0.65 | 0.45-0.55 | 0.50-0.65 | 0.30-0.40 |
| **成本** | 低 | 中 | 很高 | 高 | 低 | 低 |
| **时间投入** | 低 | 中 | 高（1-3天） | 中 | 低 | 低 |
| **受培训程度** | 低 | 需培训面试官 | 需专业评估师 | 需任务设计 | 标准化 | 标准化 |
| **公平性** | 低（易偏见） | 中高 | 高 | 高 | 中（可能有文化偏差）| 中 |
| **候选人体验** | 好 | 中 | 好（吸引力强） | 很好 | 中 | 中 |
| **最佳岗位类型** | 通用 | 全部 | 管理/高潜 | 技术/操作 | 全部 | 文化适配 |

> 预测效度数据来源：Schmidt & Hunter (1998), meta-analysis of 85 years of selection research.

## 判断框架

### 岗位分类选拔策略

| 岗位类型 | 推荐方法组合 | 理由 |
|:---------|:------------|:------|
| **高管/总监** | 评价中心 + 结构化面试 + 人格测验 | 需要评估战略思维、领导力、决策能力——评价中心不可替代 |
| **中层管理者** | 结构化面试 + 工作样本 + 认知能力测试 | 管理情景模拟 + 业务能力验证 + 学习潜力评估 |
| **专业技术岗** | 工作样本 + 结构化面试 + 技术测试 | 技术能力通过实际工作样本验证效度最高 |
| **销售/客户岗** | 结构化面试 + 认知能力测试 + 人格测验 | 销售能力可以结构化测量 + 人格特质预测绩效 |
| **批量基础岗** | 认知能力测试 + 结构化面试 | 高效筛选——先测试后面试 |

### 方法组合的选择逻辑

```mermaid
graph TD
    A[岗位评估] --> B{岗位层级}
    B -->|高管| C[评价中心 + 面试 + 人格测验]
    B -->|中层| D[结构化面试 + 工作样本 + 认知能力]
    B -->|专业| E[工作样本 + 技术面试]
    B -->|批量| F[认知测试 + 结构化面试]
    
    C --> G{有预算?}
    G -->|充足| C
    G -->|有限| D
    
    D --> H{有岗位标准?}
    H -->|明确| D
    H -->|不明确| I[先做岗位分析]
    
    style A fill:#fff3e0
    style C fill:#fce4ec
    style D fill:#e8f5e9
    style E fill:#e3f2fd
    style F fill:#f3e5f5
```

### 常见误区

| 误区 | 现实 |
|:-----|:------|
| "面试经验丰富就能选对人" | 非结构化面试的效度只比随机好一点（r≈0.20）——结构化是面试有效的关键 |
| "评价中心是最好的方法" | 效度确实最高，但成本也最高——不是每个岗位都需要 |
| "人格测验没用的" | 人格测验在预测特定岗位绩效（如销售、管理）上有效度——关键是用对工具（大五人格 vs MBTI）|
| "组合越多越好" | 有边际递减效应——3 种方法的组合已经能解释 60%+ 的绩效变异，再加成本收益下降 |

## 推荐与落地

### 关键考虑

1. **效度 vs 成本平衡**：没有完美的"最佳方法"——根据岗位价值和招聘量选择适当的方法组合
2. **候选人体验**：越复杂的选拔流程越有吸引力（评价中心候选人评价最高），但也越容易流失被动的候选人
3. **合规红线**：任何选拔方法都可能产生不利影响（Adverse Impact）——需要持续监控和分析
4. **标准化是效度的基础**：标准化的结构化面试比非标准化的评价中心更有效——流程一致性 > 方法花样

### 下一步行动

- 方法选定 → [[wiki/playbooks/selection-process.md\|选拔流程操作]]
- 面试指南 → [[wiki/playbooks/conduct-effective-interview.md\|有效面试操作指南]]
- 方法验证 → [[wiki/playbooks/test-validation-process.md\|测试验证流程]]
- 候选体验优化 → [[wiki/concepts/candidate-experience.md\|候选人体验]]
