---
type: concept
title: 人员分析 (People Analytics)
aliases:
  - 人力数据分析
  - HR Analytics
  - 人才分析
  - Talent Analytics
  - 人力资本分析
description: 运用数据, 统计分析和预测建模来优化人力资源决策的过程
domains:
  - hr-analytics
  - strategy
sources:
  - Dessler, HRM 16e, Ch3
  - Armstrong, SHRM Handbook 8e, Ch28
  - Cascio & Boudreau, Investing in People 2e, Ch1-Ch2
  - Nyberg & Ulrich et al., The Age of HR, Ch1, Ch44, Ch47
  - Edwards, Edwards & Jang, Predictive HR Analytics 3e, Ch1-Ch3, Ch10
  - Becker, Huselid & Ulrich, The HR Scorecard, Ch4-Ch5
  - Ulrich et al., Victory Through Organization, Ch10
  - Carter et al., The Change Champion's Field Guide, Ch37
status: stable
created: 2026-07-03
updated: 2026-07-08
has_misconceptions: true
related_concepts:
  - "[[wiki/concepts/evidence-based-hrm.md]]"
  - "[[wiki/concepts/strategic-hrm.md]]"
  - "[[wiki/concepts/hrm-and-performance.md]]"
  - "[[wiki/concepts/analytics-designer-interpreter.md]]"
  - "[[wiki/concepts/hr-innovator-integrator.md]]"
  - "[[wiki/concepts/ml-in-hr.md]]"
  - "[[wiki/concepts/evidence-based-hr.md]]"
has_evidence: true
related_evidence:
  - "[[wiki/evidence/aon-2026-human-capital-trends.md]]"
related_frameworks:
  - "[[wiki/frameworks/hr-scorecard.md]]"
  - "[[wiki/frameworks/acai-model.md]]"
  - "[[wiki/frameworks/lamp-framework.md]]"
related_playbooks:
  - "[[wiki/playbooks/people-analytics-project.md]]"
  - "[[wiki/playbooks/salary-survey-process.md]]"
  - "[[wiki/playbooks/test-validation-process.md]]"
related_metrics:
  - "[[wiki/metrics/engagement-score.md]]"
  - "[[wiki/metrics/hr-metrics-overview.md]]"
---
# 人员分析 (People Analytics)
## 共识定义

人员分析（People Analytics）是运用数据、统计分析和预测建模来优化人才与组织决策的过程。**多源共识**认为，人员分析正在经历从"描述性报告"到"预测性洞察"再到"决策架构"的演进——其终极目标不是产生更多指标，而是改善每一个依赖人才与组织的管理决策的质量。

---

## 各源视角

### 📘 Dessler（HRM 16e, Ch3）—— 基础框架视角

Dessler 提供了人员分析的**入门框架**，定义了四个分析层级：

| 层级 | 核心问题 | 示例 |
|:----:|:---------|:-----|
| 描述性分析 | 发生了什么？ | 离职率 15%，招聘周期 30天 |
| 诊断性分析 | 为什么会发生？ | 离职主因是缺乏发展机会 |
| 预测性分析 | 可能发生什么？ | 高潜力员工离职风险预测 |
| 指导性分析 | 应该做什么？ | 针对高风险员工的保留策略 |

**常见 HR 度量指标**涵盖生产率、招聘、流失率、培训、敬业度、人力资本和 HR 效率七大类别。

### 📘 Cascio & Boudreau（Investing in People 2e, Ch1-Ch2）—— 决策科学视角

> "An essential pillar of any decision science is a measurement system that improves decisions."

Cascio & Boudreau 贡献了人员分析领域最系统的理论框架——**LAMP 框架**：

| 要素 | 含义 | 核心问题 |
|:----|:-----|:---------|
| **L**ogic（逻辑） | 因果逻辑链连接HR实践与业务成果 | "HR活动如何影响战略成功？" |
| **A**nalytics（分析） | 统计/研究设计能力 | "相关性是因果吗？" |
| **M**easures（度量） | 可靠有效的量化指标 | "测量什么？精度够吗？" |
| **P**rocess（过程） | 使用测量改进决策的管理流程 | "如何确保测量影响决策？" |

**四层分析成熟度**（Ch2）：
1. **Counting**（计数） → 2. **Clever Counting**（巧妙计数） → 3. **Insight**（洞察） → 4. **Influence**（影响）

> "Your goal should always be to get to the last step: influence."

### 📘 Becker, Huselid & Ulrich（The HR Scorecard, Ch4-Ch5）—— 成本效益视角

**成本效益分析的双重类型**（Ch4）：运营型（降低成本）vs 战略型（支持战略执行）。

**三步骤 ROI 确定法**：识别潜在成本 → 识别潜在收益 → 计算 ROI。

**选择成本分析项目的五项标准**：战略重要性、财务显著性、广泛影响、高变异性、聚焦直线经理关键问题。

**测量原理**（Ch5）的核心洞见：
- 只有**定比尺度**的指标（美元、百分比、天数）才具有内在管理价值
- **关系测量**优于**水平测量**——驱动决策的不是"有多少"而是"变量之间的关系有多大"
- Sears 案例：员工态度提升 5 分 → 客户满意度提升 1.3 分 → 收入增长 0.5%

### 📘 Nyberg & Ulrich（The Age of HR, Ch1, Ch44, Ch47）—— 决策架构师视角（最前沿）

**核心转变**：从"分析提供者"到**决策架构师（Decision Architect）**：

| 维度 | 传统分析角色 | 决策架构师 |
|:-----|:-----------|:----------|
| 关注点 | HR 流程效率 | 管理者的日常人才决策 |
| 核心问题 | HR 是否在场？ | HR 不在场时决策是否仍然优秀？ |
| 设计逻辑 | 提供信息 | 设计"教导"更好决策的系统 |

**AI+HI 协同**：AI 提供效率、模式识别和规模化分析；HI 提供语境判断、创造性和人际洞察。

**ACAI 模型**（Huselid, Ch22）——从"做分析"升级为"建立决策系统"：

```mermaid
graph LR
    Ask["Ask 问\n哪个战略问题最有价值？"] --> Collect["Collect 采集\n需要什么数据？"]
    Collect --> Analyze["Analyze 分析\n理论驱动的因果推断"]
    Analyze --> Influence["Influence 影响\n是否改变了管理决策？"]
```

### 📘 Edwards et al.（Predictive HR Analytics 3e）—— 预测建模视角

Edwards 的独特贡献在于将人员分析从描述性报告推进到**预测性建模**：

> "Descriptive reports... refer to the illustration of a set of data... For the vast majority of HR functions, this is the limit of the HR analytic capability."

**五大数据源分类**（Ch2）：员工画像数据、调查数据、业务数据、劳动力数据、外部数据。

**实战应用**（Ch10）：客户续投预测、培训影响建模、离职概率预测（逻辑回归）、招聘决策预测。

### 📘 Armstrong（SHRM Handbook 8e, Ch28）—— 数字化战略视角

Armstrong 将人员分析置于**数字化 HRM 战略**核心。数字化释放 HR 从事务性工作聚焦战略活动，数据支持循证决策，AI 改变 HR 服务的交付方式。

### 📘 Ulrich et al.（Victory Through Organization, Ch10）—— R7 胜任力视角

HRCS R7 将分析胜任力独立为 **Analytics Designer and Interpreter** 域。关键数据：对直线经理影响力 +14.9%，但对员工可能产生反效果（-6.8%）。

> "Metrics are superior to rewards because metrics are the fastest way to change behavior."

---

## 共识演进图谱

```mermaid
graph TD
    subgraph "第一代：计数"
        Counting["描述性报告\n计数、标杆对比"]
    end
    subgraph "第二代：洞察"
        LAMP["LAMP框架\n逻辑→分析→测量→流程"]
        CBA["成本效益分析\nROI、效用分析"]
    end
    subgraph "第三代：预测"
        Predictive["预测建模\n离职预测/培训效应"]
        ACAI["ACAI循环\n问→采集→分析→影响"]
    end
    subgraph "第四代：决策架构"
        DA["决策架构师\n设计决策环境"]
        AIHI["AI+HI协同\n效率+判断"]
    end
    
    Counting --> LAMP
    LAMP --> CBA
    CBA --> Predictive
    Predictive --> ACAI
    ACAI --> DA
    DA --> AIHI
```

---

## HR 场景含义

| 场景 | 适用框架 | 关键行动 |
|:-----|:---------|:---------|
| 刚建分析团队 | Dessler 四层级 | 从描述性报告起步，逐步升级 |
| 证明 HR 价值 | Cascio LAMP | 建立逻辑链连接 HR 实践与业务成果 |
| 具体项目 ROI | Becker CBA | 用三步骤法计算，区分运营 vs 战略 |
| 预测员工离职 | Edwards 建模 | 逻辑回归+HRIS 历史数据 |
| 升级分析角色 | Nyberg & Ulrich | 从提供信息转向设计决策环境 |
| 跨国数据分析 | ACAI | 注意多国数据可比性问题 |
| 数据隐私合规 | Personal Info Law | 数据分析需在个人信息法边界内运行 |

---

## 常见误区

### 误区一：人员分析就是做报表和仪表盘

- **表现**：分析团队的主要产出是定期报告、数据看板和描述性统计，止步于"What happened"层面
- **后果**：高管层认为分析团队只是"数据美工"，分析投入被视为成本而非战略投资
- **避免方法**：从描述性分析升级到诊断性和预测性分析，围绕战略问题而非数据可获取性组织工作（参见 Framework: ACAI 模型的 Ask 步骤）
- **来源**：Becker, Huselid & Ulrich, The HR Scorecard, Ch1, p.12-15

### 误区二：分析脱离业务问题，从数据出发而非从战略出发

- **表现**：分析团队因为"手头有离职数据"就分析离职率，而非先问"哪些关键角色的继任准备度不足"
- **后果**：产出大量"有趣但无用"的分析报告，无人采取行动
- **避免方法**：在每个分析周期开始时与业务领导确定3-5个战略性问题，只针对这些问题收集数据
- **来源**：Becker, Huselid & Ulrich, The HR Scorecard, Ch2, p.31-33; Nyberg & Ulrich, The Age of HR, Ch22 (ACAI)

### 误区三：数据驱动意味着不需要理论假设

- **表现**：直接对海量数据运行相关性分析或机器学习算法，期望"数据自己说话"
- **后果**：发现虚假相关（spurious correlations），将相关关系误认为因果关系，导致错误管理决策
- **避免方法**：分析应始于理论驱动的因果逻辑链（参见 Framework: LAMP 框架的 Logic 要素），先建立假设再用数据检验
- **来源**：Cascio & Boudreau, Investing in People 2e, Ch1; Becker et al., The HR Scorecard, Ch2, p.44-47（Senge 系统思维定律）

### 误区四：分析的价值在于报告的美观度和模型的复杂度

- **表现**：追求仪表盘可视化效果、使用最前沿的机器学习算法，但忽略了分析是否改变了管理决策
- **后果**：分析团队被视为"技术展示"而非业务伙伴，ROI 无法体现
- **避免方法**：以"影响了多少决策"而非"产出了多少报告"作为分析成功的衡量标准（参见 ACAI 的 Influence 步骤）
- **来源**：Nyberg & Ulrich, The Age of HR, Ch22 (ACAI — "Influence is the biggest separator between high-maturity and low-maturity analytics efforts")

### 误区五：人员分析必然会侵犯员工隐私

- **表现**：因担心隐私争议而放弃有价值的分析项目，或反之在未建立数据治理框架的情况下盲目收集分析数据
- **后果**：要么错失分析洞察机会，要么引发员工不信任和法律风险
- **避免方法**：以"隐私即设计"（Privacy-by-Design）为原则，从项目启动阶段就嵌入数据伦理审查
- **来源**：Nyberg & Ulrich, The Age of HR, Ch22（伦理与信任是一级设计需求）

## 学派分歧

（暂无学派分歧内容，待从多源视角补充）

## 关联案例

- 暂未提取

## 实践含义

（暂无独立实践含义，待来源补充）

## 参考文献

- Dessler, G. (2020). *Human Resource Management* (16e). Pearson, Ch3.
- Cascio, W.F. & Boudreau, J.W. (2011). *Investing in People* (2e). FT Press, Ch1-Ch2.
- Becker, B., Huselid, M. & Ulrich, D. (2001). *The HR Scorecard*. Harvard Business School Press, Ch4-Ch5.
- Nyberg, A.J. & Ulrich, D. et al. (2026). *The Age of HR*. Center for Executive Succession, Ch1, Ch44, Ch47.
- Edwards, M.R., Edwards, K. & Jang, D. (2024). *Predictive HR Analytics* (3e). Kogan Page, Ch1-Ch3, Ch10.
- Armstrong, M. (2021). *SHRM Handbook of HR Management* (8e). Kogan Page, Ch28.
- Ulrich, D., Brockbank, W., & Ulrich, M. (2017). *Victory Through Organization*. McGraw-Hill, Ch10.