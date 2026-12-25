# 按钮 Button

触发一个操作。一组操作里只放一个主要按钮；其余用次要、线框或文字按钮。

## 结构

| 部位 | 说明 |
| --- | --- |
| 容器 | 高度按档位；左右内边距含 1px 边框（无边框的类型边框为透明） |
| 文字 | 迷你 body-small（12 / 20），其余 body-medium（14 / 22），字重 400 |
| 图标（可选） | 与文字同字号；图标和文字之间的间距随档位变化 |
| 仅图标 | 正方形，边长 = 高度 |

## 尺寸

| 档位 | 高度 | 左右内边距（含 1px 边框） | 文本角色 | 图标 | 图标与文字间距 | 圆角 | 仅图标边长 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 迷你（mini） | 24 | 12 | body-small | 12 | 4 | 4 | 24 |
| 小（small） | 28 | 16 | body-medium | 14 | 6 | 4 | 28 |
| 默认（default） | 32 | 16 | body-medium | 14 | 8 | 4 | 32 |
| 大（large） | 36 | 20 | body-medium | 14 | 8 | 6 | 36 |

## 状态颜色

每格是语义色名称（CSS 变量 = `--ds-color-` + 名称里的点换成短横线），数值见 [基础规范 · 视觉](../foundations/visual.md#颜色)。

| 类型 | 何时用 | 默认 | 悬停 | 按下 | 禁用 |
| --- | --- | --- | --- | --- | --- |
| 主要（primary） | 页面或弹窗里最重要的一个操作：提交、保存、新建 | 底 `fill.primary`<br>字 `text.on-solid` | 底 `fill.primary-hover`<br>字 `text.on-solid` | 底 `fill.primary-active`<br>字 `text.on-solid` | 底 `fill.primary-disabled`<br>字 `text.on-solid-disabled` |
| 次要（secondary） | 默认按钮：取消、返回、一般操作 | 底 `fill.secondary`<br>字 `text.medium` | 底 `fill.secondary-hover`<br>字 `text.medium` | 底 `fill.secondary-active`<br>字 `text.medium` | 底 `fill.tertiary`<br>字 `text.disabled` |
| 线框（outline） | 需要强调、但不是主要操作；或主要按钮旁的并列重要操作 | 底 透明<br>字 `text.link`<br>边 `text.link` | 底 透明<br>字 `text.link-hover`<br>边 `text.link-hover` | 底 透明<br>字 `text.link-active`<br>边 `text.link-active` | 底 透明<br>字 `fill.primary-disabled`<br>边 `fill.primary-disabled` |
| 虚线（dashed） | 添加类操作：添加一行、上传区域 | 底 `fill.secondary`<br>字 `text.medium`<br>边 `border.medium`（虚线） | 底 `fill.secondary-hover`<br>字 `text.medium`<br>边 `border.strong`（虚线） | 底 `fill.secondary-active`<br>字 `text.medium`<br>边 `border.strong`（虚线） | 底 `fill.secondary`<br>字 `text.disabled`<br>边 `border.medium`（虚线） |
| 文字（text） | 弱操作、表格行内操作、卡片右上角操作 | 底 透明<br>字 `text.link` | 底 `fill.secondary`<br>字 `text.link-hover` | 底 `fill.secondary-hover`<br>字 `text.link-active` | 底 透明<br>字 `fill.primary-disabled` |
| 危险（主要）（danger） | 不可撤销的操作：删除、停用；通常在二次确认弹窗里 | 底 `fill.error`<br>字 `text.on-solid` | 底 `fill.error-hover`<br>字 `text.on-solid` | 底 `fill.error-active`<br>字 `text.on-solid` | 底 `fill.error-disabled`<br>字 `text.on-solid-disabled` |

## 使用规则

- 一个区域只放一个主要按钮；按钮组里主要按钮统一放在最右（弹窗、抽屉、页面吸底操作栏都一样）。
- 同一行的按钮用同一档尺寸。表格行内操作用文字按钮 + 迷你或小号。
- 危险操作默认用次要或线框样式的危险按钮，在二次确认里才用实底危险按钮。
- 成功 / 警告状态的按钮（status="success" / "warning"）不建议使用：按钮表示操作，不表示状态。
- 按钮文字 2～4 个字为宜，动词开头；不加句号。

## 设计决策

- **浅色 / 虚线危险按钮的文字改用 text.error，悬停不再变色（v4）**：除实底外的危险按钮，文字在默认、悬停、按下时都用 text.error，线框按钮的边框跟随文字色。与 v3 的危险文字 / 线框按钮统一，暗色下始终使用较亮的红。
- **按钮组里主要按钮统一放最右（v3）**：统一放最右：弹窗、抽屉、页面吸底操作栏都一样。全站一种位置，用户不用找；弹窗、抽屉本来就在右下角。
- **危险文字 / 线框按钮改用 text.error（v3）**：文字（线框按钮同时边框）改用 text.error：亮 red/07、暗 red/05（暗色对比度 6.16）。做列表页模板时发现表格操作列的「删除」在暗色下偏暗；与线框 / 文字按钮改用 text.link 同一个思路。
- **线框 / 文字按钮改用 text.link 系列（v2）**：默认 / 悬停 / 按下 = text.link / text.link-hover / text.link-active（新增）；亮色仍是 brand/07、08、09，暗色改为 05、04、03（6.56 / 9.12 / 11.56）；线框边框跟随文字色。文字取文字语义色。Arco、TDesign 暗色下的品牌文字也都比亮色更亮。
- **禁用色定为语义色（v2）**：底色 fill.primary-disabled（亮 brand/03，暗 brand/07 的 50%）、fill.error-disabled；文字 text.on-solid-disabled（亮白，暗 30% 白）。显示效果不变。保留浅品牌色（Arco、TDesign 做法）：表单未填完时提交按钮仍能看出是主要操作。暗色保留 30% 白，因为暗底上的白字太亮，看起来像可以点。
- **大号按钮字号保持 14（v2）**：保持 14（Arco、Semi 做法）。大号按钮常和大号输入框（14）并排；大号用来加大点击区域，不是放大文字。
- **建立按钮规格（v1）**：四档尺寸 24 / 28 / 32 / 36；六种类型 × 四个状态，每格对应语义色。尺寸数值跟随国内主流 B 端设计系统，颜色全部落到已有的语义色上，方便设计稿和代码对齐。
- **大号按钮圆角 4 → 6（v1）**：迷你 / 小 / 默认 4，大号 6。圆角规范（v2）已定「大号控件 6」，但组件库没有区分档位；在套件里单独覆盖大号。
- **次要按钮、虚线按钮接到语义色（v1）**：次要按钮 fill.secondary / -hover / -active，禁用 fill.tertiary；虚线边框 border.medium，悬停 / 按下 border.strong。亮色下数值不变（透明色在白底上与实色一致）；暗色下与输入框、其他填充保持同一套灰。
