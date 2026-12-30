# 卡片与看板视图

> 区块与整页 🟢 · 规则 ✅ 已定（2026-12-09）。区块从 `@ds/business` 导出，整页见案例代码：[卡片列表](https://shanew923.github.io/design-system/docs/examples/cards.md)、[任务看板](https://shanew923.github.io/design-system/docs/examples/task-board.md)、[项目看板](https://shanew923.github.io/design-system/docs/examples/project-board.md)。

## 什么时候用 / 不用

| 场景 | 选择 | 原因 |
| --- | --- | --- |
| 横向比较多个字段、批量操作 | ✅ 表格 | 同列对齐便于比较与批处理 |
| 每条关键信息 ≤ 4 个，以浏览和单条处理为主 | ✅ 卡片 | 标题、状态和摘要可集中阅读 |
| 按状态流转，要查看阶段数量或拖动改状态 | ✅ 看板 | 同时呈现阶段与待办分布 |

✅ 列表筛选样式按场景选：条件 ≤ 2 个用基础表格，≥ 3 个用查询列表（见[查询列表](./list-page.md)）。

## 区块与顺序

✅ 卡片页：PageContainer → TableCard 内快捷类型 / 搜索 / 筛选 / 视图切换 → CardGrid → 分页；沿用查询上下文。

✅ 看板页：页头 → 快捷筛选或搜索 / 视图切换 → KanbanBoard → 列内任务，保留状态流转关系。

| 区块 | 用途 |
| --- | --- |
| RecordCard | 标题、状态插槽、最多三行字段、人员和底部辅助信息 |
| CardGrid | 自适应网格，或带标题、数量、额外操作的分组 |
| ViewSwitch | 受控列表 / 卡片 / 看板选择，只显示允许的视图 |
| KanbanBoard | 受控列与记录、原生拖拽、目标与插入位置提示 |
| KanbanColumn | 状态点、名称、数量、添加 / 更多、空列 |
| TaskCard | 标题、优先级、描述、子任务进度、成员、评论 / 附件计数 |

✅ 复用 PageContainer、TableToolbar、QuickViews、QuickFilterBar、TableCard、人员 / 状态 / 图标区块、DetailDrawer 和 ModalForm，因为重复用到的区块只维护一份。

## 尺寸与间距

✅ 卡片圆角 8、业务头像 24 / 文字 12，取既有规范。

✅ 卡片网格最小宽 280、间距 16、分组间距 24，窄屏单列收进可用宽度，保证内容可读。

✅ 看板列宽固定 280、列间距 16，容器横向滚动，避免撑破页面。

✅ 列高默认跟随内容、各列等高，只有页面一层纵向滚动；需要固定高度时传 columnHeight，列内滚动，避免两层滚动。

✅ 看板页大底色用白色（background.primary）；列内「添加任务」底色与筛选框一致（fill.secondary 叠在页面底色上，避免半透明色叠在列底上变深）。

✅ 列头不用整条状态底色，只在标题前加状态点，降低并排多列的色彩干扰。

✅ 看板列底用 fill.tertiary，比筛选框（fill.secondary）浅一级；任务卡片不加边框，靠浮起底色与列底区分，暗色再叠一层 fill.secondary。

✅ 有人员时显示头像图片；没有头像时才用姓名首字。演示环境由 PersonAvatarProvider 提供示例头像。

✅ 字段标签、描述和辅助信息使用 text.medium，值用 text.strong；文字角色最小 12（引用[基础规范 · 视觉](../foundations/visual.md)文本角色）。

## 状态

✅ 空 / 加载 / 错误分别提供空态、加载反馈和重试，失败时保留查询条件（引用[基础规范 · 交互](../foundations/behaviors.md)「加载 / 空 / 错误」）。

✅ 空列保留列头与添加；全部任务为空时显示整体空态与新建入口，避免只有空列。

✅ 卡片悬停使用阴影 1，键盘聚焦显示焦点框；拖动中的卡片半透明，目标列使用 fill.selected、插入线用 border.focus，区分可投放位置。

## 逻辑

✅ 搜索与筛选变化回第一页；切换列表 / 卡片时保留条件和页码，避免重复查询。

✅ 分组总览每组最多四张，查看全部进入该类型；总览不分页，类型页与列表使用标准分页，避免预览和分页混淆。

✅ 点卡片或 Tab 聚焦后 Enter 打开详情；切换视图复用同一份记录，避免详情和列表状态不同步。

✅ 拖到其他列改变状态，同列只调整顺序；默认不确认、完成后显示消息，保持连续操作。

✅ 任务更多菜单提供移动到 / 上移 / 下移，打开时焦点进入菜单，为键盘提供替代入口。

✅ 列内添加预填该列状态；保存后插入所选状态的列首，减少重复选择。

✅ 修改后关闭表单先确认，危险操作确认的默认焦点在取消（引用[基础规范 · 交互](../foundations/behaviors.md)）。

## 文案与实现

✅ 搜索占位说明搜索范围；提示和操作使用动词 + 对象（引用[基础规范 · 文案](../foundations/content.md)）。

✅ 空记录「还没有{名称}」；无结果「没有找到匹配的{名称}」+「清空搜索」；移动反馈“已移到「{名称}」”，帮助确认操作结果。

示例字段与保存均为本地模拟，刷新页面恢复数据。邀请 / 更多操作的反馈带演示说明，不表示已接入服务。接入产品时替换示例数据、任务保存和查询接口。

效果：[卡片列表](https://shanew923.github.io/design-system/#/pattern/cards) · [任务看板](https://shanew923.github.io/design-system/#/pattern/task-board) · [项目看板](https://shanew923.github.io/design-system/#/pattern/project-board) · [记录卡片](https://shanew923.github.io/design-system/#/business/record-card) · [看板](https://shanew923.github.io/design-system/#/business/kanban-board)。
