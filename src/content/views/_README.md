# Views 层 — 使用说明

> **views/ 是纯编排层。所有 View 都只引用 wiki/ 卡片，不创造知识对象。**

## 架构定位

```
raw/    → 原材料（论文原文、书籍、法律条文、案例）
wiki/   → 唯一的知识创作区（concepts · frameworks · playbooks · metrics · templates）
views/  → 唯一的编排层（五种切割方式，全部平等）
```

## 五种视图类型

所有 View 在层级上完全平等。区别仅在于组织方式（`view_type`）不同。

| 类型 | 目录 | 组织方式 | 典型问题 |
|:-----|:-----|:---------|:---------|
| **Domain** | `domains/` | 按"业务领域"组织 | "绩效管理包含什么？" |
| **Path** | `paths/` | 按"学习顺序"组织 | "如何成为 HRBP？" |
| **Topic** | `topics/` | 按"跨域线索"组织 | "AI 如何改变 HR？" |
| **Decision** | `decisions/` | 按"对比维度"组织 | "OKR 还是 KPI？" |
| **Action** | `actions/` | 按"执行步骤"组织 | "年度调薪怎么做？" |

## 目录结构

```
views/
├── _index.md               # views 层总索引
├── README.md               # 本文件
├── domains/                # 领域地图（待 Phase 1 域发现后创建）
│   └── _index.md           # 域导航索引
├── paths/                  # 学习路径（待建）
│   ├── _index.md
│   └── *.md
├── topics/                 # 专题洞见
│   ├── _index.md
│   ├── ai-transformation.md
│   └── ob-psychology.md
├── decisions/              # 决策台（待建）
│   ├── _index.md
│   └── *.md
├── actions/                # 任务启动器（待建）
│   ├── _index.md
│   └── *.md

```

**当前状态**：`domains/` 目录已清空，待执行 Phase 1 数据驱动域发现后重建。`paths/`, `decisions/`, `actions/` 待后续阶段创建。

## Schema 规范

所有 View 的完整模板与校验规则见 `schemas/view.schema.md`。建卡前必须阅读。

## 创建新 View 的工作流

1. 确认需求属于哪种视图类型（Domain / Path / Topic / Decision / Action）
2. 查阅 `schemas/view.schema.md` 中对应类型的模板
3. 只从 `wiki/` 引用卡片——不要在 View 中定义任何新知识
4. 验证所有 `[[wiki/...]]` 链接指向已存在的文件
5. 确保 `views_related` 中填写的关联视图路径正确

## 引用规范

### 引用 wiki 卡片

```markdown
[[wiki/concepts/performance-management.md]]
[[wiki/frameworks/balanced-scorecard.md]]
[[wiki/playbooks/performance-review-meeting.md]]
[[wiki/metrics/hr-roi.md]]
[[wiki/templates/360-feedback-form.md]]
```

### 引用其他视图

```markdown
[[views/domains/talent-lifecycle.md]]
[[views/topics/ai-transformation.md]]
```

### 带显示文本的引用

```markdown
[[wiki/concepts/xxx.md|绩效管理]]
```

## 核心禁忌

- ❌ 不要在 views/ 中定义新概念、新框架、新流程
- ❌ 不要在 views/ 中存放知识对象的定义或描述（那应该在 wiki/ 中）
- ❌ 不要创建 `view_type` 以外的自定义目录结构
- ✅ 只做筛选、关联、叙事、编排
