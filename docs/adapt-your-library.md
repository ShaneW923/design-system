# 用你自己的组件库

规范和组件库无关。不用本套件（React + Arco）时，按下面三步接入。

> 下表只列主要变量。其余变量按名称对照 [tokens.json](./tokens/tokens.json)，每个变量都带用途说明。

## 第一步：引入 token

引入 [tokens/tokens.css](./tokens/tokens.css)。亮色写在 `:root`，暗色在根元素加 `data-theme="dark"`。
其他技术栈（小程序、Flutter、原生）用 [tokens/tokens.json](./tokens/tokens.json) 自己生成。

## 第二步：把组件库的主题变量映射到 token

只改组件库的**主题层**（主题变量、ConfigProvider、Less / CSS 变量），不在业务页面里覆盖样式。

| 规范 | 要映射到组件库的 | Arco 写法（参考） | 你的组件库 |
| --- | --- | --- | --- |
| 主色实底 `fill.primary` / `-hover` / `-active` | 主色、悬停、按下 | `--primary-6/5/7` | <!-- 填 --> |
| 主色禁用 `fill.primary-disabled` | 主色禁用 | `--color-primary-light-3` | |
| 文字 `text.strong` / `medium` / `weak` / `disabled` | 一级～禁用文字 | `--color-text-1～4` | |
| 链接 `text.link` 系列 | 链接 / 文字按钮 | — | |
| 边框 `border.*` | 边框色 | `--color-border-*` | |
| 填充 `fill.secondary` 系列 | 输入框底、次要按钮底 | `--color-fill-*`、`--color-secondary*` | |
| 圆角 4 / 6 / 8 / 12 | 控件 / 大控件 / 卡片 / 浮层 | `--border-radius-small/medium` | |
| 控件高度 24 / 28 / 32 / 36 | 尺寸档位 | `@size-mini/small/default/large` | |
| 阴影 1 / 2 / 3 | 阴影 | 编译期常量，需逐条覆盖 | |

未覆盖：完整映射清单，以及 antd 等其他组件库的变量名。需要时对照 tokens.json 整理。

## 第三步：处理组件库与规范不一致的地方

有些差异改不了主题变量，需要写覆盖样式或换组件。常见几类：

- **档位数不同**：antd / TDesign / Semi 只有三档（24 / 32 / 40）。28 档用 small + 自定义高度；40 档不用。
- **输入框样式**：本规范是填充式；antd、TDesign 默认描边式，需要改成填充（或用 variant="filled"）。
- **字重**：组件库写死 500 的地方，标题改为 600。
- 每个组件规格里的「设计决策」写了本规范与常见做法的差别，逐个对照。

## 交互规则的实现

[behaviors.md](./foundations/behaviors.md) 里有几条规则需要改组件库的默认值。本套件（Arco）已在 `ThemeProvider` 里统一设好，用别的组件库时自己设置：

| 规则 | Arco（本套件已设） | antd | TDesign | Semi |
| --- | --- | --- | --- | --- |
| 输入时校验 | 默认如此 | 默认如此 | 默认如此 | 默认如此 |
| 提交时滚到第一个错误 | `Form scrollToFirstError` ✅ | `Form scrollToFirstError` | `Form scrollToFirstError` | `Form autoScrollToError` |
| 远程校验失焦触发 | 该规则 `validateTrigger: 'onBlur'` | 该规则 `validateTrigger: 'onBlur'` | 该规则 `trigger: 'blur'` | 该字段 `trigger="blur"` |
| 必填 `*` 在标签前 | 默认如此 | 默认如此 | 默认如此 | 默认在后，需改样式 |
| 弹窗确定按钮加载 | `onOk` 返回 Promise 即自动加载 | 普通弹窗设 `confirmLoading` | 设 `confirmLoading` | 待查 |
| 危险确认焦点在「取消」 | `confirmAction` ✅ | `Modal.confirm autoFocusButton: 'cancel'` | 待查 | 待查 |
| 全局消息 3 秒 | 默认 3 秒 | 默认 3 秒 | 默认 3 秒 | 默认 3 秒 |
| 需要处理的通知不自动关闭 | `duration: 0` | `duration: 0` | `duration: 0` | `duration: 0` |
| 校验提示改成通顺的中文 | `Form validateMessages` ✅（validate-messages.ts） | `Form validateMessages` | `Form errorMessage` | 待查 |
| 表格空单元格显示 `-` | `Table placeholder` ✅ | 待查 | 待查 | 待查 |
| 加载图标延迟 300ms | `Spin delay` ✅ | `Spin delay` | `Loading delay` | 待查 |

## 业务组件只依赖套件

业务组件不写组件库的内部类名，只用套件（`@ds/react-arco`）提供的组件、属性和下面几样能力。换组件库时，在新套件里实现同样的内容，业务组件的样式不用改。

| 能力 | 用途 |
| --- | --- |
| `confirmAction` | 二次确认：警告图标、窄屏留边、打开后焦点在取消按钮 |
| `StepDot` | 自定义步骤点的外框，保证点与连接线对齐 |
| body 的 `data-theme` 属性 | 当前主题，值为 `light` 或 `dark`，图表和暗色样式读取它 |
| `ds-part-*` 类名 | 调整组件内部的样式，见下表 |

`ds-part-*` 可以挂在组件上，也可以挂在外层容器上，由套件实现。

| 组件 | 类名 |
| --- | --- |
| 卡片 | `card-compact` 内容留白 16；`card-compact-mobile` 仅窄屏留白 16；`card-selected` 选中底色；`stretch` 同排等高 |
| 表格 | `cell-fill` 内容占满单元格；`table-contained` 内容不超出列宽；`table-sort-clear` 排序图标更清楚；`table-editable` 单元格内放输入控件 |
| 页头、步骤条 | `page-header-flush` 去掉外边距，可换行；`steps-scroll` 横向滚动；`steps-scroll-mobile` 仅窄屏滚动 |
| 描述列表、时间轴 | `descriptions` 标签次要、内容可换行；`descriptions-stack` 窄屏抽屉内逐项堆叠；`timeline-compact` 条目间距 16 |
| 抽屉、标签页 | `drawer-fill` 内容自行排版和滚动；`tabs-gap` 内容间距 16；`tabs-wrap` 标签换行；`tabs-scroll-mobile` 窄屏横向滚动 |
| 导航菜单 | `nav` 菜单项排版；`nav-top` 顶栏下划线选中；`nav-collapsed` 收起成图标栏；`nav-divided` 分组加线 |
| 其他 | `input-fill` 输入框占满容器；`upload-plain` 只留触发按钮；`checkbox-readable` 禁用时仍看得清勾选；`status-large` 状态点 12px；`empty-readable` 空状态说明用次要色 |

组件的名称和属性仍以 Arco 为准（如 `Table` 的 `columns`、`Form.Item` 的 `rules`）。换成属性不同的组件库时，新套件需要包一层转换，或修改业务组件的调用。

## 自查

接完后，对照 [components/](./components/README.md) 的规格，在你的组件上量颜色、尺寸、内边距，亮色和暗色都要量。


## 图表：VChart 主题接入

✅ 工作台接入方案已定（2026-12-09）。

- 图表主题在运行时读取 CSS 变量，因为 canvas 图表不能直接使用 CSS var 字符串。
- 读取 `getComputedStyle(document.body)`，找不到时回退根节点，因为颜色变量定义在 body 上。
- `useThemeMode()` 变化后下一帧读取变量，同时监听 body 的 `data-theme` 属性，因为切换时需等待套件写入属性。
- 按 `chart.categorical-1～7` 固定系列域，轴线与网格接 `border.weak`，轴 / 图例接 `text.medium`，因为系列识别与界面层级应一致。
- 提示框接 `background.elevated`、`text.strong`、`border.weak`、`--ds-shadow-2`，字体接 sans / numeric，因为浮层和数字阅读应与界面一致。
- 更换图表库时仍需对接系列域、轴 / 网格、图例、标签、提示框、字体、主题重绘与空加载状态，因为这些是体验契约。
- 保留摘要、数据标签 / 数值图例、查看数据表格，因为分类色并非在每种背景下都达到 3:1。
- VChart 渲染按需延迟加载，因为非图表页面无需立即执行图表模块；新增依赖为 `@visactor/vchart` 与 `@visactor/react-vchart`。
- 官方接口参考：[React VChart](https://visactor.io/vchart/guide/tutorial_docs/Cross-terminal_and_Developer_Ecology/react)、[主题配置](https://www.visactor.io/vchart/guide/tutorial_docs/Theme/Theme)。


## 应用框架接入自己的路由

✅ 应用框架接入方案已定（2026-12-09）。

- AppShell 由 `items`、`activeKey`、`onNavigate` 控制，因为导航应由宿主路由决定。
- 接 react-router 时把 `useLocation().pathname` 作为 activeKey，把 `useNavigate()` 返回的 navigate 接到 onNavigate，因为框架不需要再持有一份路由状态。
- 菜单 key 与页面 pathname 对齐，权限过滤写入 hidden；直接访问还需由宿主鉴权，因为菜单隐藏不能替代权限控制。
- 离开表单的检查放在 onNavigate 前，允许后再调用 navigate，返回 false 可保留抽屉导航，因为取消离开时不能先切页面。
- 表单页放进框架时，把有无修改告诉框架，切换菜单前才能先确认，写法见[全部案例](https://shanew923.github.io/design-system/packages/ds-examples.zip)里的 shell/AppShellDemo.tsx；有独立滚动的审批 / 表单页给 AppShell contained，因为吸底操作栏应贴内容区。
- 个人菜单的 onThemeChange 接宿主 ThemeProvider，system 用 matchMedia 监听，因为图表也需要得到解析后的亮暗主题。
- 网站演示里的 hash 导航仅用于演示，可被自己的路由替换；不把演示权限、登录或消息状态当成真实接口。


## 数据概览与顺序色接入

✅ 数据概览接入方案与顺序色已定（2026-12-10）。

- 复用 DashboardFilter 的 value / onChange，用 dimensions 传入可筛选的维度，把 range / from / to / conditions / compare / filters 转为接口条件，因为图表和导出应查询同一范围。
- charts/theme.ts 读取 chart.sequential-1～6，亮浅到深、暗深到亮；热力图通过同一数值域映射，因为分类色没有大小顺序。
- FunnelChart 是按流程顺序的横向条，GaugeChart 以两个扇区构成半圆进度，HeatmapChart 使用热力图序列，BarChart 可堆叠或百分比；均沿用 ChartRenderer 懒加载，因为不应给非图表首屏引入 VChart。
- onCategorySelect 同时接图形点击与查看数据行按钮，宿主更新 filters；标签移除同样更新受控值，因为交互需要可追溯。
- DashboardCardState 处理单卡重载 / 首次失败；替换为真实请求时按请求标识丢弃过期响应，因为快速筛选不能被旧结果覆盖。
- 路径用于框架选中与标题焦点，查询参数用于筛选；从概览到分析与返回都带 dashboardQuery，因为筛选变化不应被当作换页。
- 新图表接口参考：[热力图](https://visactor.io/vchart/guide/tutorial_docs/Chart_Types/Heatmap)、[事件](https://visactor.io/vchart/guide/tutorial_docs/Event)。


## 设置页接入（✅）

- 路由使用 `/settings/personal/{profile|security|notifications|preferences}` 与 `/settings/system/{team|members|roles|logs}`；SettingsLayout负责内部分类，系统设置在框架只占一个菜单项。
- 受控路由传activeKey / onNavigate / onDirtyChange，离开保护复用useHashNavigation；外层路由需接收dirty，不能在业务页外绕过确认。
- permissions由宿主传能力值，无权限展示遵循behaviors；前端隐藏 / 禁用不替代后端鉴权。
- 偏好和个人菜单传同一themePreference / onThemeChange；单独使用时由宿主更新ThemeProvider。
- 本地SettingsSession仅保留本次演示已保存值，刷新恢复；真实业务替换保存回调、查询和鉴权。账号表单不保存密码或原始手机号，不实际发送验证码 / 邀请。
