<!-- 自动生成，请勿手改。数据来自 packages/spec，修改后运行 pnpm tokens。 -->

# 多选框 / 单选框 Checkbox · Radio

在一组选项里选一个（单选）或多个（多选）。只有一种尺寸，跟随文字大小。

## 结构

| 部位 | 说明 |
| --- | --- |
| 方框 / 圆圈 | 14 × 14，2px 边框；多选框圆角 4，单选框正圆 |
| 悬停底 | 24 × 24 圆形，fill.tertiary，悬停时出现在方框后面（选中、禁用时不出现） |
| 单选选中 | 品牌色实心圆 + 中间 6px 白点 |
| 文字 | body-medium，与方框间距 8 |

## 尺寸

| 档位 | 方框 | 边框宽 | 圆角 | 文本角色 | 方框与文字 | 选项间距（横排） | 竖排行高 | 选中白点 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 多选框（checkbox） | 14 | 2 | 4 | body-medium | 8 | 16 | 32 | — |
| 单选框（radio） | 14 | 2 | full | body-medium | 8 | 20 | 32 | 6 |

## 状态颜色

每格是语义色名称（CSS 变量 = `--ds-color-` + 名称里的点换成短横线），数值见 [基础规范 · 视觉](../foundations/visual.md#颜色)。

| 类型 | 何时用 | 默认 | 悬停 | 禁用 |
| --- | --- | --- | --- | --- |
| 未选中（unchecked） | — | 底 `background.primary`<br>字 `text.strong`<br>边 `border.medium` | 底 `background.primary`<br>字 `text.strong`<br>边 `border.strong` | 底 `fill.tertiary`<br>字 `text.disabled`<br>边 `border.medium` |
| 选中 / 半选（checked） | — | 底 `fill.primary`<br>字 `text.strong`<br>边 透明<br>标记 `icon.on-solid` | 底 `fill.primary`<br>字 `text.strong`<br>边 透明<br>标记 `icon.on-solid` | 底 `fill.checked-disabled`<br>字 `text.disabled`<br>边 透明<br>标记 `text.on-solid-disabled` |

## 使用规则

- 选项不超过 5 个且需要一眼看全时用单选框；更多用选择器。
- 两个互斥选项、且立即生效的设置用开关，不用单选框。
- 选项竖排时每行 32，与表单控件对齐。

## 设计决策

- **按参考样式调整禁用与悬停（v3）**：选中禁用：fill.checked-disabled（brand/04）+ 白勾 / 白点（text.on-solid-disabled：亮白、暗 30% 白，与禁用按钮文字一致）；未选禁用底色与悬停光圈改为更浅的 fill.tertiary；单选白点 6px。按你给的参考图（Arco 官方默认样式：选中禁用 #94BFFF 配白勾，禁用底与悬停光圈 #F7F8FA）。v2 的灰勾虽然对比度够，但看起来像另一套控件。
- **建立多选框 / 单选框规格（v1）**：一种尺寸：方框 14、边框 2、与文字间距 8；未选中 / 选中 × 默认 / 悬停 / 禁用。数值跟随国内主流 B 端设计系统。
- **边框改用 border.*，单选框补上悬停（v1）**：未选中边框 border.medium，悬停 border.strong，两者一致。边框取边框语义色；亮暗下数值与原来相同，只是单选框补上了悬停反馈。
