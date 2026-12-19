---
type: framework
title: Schein 变革管理模型 (Change Management & Change Leader)
aliases:
  - Schein Change Model
  - 变革管理模型
  - 变革领导力
  - 心理安全
  - 解冻-变革-再冻结
has_failure_modes: true
description: Schein 的组织变革模型——在 Lewin 解冻-变革-再冻结框架基础上发展,包含心理安全的核心作用的变革流程
domains:
- culture-change
tags:
  - change-management
  - leadership
  - organizational-change
  - culture-change
  - psychological-safety
sources:
- Schein, E.H. with Schein, P. (2017). Organizational Culture and Leadership, 5th
  ed. Wiley, Ch16.
- Lewin, K. (1947). Frontiers in group dynamics.
status: stable
created: 2026-07-04
updated: 2026-07-05
related_concepts:
  - "[[wiki/concepts/cultural-paradigm.md]]"
  - "[[wiki/concepts/learning-culture.md]]"
  - "[[wiki/concepts/organizational-change-stress.md]]"
  - "[[wiki/concepts/organizational-culture-definition.md]]"
  - "[[wiki/concepts/psychological-safety.md]]"
related_cases:
- "[[wiki/cases/dec-digital-equipment.md]]"
related_frameworks:
  - "[[wiki/frameworks/kotter-8-step-change-model.md]]"
  - "[[wiki/frameworks/force-field-analysis.md]]"
  - "[[wiki/frameworks/lewin-change-process.md]]"
related_playbooks:
- "[[wiki/playbooks/change-management-process.md]]"
---
# Schein 变革管理模型

## 框架定位

建立在 Lewin 解冻-变革-再冻结基础上的三阶段变革流程，以学习焦虑与心理安全的动态平衡为核心机制。

## 框架全景

```mermaid
graph TD
    subgraph "Stage 1: Unfreezing 解冻"
        D["① 确认否定信息<br/>Disconfirmation"]
        SA["② 激发生存焦虑<br/>Survival Anxiety"]
        LA["③ 克服学习焦虑<br/>Learning Anxiety"]
        PS["④ 提供心理安全<br/>Psychological Safety"]
        D --> SA
        SA --> LA
        LA --> PS
    end
    subgraph "Stage 2: Changing 变革"
        IM["⑤ 模仿与认同<br/>Imitation/Identification"]
        ST["⑥ 扫描与试错<br/>Scanning/Trial-Error"]
        CR["⑦ 认知重新定义<br/>Cognitive Redefinition"]
    end
    subgraph "Stage 3: Refreezing 再冻结"
        EM["⑧ 嵌入结构与系统<br/>Embed in Structures"]
        RN["⑨ 固化群体规范<br/>Reinforce Norms"]
    end
    PS --> Stage2
    Stage2 --> Stage3
```

> "You can't change culture if you don't understand the general change process in human systems."
>
> — Schein, *Organizational Culture and Leadership* 5e, Ch16

## 核心构成要素

### 阶段一：解冻（Unfreezing）— 创造变革动机

**步骤 1: 确认否定信息（Disconfirmation）**
外部或内部数据表明现状不可持续。来源：市场数据（市场份额下降）、内部调查（员工流失率上升）、丑闻或信息泄露。

> "Scandals or embarrassing leaks of information are often the most powerful kind of disconfirmation."

**步骤 2: 激发生存焦虑（Survival Anxiety）**
让成员意识到：如果不改变，重要目标将无法达成，核心价值会被妥协。生存焦虑是推动变革的正面力量。

**步骤 3: 识别学习焦虑（Learning Anxiety）**
承认学习新行为是困难的——成员可能害怕失去地位、自尊、能力感或群体归属感。学习焦虑是抵抗变革的根本原因。

**步骤 4: 提供心理安全（Psychological Safety）**
通过以下 8 项活动降低学习焦虑，使变革可行：

| # | 活动 | 说明 |
|:-:|:-----|:------|
| 1 | 提供令人信服的积极愿景 | 新方向必须是不可协商的，但具体路径可讨论 |
| 2 | 提供正式培训 | 传授新知识和新技能 |
| 3 | 让学习者参与 | 方法可以个性化，目标不可协商 |
| 4 | 训练"家族"团队 | 文化是群体嵌入的，需整个群体的新规范 |
| 5 | 提供资源 | 时间、实践场、教练、反馈 |
| 6 | 提供正面角色榜样 | 让学习者看到新行为的样子 |
| 7 | 提供支持小组 | 讨论学习挫折和进展 |
| 8 | 移除障碍并构建新支持系统 | 结构、奖励、控制系统必须与新方式一致 |

> "Creating such psychological safety involves eight activities that must be carried on almost simultaneously."

### 阶段二：变革（Changing）— 学习新方式

两种学习机制：

| 机制 | 适用情境 | 特点 |
|:-----|:---------|:-----|
| **模仿与认同（Imitation/Identification）** | 目标明确、有正面榜样可用 | 效率高，但可能内化不深 |
| **扫描与试错（Scanning/Trial-and-Error）** | 目标明确但需要个人化内化 | 耗时长，但内化程度深 |

**核心过程：认知重新定义（Cognitive Redefinition）**——学习新概念、旧概念的新意义、新评价标准。行为改变必须伴随认知重新定义才能持久。

> "Cognitive redefinition means that the direction of change is to some degree understood and accepted."

### 阶段三：再冻结（Refreezing）— 固化新文化

新学习嵌入到：结构与系统、奖励与控制机制、群体规范和惯例中。

## 工作原理

模型的核心机制是"两条焦虑的动态平衡"：

```
生存焦虑（Survival Anxiety） = 如果不改变的代价
学习焦虑（Learning Anxiety） = 如果改变的代价
```

**原则 1**：生存焦虑必须大于学习焦虑，变革才会启动
**原则 2**：降低学习焦虑（提供心理安全）比增加生存焦虑更有效
**原则 3**：行为改变必须伴随认知重新定义才能持久

## 适用条件

1. **文化变革项目**：当组织需要改变深层假设而非仅表面行为时
2. **组织转型**：并购后整合、业务模式转换、重大战略调整
3. **丑闻后重建**：如 BP 墨西哥湾漏油事件后文化重建
4. **渐进式文化进化**：通过心理安全逐步引导变化而非强制打破
5. **领导力继任**：新领导者需要理解变革的心理学动力

## 局限性

1. **时间与资源密集**：8 项心理安全活动需要大量资源和时间，在危机情境下可能不现实
2. **低估权力政治**：模型假设变革是理性过程，但实际变革充满了权力斗争
3. **阶段并非线性**：在实际组织中，解冻-变革-再冻结不是线性推进的，而是循环和重叠的
4. **忽略外部冲击**：以内部驱动力为主，对外部突发冲击（监管变化、市场剧变）的应对机制不充分
5. **"再冻结"概念的局限性**：在高度不确定的环境下，"再冻结"可能不恰当——需要持续学习而非再次固化

## 支撑概念

- [[wiki/concepts/organizational-culture-definition.md|组织文化定义]]——变革的文化对象
- [[wiki/concepts/cultural-paradigm.md|文化范式]]——变革的终极目标（范式转换）
- [[wiki/concepts/psychological-safety.md|心理安全]]——变革的核心机制
- [[wiki/concepts/learning-culture.md|学习文化]]——超越变革的理想状态
- [[wiki/concepts/organizational-change-stress.md|组织变革与压力]]——变革焦虑的另一视角

## 关联案例

- **Alpha Power（Ch16）**——正面案例：通过强制规则+即时培训+心理支持完成了从"英雄式供电"到"环境管家"的文化转型
- **Amoco 工程师（Ch16）**——扫描与试错学习机制的应用：工程师从嵌入式资源重组为独立咨询服务
- **DEC（Ch16）**——反面案例：强大的工程文化无法完成认知重新定义，市场转向后失败
- **BP Texas City / Gulf Oil Spill（Ch12）**——丑闻驱动的文化变革：安全声明与实际实践的致命不一致


## 常见失败模式

### 失败模式一：跳过「解冻」阶段，直接进入变革方案实施

- **表现**：在员工尚未意识到变革必要性、尚未感受到生存焦虑时，直接推出新流程和系统。变革推动者认为"时间紧迫，解冻太慢"
- **后果**：员工的学习焦虑远大于生存焦虑——新工作方式的恐惧压倒了对现状的不满。结果引发强烈抵制或消极配合，变革项目在初期就遭遇阻力墙
- **典型案例**：Schein 记录的 DEC 案例——强大的工程文化因缺乏足够的解冻过程，无法完成认知重新定义，最终市场转向后失败
- **避免方法**：解冻阶段提供心理安全比后续的变革措施本身更关键。在变革计划中为解冻分配不少于 30% 的时间预算
- **来源**：Schein, Organizational Culture and Leadership 5e, Ch16

### 失败模式二：过度依赖「增加生存焦虑」而非「降低学习焦虑」

- **表现**：领导者不断强调市场份额下降、竞争威胁等负面信息，认为只要让员工足够恐惧就会自动拥抱变革
- **后果**：过度的生存焦虑触发杏仁核劫持——认知资源被消耗在防御而非学习上。员工进入"战斗或逃跑"模式，学习新行为的能力反而下降
- **避免方法**：Schein 强调降低学习焦虑（提供培训、榜样、支持、资源）比增加生存焦虑更有效。理想状态是生存焦虑刚好略大于学习焦虑，而非压倒性的
- **来源**：Schein, Organizational Culture and Leadership 5e, Ch16

### 失败模式三：「再冻结」在不适宜的时刻——过度固化导致僵化

- **表现**：将新行为过快地嵌入结构和系统中，未给持续学习留出空间。或在不确定性高的环境下仍然追求"再冻结"
- **后果**：过早"再冻结"的文化在环境再次变化时成为新的变革障碍。组织陷入"解冻→变革→再冻结→再次解冻"的折腾循环
- **避免方法**：在高不确定环境下，用"持续学习"替代"再冻结"——将组织建设为学习型文化而非固化型文化。Schein 本人也承认再冻结概念在快速变化环境下需要重新审视
- **来源**：Schein, Organizational Culture and Leadership 5e, Ch16；Cummings & Worley, OD & Change 9e, Ch10

## 实践含义

在组织变革与领导力发展项目中，HR可将Schein模型作为规划变革流程的核心工具。首先，在"解冻"阶段，HR需要创造"心理安全"环境——通过沟通现状差距（如数据对比）激发变革紧迫感，同时提供明确的支持资源（如培训、教练）降低员工对失败的恐惧，确保不满于现状但尚可承受变革焦虑。其次，在"变革"阶段，领导者应通过榜样行为和系统性的信息确认（如新流程标杆案例）帮助员工学习新角色，而非仅靠命令。

在"再冻结"阶段，HR需设计正式制度（如绩效指标、晋升标准）与组织文化（如仪式、故事）双渠道固化新行为。例如，在数字化工具推行中，将新操作纳入KPI考核（制度冻结），同时让早期采用者分享成功故事来塑造规范（文化冻结）。此外，变革发起者应全程扮演"安全提供者"角色，定期进行变革健康度调查，及时识别并缓解因恐惧而抵制改革的群体。

## 参考文献

- Schein, E.H. with Schein, P. (2017). *Organizational Culture and Leadership*, 5th ed. Wiley, Ch16.
- Lewin, K. (1947). Frontiers in group dynamics.
