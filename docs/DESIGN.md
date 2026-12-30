# DESIGN.md

> 版本：1.0（2026-12-24）· 适用：B 端企业产品的 Web 界面
> 在线查看效果：https://shanew923.github.io/design-system/
> 纯文本文档清单：https://shanew923.github.io/design-system/llms.txt
> 读者：前端开发，以及帮开发写代码的 AI 工具

这是本设计体系的入口。先读完这一页（约 2 分钟），再按任务需要打开下面的章节，不必一次读完。

## 三层

| 层 | 管什么 | 章节 | 维护方式 |
| --- | --- | --- | --- |
| 基础规范 | 所有层都要遵守的规则：**视觉**（颜色、字体、间距、圆角、阴影、动效）、**交互**（校验、提交、确认、反馈、空 / 加载 / 错误）、**文案** | [foundations/](./foundations/README.md)：[visual.md](./foundations/visual.md) · [behaviors.md](./foundations/behaviors.md) · [content.md](./foundations/content.md) | 视觉自动生成；交互、文案手写 |
| 基础组件 | 不带业务含义的控件：用哪个组件、哪档尺寸、各状态什么颜色 | [components/](./components/README.md) | 自动生成 |
| 业务组件 | 用基础组件拼出的 B 端场景区块和整页，共 10 类场景，见下方「搭页面从哪里开始」 | [business/](./business/README.md) | 手写 + 可运行代码 |

带具体业务字段的模块（如「客户卡片」）不属于设计系统，留在各自产品里。

另有：[adapt-your-library.md](./adapt-your-library.md)（用你自己的组件库时怎么接）、[tokens/](./tokens/)（与组件库无关的 CSS 变量和 JSON）。

## 按任务读哪些

| 你要做的事 | 读这些 |
| --- | --- |
| 搭一个新页面 | 本页 → 下方「搭页面从哪里开始」里最接近的一行 → foundations/behaviors → foundations/content |
| 改一个组件的样式 / 用法 | components 里对应的文件 |
| 写自定义组件 | foundations/visual（只用里面的变量）→ 最接近的 components 规格 |
| 用别的组件库或技术栈 | adapt-your-library → tokens |
| 写按钮文字、报错、提示 | foundations/content |

## 搭页面从哪里开始

找到最接近的一行，先读规则，再按结构搭建，不从空白开始。「结构」列是纯文本，写明区块、状态、交互和边界数据，AI 工具可以直接读取；「看效果」列需要用浏览器打开。

| 要做的页面 | 规则 | 结构 | 看效果 |
| --- | --- | --- | --- |
| 条件 ≥ 3 个、经常组合查询的列表 | [list-page](./business/list-page.md) | [查询列表](https://shanew923.github.io/design-system/docs/usage/pattern/list-page.md) | [查询列表](https://shanew923.github.io/design-system/#/pattern/list-page) |
| 条件 ≤ 2 个、主要切换常用范围的列表 | [table-basic](./business/table-basic.md) | [基础表格](https://shanew923.github.io/design-system/docs/usage/pattern/basic-table.md) | [基础表格](https://shanew923.github.io/design-system/#/pattern/basic-table) |
| 有上下级的数据 | [table-tree](./business/table-tree.md) | [树形表格](https://shanew923.github.io/design-system/docs/usage/pattern/tree-table.md) | [树形表格](https://shanew923.github.io/design-system/#/pattern/tree-table) |
| 一条记录下还要看一组明细 | [table-nested](./business/table-nested.md) | [嵌套表格](https://shanew923.github.io/design-system/docs/usage/pattern/nested-table.md) | [嵌套表格](https://shanew923.github.io/design-system/#/pattern/nested-table) |
| 两个维度交叉对比 | [table-cross](./business/table-cross.md) | [交叉表格](https://shanew923.github.io/design-system/docs/usage/pattern/cross-table.md) | [交叉表格](https://shanew923.github.io/design-system/#/pattern/cross-table) |
| 用卡片浏览记录 | [table-views](./business/table-views.md) | [卡片列表](https://shanew923.github.io/design-system/docs/usage/pattern/cards.md) | [卡片列表](https://shanew923.github.io/design-system/#/pattern/cards) |
| 按阶段推进任务 | [table-views](./business/table-views.md) | [任务看板](https://shanew923.github.io/design-system/docs/usage/pattern/task-board.md) · [项目看板](https://shanew923.github.io/design-system/docs/usage/pattern/project-board.md) | [任务看板](https://shanew923.github.io/design-system/#/pattern/task-board) · [项目看板](https://shanew923.github.io/design-system/#/pattern/project-board) |
| 一条记录包含多组信息的列表 | [list-items](./business/list-items.md) | [组合列表](https://shanew923.github.io/design-system/docs/usage/pattern/contracts.md) | [组合列表](https://shanew923.github.io/design-system/#/pattern/contracts) |
| 以阅读为主的列表 | [list-items](./business/list-items.md) | [文章列表](https://shanew923.github.io/design-system/docs/usage/pattern/articles.md) | [文章列表](https://shanew923.github.io/design-system/#/pattern/articles) |
| 新建、编辑 | [form-page](./business/form-page.md) | [基础](https://shanew923.github.io/design-system/docs/usage/pattern/basic-form.md) · [分组](https://shanew923.github.io/design-system/docs/usage/pattern/grouped-form.md) · [分步](https://shanew923.github.io/design-system/docs/usage/pattern/step-form.md) · [嵌套](https://shanew923.github.io/design-system/docs/usage/pattern/nested-form.md) · [弹窗 / 抽屉](https://shanew923.github.io/design-system/docs/usage/business/modal-form.md) | [基础](https://shanew923.github.io/design-system/#/pattern/basic-form) · [分组](https://shanew923.github.io/design-system/#/pattern/grouped-form) · [分步](https://shanew923.github.io/design-system/#/pattern/step-form) · [嵌套](https://shanew923.github.io/design-system/#/pattern/nested-form) · [弹窗 / 抽屉](https://shanew923.github.io/design-system/#/business/modal-form) |
| 查看一条记录 | [detail-page](./business/detail-page.md) | [详情页](https://shanew923.github.io/design-system/docs/usage/pattern/details.md) · [详情抽屉](https://shanew923.github.io/design-system/docs/usage/business/detail-drawer.md) | [详情页](https://shanew923.github.io/design-system/#/pattern/details) · [详情抽屉](https://shanew923.github.io/design-system/#/business/detail-drawer) |
| 连续处理审批 | [detail-page](./business/detail-page.md) | [审批详情](https://shanew923.github.io/design-system/docs/usage/pattern/approval.md) | [审批详情](https://shanew923.github.io/design-system/#/pattern/approval) |
| 打开系统后的首页 | [workbench](./business/workbench.md) | [个人工作台](https://shanew923.github.io/design-system/docs/usage/pattern/personal-workbench.md) · [团队工作台](https://shanew923.github.io/design-system/docs/usage/pattern/team-workbench.md) | [个人工作台](https://shanew923.github.io/design-system/#/pattern/personal-workbench) · [团队工作台](https://shanew923.github.io/design-system/#/pattern/team-workbench) |
| 看指标和分析原因 | [data-overview](./business/data-overview.md) | [数据概览](https://shanew923.github.io/design-system/docs/usage/pattern/dashboard.md) · [指标分析](https://shanew923.github.io/design-system/docs/usage/pattern/analysis.md) | [数据概览](https://shanew923.github.io/design-system/#/pattern/dashboard) · [指标分析](https://shanew923.github.io/design-system/#/pattern/analysis) |
| 个人和系统设置 | [settings](./business/settings.md) | [个人设置](https://shanew923.github.io/design-system/docs/usage/pattern/personal-settings.md) · [系统设置](https://shanew923.github.io/design-system/docs/usage/pattern/system-settings.md) | [个人设置](https://shanew923.github.io/design-system/#/pattern/personal-settings) · [系统设置](https://shanew923.github.io/design-system/#/pattern/system-settings) |
| 整体框架、导航、403 / 404 / 500 | [app-shell](./business/app-shell.md) | [整体外壳](https://shanew923.github.io/design-system/docs/usage/business/app-shell.md) · [结果页](https://shanew923.github.io/design-system/docs/usage/pattern/result-page.md) | [整体外壳](https://shanew923.github.io/design-system/#/business/app-shell) · [结果页](https://shanew923.github.io/design-system/#/pattern/result-page) |

搭好后要替换业务字段、文案、示例数据和接口。示例里的客户、合同、项目等内容不要留在页面上。
没有接近的页面时，先选最接近的区块组合，再按「冲突时以谁为准」一节处理没写到的情况。

## 必须遵守（硬性规则）

1. **颜色只用语义色变量**（`var(--ds-color-*)`），不写色值、不用原始色板。
2. **文字只用文本角色**（`.ds-text-*` 或对应变量），不单独改字号、行高。
3. **间距、圆角、阴影只用规范里的数值**（`--ds-space-*`、`--ds-radius-*`、`--ds-shadow-*`）。
4. **控件尺寸四档**：迷你 24 / 小 28 / 默认 32 / 大 36。同一行用同一档；没有特殊理由用默认；筛选栏用小号。
5. **一个区域只有一个主要按钮。**
6. **亮色、暗色都要能用**：不写死只在一种主题下成立的颜色。
7. **能用组件库现成组件就不自己写**；组件库样式不符合规范时，改主题 / 套件，不在业务页面里单独覆盖。

## 怎么接入

**新项目**：下载[起步项目](https://shanew923.github.io/design-system/packages/ds-starter.zip)，主题、样式和给 AI 的规则都已配好。

```bash
curl -O https://shanew923.github.io/design-system/packages/ds-starter.zip
unzip ds-starter.zip && cd ds-starter
npm install && npm run dev
```

**已有的 React 18 项目**：两个包一起安装。

```bash
npm install https://shanew923.github.io/design-system/packages/ds-react-arco-0.4.0.tgz https://shanew923.github.io/design-system/packages/ds-business-0.4.0.tgz
```

在入口文件引入样式，并用 `ThemeProvider` 包住整个应用。`mode` 传 `light` 或 `dark`。

```tsx
import '@ds/react-arco/style.css';
import '@ds/business/style.css';
import { ThemeProvider, Button } from '@ds/react-arco';
import { IconPlus } from '@ds/react-arco/icon';
```

组件样式已经按规范调好，直接用组件库原来的 API。

**业务区块**从 `@ds/business` 导入，例如 `import { PageContainer, TableToolbar } from '@ds/business'`。区块不带业务内容，字段、选项和数据都由你传入。

**整页不在安装包里**：页面模式里看到的整页是案例，字段和数据都是示例。需要参考时，打开对应[页面模式用法](https://shanew923.github.io/design-system/llms.txt)里的「案例代码」，或下载[全部案例](https://shanew923.github.io/design-system/packages/ds-examples.zip)，复制需要的部分后换成自己的字段和接口。整页表单的修改判断、离开确认、防重复提交和出错定位由 `useFormActions` 负责，不重写。

**查询列表有现成模板** `ListTemplate`：传入标题、列、筛选条件和接口即可，查询、翻页、勾选、删除确认、加载、空、出错和地址同步都已做好，不重写。写法和属性见[查询列表](https://shanew923.github.io/design-system/docs/usage/pattern/list-page.md#直接用模板)。

**检查写好的页面**：在项目里运行，默认检查 `src`。

```bash
npx ds-check
```

它会找出写死的颜色、字号、间距、圆角和阴影，不存在的变量，绕开套件的写法，以及同一处的多个主要按钮，逐条给出位置和该换成什么。「必改」要全部改掉，「建议」由你判断。规范没写到、确实要例外时，在上一行写 `// DESIGN: 规范未覆盖，参照 xxx`，那一处就不再报。

**查组件怎么用、有哪些属性**

每个组件都有一份纯文本说明，包含适用场景、示例代码和属性，清单见 [llms.txt](https://shanew923.github.io/design-system/llms.txt)。例如[按钮](https://shanew923.github.io/design-system/docs/usage/component/button.md)、[表格工具栏](https://shanew923.github.io/design-system/docs/usage/business/table-toolbar.md)。

**用别的组件库或技术栈**：引入 [tokens/tokens.css](./tokens/tokens.css)，再按 [adapt-your-library.md](./adapt-your-library.md) 把你组件库的主题变量映射到这些 token。

## 冲突时以谁为准

1. 本页的硬性规则
2. business（业务组件）/ foundations/behaviors（交互）里的具体规定
3. components 规格
4. foundations/visual（视觉）
5. 组件库默认样式（最低）

规范没写到的情况：选最接近的已有组件或业务组件，并在代码注释里写 `// DESIGN: 规范未覆盖，参照 xxx`，方便回头补规范。

## 交付前自查

- [ ] 运行 `npx ds-check`，「必改」为 0，「建议」逐条看过（没装安装包时，搜 `#`、`px`、`rgb` 检查写死的数值）
- [ ] 控件尺寸一致，同一行没有混用档位
- [ ] 每个区域最多一个主要按钮
- [ ] 危险操作有二次确认（见 foundations/behaviors）
- [ ] 列表、表格有空状态、加载状态、错误状态
- [ ] 切到暗色看一遍
- [ ] 文案符合 foundations/content.md
