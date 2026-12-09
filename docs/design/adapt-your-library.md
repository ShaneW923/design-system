# 用你自己的组件库

规范和组件库无关。不用本套件（React + Arco）时，按下面三步接入。

> 状态：骨架。Arco 的完整映射见 `packages/build/src/arco.ts`、`arco-components.ts`，可作为参考实现。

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

<!-- TODO：补全完整映射清单（从 arco.ts 导出），并给 antd 填一列作为第二个参考 -->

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
| 危险确认焦点在「取消」 | `Modal.confirm` 默认如此（列表页模板实测） | `Modal.confirm autoFocusButton: 'cancel'` | 待查 | 待查 |
| 全局消息 3 秒 | 默认 3 秒 | 默认 3 秒 | 默认 3 秒 | 默认 3 秒 |
| 需要处理的通知不自动关闭 | `duration: 0` | `duration: 0` | `duration: 0` | `duration: 0` |
| 校验提示改成通顺的中文 | `Form validateMessages` ✅（validate-messages.ts） | `Form validateMessages` | `Form errorMessage` | 待查 |
| 表格空单元格显示 `-` | `Table placeholder` ✅ | 待查 | 待查 | 待查 |
| 加载图标延迟 300ms | `Spin delay` ✅ | `Spin delay` | `Loading delay` | 待查 |

## 自查

接完后，打开本仓库 Storybook 的「实测」页对照，或用同样方法在你的组件上量：颜色、尺寸、内边距与规格一致。


## 图表：VChart 主题接入

✅ 工作台接入方案已定（2026-12-09）。

- 从 `packages/business/src/charts/theme.ts` 接入主题，因为 canvas 图表不能直接使用 CSS var 字符串。
- 读取 `getComputedStyle(document.body)`，找不到时回退根节点，因为当前颜色变量由 `html body` 与 `body[arco-theme]` 定义。
- `useThemeMode()` 变化后下一帧读取变量，同时监听 body 的 `arco-theme` 属性，因为切换时需等待套件写入属性。
- 按 `chart.categorical-1～8` 固定系列域，轴线与网格接 `border.weak`，轴 / 图例接 `text.medium`，因为系列识别与界面层级应一致。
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
- FormPage 可传 onDirtyChange 和 embedded；有独立滚动的审批 / 表单页给 AppShell contained，因为吸底操作栏应贴内容区。
- 个人菜单的 onThemeChange 接宿主 ThemeProvider，system 用 matchMedia 监听，因为图表也需要得到解析后的亮暗主题。
- AppShellDemo 的 hash 控制器仅用于演示，可被自己的路由替换；不把演示权限、登录或消息状态当成真实接口。
