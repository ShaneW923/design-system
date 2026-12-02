<!-- 自动生成，请勿手改。数据来自 packages/spec，修改后运行 pnpm tokens。 -->

# 输入类 Input · Select · InputNumber · DatePicker

输入框、选择器、数字输入框、日期选择器共用同一套外观。填充式：默认是浅灰底、无边框，聚焦时变白底 + 品牌色边框。

## 结构

| 部位 | 说明 |
| --- | --- |
| 容器 | 高度按档位；1px 边框默认透明，聚焦 / 校验时才显示 |
| 内容 / 占位符 | 迷你 body-small，其余 body-medium；占位符用 text.placeholder |
| 前缀 / 后缀图标 | 清除、下拉箭头、日历图标等，颜色 icon.medium |
| 多行文本 | 最小高度 32，上下内边距 4；字数统计在右下角，body-small |

## 尺寸

| 档位 | 高度 | 文字距外沿（含 1px 边框） | 文本角色 | 后缀图标 | 圆角 |
| --- | --- | --- | --- | --- | --- |
| 迷你（mini） | 24 | 9 | body-small | 12 | 4 |
| 小（small） | 28 | 13 | body-medium | 14 | 4 |
| 默认（default） | 32 | 13 | body-medium | 14 | 4 |
| 大（large） | 36 | 17 | body-medium | 14 | 6 |

## 状态颜色

每格是语义色名称（CSS 变量 = `--ds-color-` + 名称里的点换成短横线），数值见 [基础规范 · 视觉](../foundations/visual.md#颜色)。

| 类型 | 何时用 | 默认 | 悬停 | 聚焦 | 禁用 |
| --- | --- | --- | --- | --- | --- |
| 常规（normal） | 默认状态 | 底 `fill.secondary`<br>字 `text.strong`<br>边 透明<br>标记 `icon.medium` | 底 `fill.secondary-hover`<br>字 `text.strong`<br>边 透明<br>标记 `icon.medium` | 底 `background.primary`<br>字 `text.strong`<br>边 `border.focus`<br>标记 `icon.medium` | 底 `fill.secondary`<br>字 `text.disabled`<br>边 透明<br>标记 `icon.disabled` |
| 占位符（placeholder） | 未填写时的提示文字 | 底 `fill.secondary`<br>字 `text.placeholder` | 底 `fill.secondary-hover`<br>字 `text.placeholder` | 底 `background.primary`<br>字 `text.placeholder` | 底 `fill.secondary`<br>字 `text.disabled` |
| 校验错误（error） | 表单校验不通过（status="error"） | 底 `fill.error-weak`<br>字 `text.strong`<br>边 透明 | 底 `fill.error-weak-hover`<br>字 `text.strong`<br>边 透明 | 底 `background.primary`<br>字 `text.strong`<br>边 `border.error` | — |
| 校验警告（warning） | 可以提交但需要注意（status="warning"） | 底 `fill.warning-weak`<br>字 `text.strong`<br>边 透明 | 底 `fill.warning-weak-hover`<br>字 `text.strong`<br>边 透明 | 底 `background.primary`<br>字 `text.strong`<br>边 `border.warning` | — |

## 使用规则

- 表单里的输入类控件与按钮用同一档尺寸；筛选栏统一用小号（28）。
- 占位符写「请输入 / 请选择 + 名称」，不要用占位符代替标签。
- 错误信息写在控件下方（body-small，text.error），控件本身只换底色和边框。
- 只读不等于禁用：只读内容用普通文字展示，不放进灰底控件。
- 填充式控件放在白色卡片或面板里（background.primary）；不要直接放在灰色页面底（background.secondary）上，否则几乎看不出输入框。

## 设计决策

- **校验错误 / 警告底色加深一档（v3）**：随颜色规范 v9：亮 02 档（错误 #FFE8E5）、暗 03 档（22%）；悬停亮 03、暗 04。按你看 Storybook 后的反馈；数值向 Arco 原值（亮 #FFECE8，暗 20%）靠拢。
- **确定填充式，并补上使用规则（v2）**：保持填充式；新增规则：表单放在白色卡片或面板里，不直接放在灰色页面底上。按你的决定：跟随 Arco，B 端字段多时更轻；灰底上辨识度弱的问题用布局规则解决。
- **校验错误 / 警告的悬停底色接到语义色（v2）**：新增 fill.error-weak-hover、fill.warning-weak-hover（透明色 02 档）；亮色数值不变。浅底都用透明色，暗色下与其他浅底统一。状态按钮的悬停底色也一起接到这两个语义色。
- **选择器、日期选择器的文字与输入框对齐（v2）**：统一为 9 / 13 / 13 / 17（内边距 8 / 12 / 12 / 16 + 1px 边框），右侧到图标的距离同样按档位。按你的决定跟随 Arco 输入框的数值（也是 TDesign、Semi 的写法）。设计稿里：内边距填 12 并打开「描边计入布局」，或直接填 13。
- **建立输入类规格（v1）**：四类控件共用一张规格：四档尺寸 24 / 28 / 32 / 36，四个状态 + 错误 / 警告。这几类控件在表单里总是并排出现，外观必须一致；组件库本身也是同一套数值。
- **占位符改用 text.placeholder（v1）**：text.placeholder（grayblue/06，对白底 ≥ 3:1）。颜色规范已为占位符单独定了语义色，比辅助说明更弱一档，与已填写内容拉开区别。
- **聚焦 / 错误 / 警告边框改用 border.*（v1）**：聚焦 border.focus（亮 brand/06、暗 brand/05），错误 border.error，警告 border.warning。边框应取边框语义色；亮色下几乎无差别，暗色下边框更亮、更容易看清。扫描组件库样式自动替换，覆盖输入框、选择器、日期选择器等所有输入类控件。
- **大号输入类控件圆角 4 → 6（v1）**：迷你 / 小 / 默认 4，大号 6（与按钮一致）。按圆角规范「大号控件 6」。
