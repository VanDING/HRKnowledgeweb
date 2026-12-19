---
type: framework
title: Parallel Running（并行运行切换策略）
description: 新旧系统同时运行的变更切换策略框架，含四种切换策略（并行/直接/分阶段/试点）及其 HR 应用场景和切换后评审流程
domains:
  - change-management
  - hr-operations
sources:
  - "Wikipedia, Parallel running"
related_frameworks:
  - "[[wiki/concepts/change-management.md]]"
status: stable
created: 2026-07-08
updated: 2026-07-08
---

# Parallel Running（并行运行切换策略）

## 来源原文

> Parallel running is a strategy for system changeover where a new system slowly assumes the roles of the older system while both systems operate simultaneously. The phrase can refer to the process of changing a fragment of business information technology operation to a new system or to the technique applied by the human resources departments in which the existing staff stay on board during the transition to a new staff.
>
> — Wikipedia, Parallel running

并行运行是一种系统变更切换策略，新旧系统同时运作，新系统逐步接替旧系统角色。在 HR 场景中，指现有员工在过渡期间留任，与新员工并肩工作。

## 核心组件

### 四种切换策略对比

| 策略 | 方法 | 风险 | 成本 | 适用场景 |
|:-----|:-----|:----:|:----:|:---------|
| **Parallel Running（并行）** | 新旧系统同时运行 | 低 | 高 | 大型复杂系统、关键业务 |
| **Direct Changeover（直接切换）** | 旧系统立即被新系统替代 | 高 | 低 | 小型非关键系统 |
| **Phased Implementation（分阶段）** | 逐步替换旧系统模块 | 中 | 中 | 大型模块化系统 |
| **Pilot Running（试点）** | 小范围用户先行测试 | 中 | 中 | 用户量大的系统 |

### HR 应用场景

在人力资源管理中的并行运行典型应用：
- **岗位替换**：新老员工同岗工作，新员工表现达标后老员工退出
- **企业所有权变更**：保留现有员工一段时间，新员工跟随学习
- **系统实施培训**：新旧软件并行，确保过渡无故障

### 实施后评审框架（Post-Implementation Review）

切换后 3-6 个月进行评审，四项目标：
1. 确定新系统目标是否达成
2. 确保用户正确使用系统
3. 确保系统可维护且灵活
4. 识别开发流程缺陷，改进未来系统

## 运作机制

```
旧系统 ────────────────────────→ 终止
         并行运行期（对比输出、验证可靠性）
新系统 ─────────────────────────→ 独立运行
          ↑ 数据同时输入两个系统
```

并行运行的核心逻辑：通过同时输入相同数据并对比输出来验证新系统可靠性。如果确认新系统可接受，旧系统停止运行。从手动系统切换到计算机系统时，主要问题是数据录入。

## 优缺点

### 优势
- 结果可对比，确保新系统无错误
- 出错时可回退到旧系统
- 允许在无风险环境下培训员工

### 局限
- 双系统运作成本高昂（电力、人力、维护）
- 需要频繁维护和大量时间
- 员工需完成双倍工作量

## 适用条件

- 大型复杂系统的关键业务切换
- HR 团队过渡和关键岗位替换
- 对可靠性要求极高的系统变更
- 需要员工培训和信心建立的场景

## 参考文献

- Leadbetter, C., Blackford, R., & Piper, T. (2012). Cambridge International AS and A Level Computing Coursebook.
- Wikipedia, Parallel running. Retrieved from https://en.wikipedia.org/wiki/Parallel_running
