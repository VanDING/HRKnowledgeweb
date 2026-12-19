---
type: concept
title: 人力资源中的机器学习 (Machine Learning in HR)
aliases:
  - HR Analytics ML
  - AI in HR
  - HR中的人工智能
description: Applications of machine learning and artificial intelligence in HR, including resume screening, candidate matching,
  turnover prediction, and performance forecasting.
domains:
  - hr-tech
  - hr-analytics
  - technology-management
sources:
- Dessler, G. (2020). Human Resource Management (16e). Pearson, Chapters 6, 8
source_lines:
  - 971
  - 1000
status: stable
created: 2026-07-06
updated: 2026-07-08
has_misconceptions: true
related_concepts:
  - "[[wiki/concepts/hris.md]]"
  - "[[wiki/concepts/statistical-methods-for-hr.md]]"
  - "[[wiki/concepts/hr-analytics-ethics.md]]"
  - "[[wiki/concepts/people-analytics.md]]"
  - "[[wiki/concepts/predictive-modeling.md]]"
related_frameworks:
  - "[[wiki/frameworks/ai-tripartite-governance.md]]"
  - "[[wiki/frameworks/esia-framework.md]]"
---
# 人力资源中的机器学习 (Machine Learning in HR)

## 书中定义(原文)
> *Artificial intelligence* (AI) basically means using computers to do tasks in human-like ways. For example, companies use AI for: scanning and transferring customer address changes from e-mails to the company's data records ("automation"); and to "learn" and predict which job applicants will succeed, and which are most likely to leave ("analysis").
>
> — Dessler, *Human Resource Management* 16e, Ch1

**Definition** | Machine learning in HR applies algorithms and predictive models to HR data to uncover patterns, automate decisions, and make predictions. Common applications include resume screening (AI-based candidate matching), turnover prediction (identifying flight risks), performance forecasting, and chatbot-based candidate engagement.

**Core Logic** | ML can process large datasets far beyond human capability, identifying subtle patterns that predict outcomes like employee turnover, job success, and training effectiveness. The textbook discusses AI-based assessment tools for pre-employment testing and skills assessment. However, ML models can perpetuate bias if trained on historically biased data, making ethical considerations critical.

**Practical Application** | Organizations deploy ML in recruitment (resume parsing, chatbot screening), retention (predicting which employees are likely to leave), and performance (identifying high-potential employees). HR must ensure ML models are validated, transparent, and free from discriminatory bias, with human oversight of automated decisions.

## 常见误区

### 误区一：算法偏见会在模型训练中自动消除

- **表现**：认为只要使用"公平的"机器学习算法，历史上的招聘偏见就会自动消失
- **后果**：模型学习了历史数据中的偏见模式（如男性候选人被优先筛选），放大而非减少了歧视
- **避免方法**：必须在训练前识别和标注敏感属性，使用公平性约束算法，并对模型输出进行持续的偏见审计（参见 Framework: ESIA 伦理与安全影响评估框架）
- **来源**：Dessler, HRM 16e, Ch6, p.150-152（AI 选拔工具的偏见风险）

### 误区二：AI 可以完全替代人类判断

- **表现**：将招聘筛选、绩效评估等决策完全交由算法自动执行，取消人工复核环节
- **后果**：算法推荐有偏见的候选人但无人察觉；候选人投诉歧视时企业无法提供有意义的解释
- **避免方法**：实施"人机协作协议"（Human-in-the-Loop），让 AI 做初筛和推荐，人类做最终决策（参见 Framework: Human-in-the-Loop Protocol）
- **来源**：Dessler, HRM 16e, Ch1, p.28; Nyberg & Ulrich, The Age of HR, Ch47（AI+HI 协同）

### 误区三：黑箱问题不重要，只要结果准确就行

- **表现**：使用深度神经网络等不可解释的模型，认为只要预测准确就不需要理解模型内部机制
- **后果**：当模型做出不利决策（如拒绝晋升）时，员工和监管机构要求解释决策理由；缺少可解释性导致法律和合规风险
- **避免方法**：在涉及员工重大利益的场景（招聘、晋升、薪酬）优先使用可解释模型；必须使用复杂模型时配合 SHAP/LIME 等解释工具
- **来源**：Dessler, HRM 16e, Ch6; Nyberg & Ulrich, The Age of HR, Ch22（伦理与信任是一级设计需求）

### 误区四：ML 模型可以一劳永逸——部署后不需要持续监控

- **表现**：模型上线后就不再管理，认为模型会"自动运行"
- **后果**：数据漂移（data drift）导致模型性能随时间下降；组织环境变化使模型假设失效但无人察觉
- **避免方法**：建立模型监控体系，定期重训练，设置模型性能预警阈值
- **来源**：Becker, Huselid & Ulrich, The HR Scorecard, Ch2, p.44-47（系统思维——"今天的解决方案导致明天的问题"）

## 书中案例

- 暂未提取（待从原书补充）

## 参考文献
- Dessler, G. (2020). Human Resource Management (16e). Pearson, Chapters 6, 8