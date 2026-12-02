<!-- 自动生成，请勿手改。数据来自 packages/spec，修改后运行 pnpm tokens。 -->

# 标签 Tag

标记状态、分类或关键词。默认浅底无边框；需要更强的区分时加描边。

## 结构

| 部位 | 说明 |
| --- | --- |
| 容器 | 高度按档位，左右内边距 8（另有 1px 透明边框） |
| 图标（可选） | 与文字间距 4，颜色跟随文字 |
| 关闭按钮（可选） | 12px，与文字间距 4 |

## 尺寸

| 档位 | 高度 | 文字距外沿（含 1px 边框） | 字号 | 圆角 |
| --- | --- | --- | --- | --- |
| 小（small） | 20 | 9 | 12 | 4 |
| 默认（default） | 24 | 9 | 12 | 4 |
| 中（medium） | 28 | 9 | 14 | 4 |
| 大（large） | 32 | 9 | 14 | 4 |

## 状态颜色

每格是语义色名称（CSS 变量 = `--ds-color-` + 名称里的点换成短横线），数值见 [基础规范 · 视觉](../foundations/visual.md#颜色)。

| 类型 | 何时用 | 浅底 | 描边 |
| --- | --- | --- | --- |
| 默认（不设颜色）（default） | 筛选条件、已选项、关键词 | 底 `fill.secondary`<br>字 `text.strong`<br>边 透明 | 底 `fill.secondary`<br>字 `text.strong`<br>边 `border.medium` |
| 灰（gray） | 默认、中性信息 | 底 `background.accent-gray`<br>字 `text.accent-gray`<br>边 透明 | 底 `background.accent-gray`<br>字 `text.accent-gray`<br>边 `border.accent-gray` |
| 蓝（blue） | 进行中、信息 | 底 `background.accent-blue`<br>字 `text.accent-blue`<br>边 透明 | 底 `background.accent-blue`<br>字 `text.accent-blue`<br>边 `border.accent-blue` |
| 绿（green） | 成功、已完成、启用 | 底 `background.accent-green`<br>字 `text.accent-green`<br>边 透明 | 底 `background.accent-green`<br>字 `text.accent-green`<br>边 `border.accent-green` |
| 橙（orange） | 警告、待处理 | 底 `background.accent-orange`<br>字 `text.accent-orange`<br>边 透明 | 底 `background.accent-orange`<br>字 `text.accent-orange`<br>边 `border.accent-orange` |
| 红（red） | 失败、异常、停用 | 底 `background.accent-red`<br>字 `text.accent-red`<br>边 透明 | 底 `background.accent-red`<br>字 `text.accent-red`<br>边 `border.accent-red` |
| 黄（yellow） | 需关注（与橙并用时区分优先级） | 底 `background.accent-yellow`<br>字 `text.accent-yellow`<br>边 透明 | 底 `background.accent-yellow`<br>字 `text.accent-yellow`<br>边 `border.accent-yellow` |
| 紫（purple） | 分类 | 底 `background.accent-purple`<br>字 `text.accent-purple`<br>边 透明 | 底 `background.accent-purple`<br>字 `text.accent-purple`<br>边 `border.accent-purple` |
| 青柠（lime） | 分类 | 底 `background.accent-lime`<br>字 `text.accent-lime`<br>边 透明 | 底 `background.accent-lime`<br>字 `text.accent-lime`<br>边 `border.accent-lime` |
| 青（cyan） | 分类 | 底 `background.accent-cyan`<br>字 `text.accent-cyan`<br>边 透明 | 底 `background.accent-cyan`<br>字 `text.accent-cyan`<br>边 `border.accent-cyan` |
| 品红（magenta） | 分类 | 底 `background.accent-magenta`<br>字 `text.accent-magenta`<br>边 透明 | 底 `background.accent-magenta`<br>字 `text.accent-magenta`<br>边 `border.accent-magenta` |

## 使用规则

- 表格里的状态标签用小号（20）；卡片、详情页用默认（24）。
- 状态颜色固定：成功绿、警告橙、失败红、进行中蓝；分类标签用紫、青柠、青、品红，不与状态色混用。
- 一行最多 3 个标签，超出用「+N」收起。

## 设计决策

- **标签字重保持 500（v2）**：保持 500。按你的决定：非标题的强调用 500，Mac 上更精致，Windows 退回常规体也可以接受（字体规范 v8）。
- **建立标签规格（v1）**：四档 20 / 24 / 28 / 32；默认 + 10 个强调色 × 浅底 / 描边。尺寸跟随国内主流 B 端设计系统。
- **标签颜色接到规范强调色（v1）**：文字 text.accent-*、底色 background.accent-*、描边 border.accent-*；arcoblue → 蓝、orangered → 橙、gold → 黄、pinkpurple → 紫。颜色规范（v5～v6）已经专门为标签调过底色和文字对比度（含黄 / 橙区分），组件也要用这套。
