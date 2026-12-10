# DESIGN.md

> 版本：v0（骨架）· 适用：B 端企业产品的 Web 界面
> 读者：前端开发，以及帮开发写代码的 AI 工具

这是本设计体系的入口。先读完这一页（约 2 分钟），再按任务需要打开下面的章节，不必一次读完。

## 三层

| 层 | 管什么 | 章节 | 维护方式 |
| --- | --- | --- | --- |
| 基础规范 | 所有层都要遵守的规则：**视觉**（颜色、字体、间距、圆角、阴影）、**交互**（校验、提交、确认、反馈、空 / 加载 / 错误）、**文案** | [foundations/](./foundations/README.md)：[visual.md](./foundations/visual.md) · [behaviors.md](./foundations/behaviors.md) · [content.md](./foundations/content.md) | 视觉自动生成；交互、文案手写 |
| 基础组件 | 不带业务含义的控件：用哪个组件、哪档尺寸、各状态什么颜色 | [components/](./components/README.md) | 自动生成 |
| 业务组件 | 用基础组件拼出的 B 端场景区块和整页：查询列表、表单录入、详情查看 | [business/](./business/README.md) | 手写 + 可运行代码 |

带具体业务字段的模块（如「客户卡片」）不属于设计系统，留在各自产品里。

另有：[adapt-your-library.md](./adapt-your-library.md)（用你自己的组件库时怎么接）、[tokens/](./tokens/)（与组件库无关的 CSS 变量和 JSON）。

## 按任务读哪些

| 你要做的事 | 读这些 |
| --- | --- |
| 搭一个新页面 | 本页 → business 里最接近的业务组件 → foundations/behaviors |
| 改一个组件的样式 / 用法 | components 里对应的文件 |
| 写自定义组件 | foundations/visual（只用里面的变量）→ 最接近的 components 规格 |
| 用别的组件库或技术栈 | adapt-your-library → tokens |
| 写按钮文字、报错、提示 | foundations/content |

## 必须遵守（硬性规则）

1. **颜色只用语义色变量**（`var(--ds-color-*)`），不写色值、不用原始色板。
2. **文字只用文本角色**（`.ds-text-*` 或对应变量），不单独改字号、行高。
3. **间距、圆角、阴影只用规范里的数值**（`--ds-space-*`、`--ds-radius-*`、`--ds-shadow-*`）。
4. **控件尺寸四档**：迷你 24 / 小 28 / 默认 32 / 大 36。同一行用同一档；没有特殊理由用默认；筛选栏用小号。
5. **一个区域只有一个主要按钮。**
6. **亮色、暗色都要能用**：不写死只在一种主题下成立的颜色。
7. **能用组件库现成组件就不自己写**；组件库样式不符合规范时，改主题 / 套件，不在业务页面里单独覆盖。

## 怎么接入

**用本套件（React）**

```tsx
import { ThemeProvider, Button } from '@ds/react-arco';
import { IconPlus } from '@ds/react-arco/icon';
```

组件样式已经按规范调好，直接用组件库原来的 API。

**用别的组件库或技术栈**：引入 [tokens/tokens.css](./tokens/tokens.css)，再按 [adapt-your-library.md](./adapt-your-library.md) 把你组件库的主题变量映射到这些 token。

## 冲突时以谁为准

1. 本页的硬性规则
2. business（业务组件）/ foundations/behaviors（交互）里的具体规定
3. components 规格
4. foundations/visual（视觉）
5. 组件库默认样式（最低）

规范没写到的情况：选最接近的已有组件或业务组件，并在代码注释里写 `// DESIGN: 规范未覆盖，参照 xxx`，方便回头补规范。

## 交付前自查

- [ ] 页面里没有写死的色值、字号、px 间距（搜 `#`、`px`、`rgb` 检查）
- [ ] 控件尺寸一致，同一行没有混用档位
- [ ] 每个区域最多一个主要按钮
- [ ] 危险操作有二次确认（见 foundations/behaviors）
- [ ] 列表、表格有空状态、加载状态、错误状态
- [ ] 切到暗色看一遍
- [ ] 文案符合 foundations/content.md

<!-- TODO（待补）：版本记录；规范在线地址（Storybook）；联系人 -->

表格场景：[基础表格](./business/table-basic.md) · [树形表格](./business/table-tree.md) · [嵌套表格](./business/table-nested.md) · [交叉表格](./business/table-cross.md) · [卡片与看板](./business/table-views.md)。

详情场景：[详情区块、三种抽屉、详情 / 进度页与审批页](./business/detail-page.md)。

列表场景：[列表项、组合列表与文章列表](./business/list-items.md)（规则 ✅）。

- [工作台](./business/workbench.md)（规则 ✅）

- [应用框架](./business/app-shell.md)：整体布局、导航、个人菜单、通知与结果页（规则 ✅）。
- [设置](./business/settings.md)：个人资料、安全、通知、偏好、团队、成员、角色权限与日志（规则 ✅）。
- [数据概览](./business/data-overview.md)：筛选、目标指标、新图表与联动、明细表、指标分析（规则 ✅）。
