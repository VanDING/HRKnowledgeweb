---
type: playbook
title: 薪酬公平分析流程 SOP
description: 系统性排查和纠正基于性别, 民族等维度的薪酬差异的操作流程
domains:
  - performance-compensation
  - employee-relations
tags:
  - 薪酬公平
  - 合规
  - 分析
sources:
  - "Dessler, HRM 16e, Ch11"
  - "Noe et al., Strategic HRM 2ce, Ch5"
related_sources:
  - "raw/canonical/law/labor-law-2018/labor-law.md"
status: draft
created: 2026-07-03
updated: 2026-07-03
related_concepts:
  - "[[wiki/concepts/compensation.md]]"
  - "[[wiki/concepts/disparate-treatment-vs-impact.md]]"
  - "[[wiki/concepts/equal-employment-opportunity.md]]"
  - "[[wiki/concepts/human-resource-management.md]]"
  - "[[wiki/concepts/statistical-methods-for-hr.md]]"
  - "[[wiki/concepts/strategic-hrm.md]]"
related_playbooks:
  - "[[wiki/playbooks/salary-adjustment-process.md]]"
related_metrics:
  - "[[wiki/metrics/adverse-impact-ratio.md]]"
  - "[[wiki/metrics/compa-ratio.md]]"
related_templates:
  - "[[wiki/templates/pay-equity-analysis.md]]"
---
# 薪酬公平分析流程 SOP

## 共识定义
适用于企业定期或不定期开展内部薪酬公平性审核，通常按性别、民族等维度分析。推荐每年至少一次。

## 前置条件
- 员工薪资数据已整理（含基本工资、奖金、总现金）
- 岗位分类和职级体系已建立
- 分析人员具备基本统计知识

## 操作步骤

### Step 1: 确定分析范围和数据准备
- 确定分析维度：性别、民族、年龄、残障状况等
- 收集数据：员工 ID、职级、岗位类别、薪资（多口径）、绩效评级、任职年限、教育背景
- 数据匿名化处理（分析阶段不使用可识别个人信息）
- **输入**：HRIS 薪资数据
- **输出**：清洗后的匿名数据集

### Step 2: 描述性分析
- 分组计算各维度的平均薪资、中位薪资、薪资范围
- 按职级/职能拆解，观察差异分布
- 计算简单薪酬差异百分比
- **输出**：描述性统计报告

### Step 3: 回归分析
- 以薪资为因变量，构建多元回归模型
- 控制变量：职级、任职年限、绩效评级、教育背景、岗位职能
- 关键自变量：性别（或其他受保护维度）
- 解读系数：在控制其他因素后，不同群体的薪酬差异
- 评估统计显著性和实际显著性
- **输入**：匿名数据集
- **输出**：回归分析结果

### Step 4: 结果解读与分类
- 可解释差异（由合法的非歧视性因素引起）：绩效、经验、教育、岗位差异
- 不可解释差异（值得进一步调查）：相同职级/绩效/经验下的系统差异
- 设定阈值：超过 5% 的不可解释差异需调查
- **输出**：差异分类清单

### Step 5: 纠正措施
- 对识别的不可解释差异制定纠正方案
- 调整受影响的员工薪资至公平水平
- 检查招聘、晋升、初始定薪等环节是否存在系统性偏差
- 更新薪酬政策以防止未来出现类似差异
- **输入**：差异分类清单
- **输出**：纠正计划 + 政策更新建议

## 法律合规要点
- 同工同酬是法律要求（劳动法第 46 条）
- 不得因性别、民族等受保护特征而差异化薪酬
- 不同岗位的薪酬差异应以工作价值评估为依据
- 分析结果和纠正措施应保密，建议由法务参与流程

## 结束条件
- 不可解释的薪酬差异已纠正或已制定明确纠正计划
- 分析报告已提交管理层

## 参考文献
- Dessler, G. (2020). Human Resource Management (16e). Pearson, Ch11.
- Noe, R. A. et al. (2016). Strategic Human Resource Management (2ce). McGraw-Hill, Ch5.

## 连接
- [[wiki/concepts/human-resource-management.md|Human Resource Management]]
- [[wiki/concepts/statistical-methods-for-hr.md|Statistical Methods For Hr]]
- [[wiki/concepts/strategic-hrm.md|Strategic Hrm]]
