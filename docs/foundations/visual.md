# 基础规范（视觉层）

颜色、字体、间距、圆角、阴影和动效。写页面和组件时只引用这里的变量，不写具体数值。

## 颜色

组件和页面**只用语义色**（下表），不直接写原始色板（如 brand/07）或色值。
每个语义色有亮 / 暗两个值，CSS 变量名不变，切换主题时自动换值。

### 文字（text.*）

对比度按 background.primary 计算；正文至少 4.5，占位符为 3:1。

| 语义色 | CSS 变量 | 亮色 | 暗色 | 用途 |
| --- | --- | --- | --- | --- |
| `text.ultrastrong` | `--ds-color-text-ultrastrong` | grayblue/10 #192027 | grayblue/02 #F2F3F5 | 页面标题、关键数字 |
| `text.strong` | `--ds-color-text-strong` | grayblue/09 #323A44 | grayblue/03 #E3E7EC | 正文、输入内容 |
| `text.medium` | `--ds-color-text-medium` | grayblue/08 #4B535E | grayblue/04 #C5CAD0 | 次要正文、表头 |
| `text.weak` | `--ds-color-text-weak` | grayblue/07 #656E7A | grayblue/05 #A1A8B0 | 辅助说明、时间戳 |
| `text.placeholder` | `--ds-color-text-placeholder` | grayblue/06 #848C96 | grayblue/06 #848C96 | 输入框占位符（替代旧版 ultraweak） |
| `text.disabled` | `--ds-color-text-disabled` | grayblue/04 #C5CAD0 | grayblue/07 #656E7A | 禁用文字 |
| `text.on-solid` | `--ds-color-text-on-solid` | white #FFFFFF | white #FFFFFF | 实底上的文字（按钮、徽标）；亮暗都为白色 |
| `text.on-solid-disabled` | `--ds-color-text-on-solid-disabled` | white #FFFFFF | #FFFFFF4D #FFFFFF4D | 禁用实底上的文字；暗色为 30% 白（v8 新增） |
| `text.inverse` | `--ds-color-text-inverse` | white #FFFFFF | grayblue/02 #F2F3F5 | 反色背景（background.inverse，如 tooltip、toast）上的文字（v11：暗色改为浅字） |
| `text.selected` | `--ds-color-text-selected` | brand/07 #1B66D1 | brand/05 #6BA4FF | 选中项文字（菜单、页签、列表） |
| `text.link` | `--ds-color-text-link` | brand/07 #1B66D1 | brand/05 #6BA4FF | 链接 |
| `text.link-hover` | `--ds-color-text-link-hover` | brand/08 #094CA9 | brand/04 #9CC3FE | 链接悬停 |
| `text.link-active` | `--ds-color-text-link-active` | brand/09 #04377E | brand/03 #C2DAFF | 链接按下；线框 / 文字按钮按下（v8 新增） |
| `text.error` | `--ds-color-text-error` | red/07 #D11522 | red/05 #FF726A | 错误提示文字 |
| `text.success` | `--ds-color-text-success` | green/08 #007B1A | green/05 #5DBE60 | 成功提示文字 |
| `text.warning` | `--ds-color-text-warning` | orange/08 #A95100 | orange/05 #F99759 | 警告提示文字 |
| `text.info` | `--ds-color-text-info` | brand/07 #1B66D1 | brand/05 #6BA4FF | 信息提示文字 |
| `text.accent-blue` | `--ds-color-text-accent-blue` | brand/08 #094CA9 | brand/04 #9CC3FE | 蓝色标签文字 |
| `text.accent-green` | `--ds-color-text-accent-green` | green/09 #005E11 | green/04 #8ECC8E | 绿色标签文字 |
| `text.accent-orange` | `--ds-color-text-accent-orange` | orange/09 #833D00 | orange/04 #F4B28B | 橙色标签文字 |
| `text.accent-red` | `--ds-color-text-accent-red` | red/08 #A60014 | red/04 #FFA69D | 红色标签文字 |
| `text.accent-yellow` | `--ds-color-text-accent-yellow` | yellow/10 #996800 | yellow/04 #EEC891 | 黄色标签文字（金棕，与橙色标签的红棕字区分） |
| `text.accent-purple` | `--ds-color-text-accent-purple` | purple/08 #5040A7 | purple/04 #BAB8FE | 紫色标签文字 |
| `text.accent-cyan` | `--ds-color-text-accent-cyan` | cyan/09 #04545E | cyan/04 #5DD8CF | 青色标签文字 |
| `text.accent-gray` | `--ds-color-text-accent-gray` | grayblue/08 #4B535E | grayblue/03 #E3E7EC | 灰色标签文字 |

### 图标（icon.*）

有含义的图标需达到 3:1。成功 / 警告图标跟随国内主流 B 端设计系统用 06（2.78 / 2.57），依赖旁边的文字传达含义。

| 语义色 | CSS 变量 | 亮色 | 暗色 | 用途 |
| --- | --- | --- | --- | --- |
| `icon.ultrastrong` | `--ds-color-icon-ultrastrong` | grayblue/10 #192027 | grayblue/02 #F2F3F5 | 最强图标 |
| `icon.strong` | `--ds-color-icon-strong` | grayblue/09 #323A44 | grayblue/03 #E3E7EC | 与正文同级的图标 |
| `icon.medium` | `--ds-color-icon-medium` | grayblue/07 #656E7A | grayblue/05 #A1A8B0 | 常规功能图标 |
| `icon.weak` | `--ds-color-icon-weak` | grayblue/06 #848C96 | grayblue/06 #848C96 | 弱化图标（旧版 05 → 06，达到 3:1） |
| `icon.disabled` | `--ds-color-icon-disabled` | grayblue/04 #C5CAD0 | grayblue/07 #656E7A | 禁用图标 |
| `icon.on-solid` | `--ds-color-icon-on-solid` | white #FFFFFF | white #FFFFFF | 实底上的图标；亮暗都为白色 |
| `icon.inverse` | `--ds-color-icon-inverse` | white #FFFFFF | grayblue/02 #F2F3F5 | 反色背景上的图标（v11：暗色改为浅色） |
| `icon.selected` | `--ds-color-icon-selected` | brand/06 #2E81FD | brand/05 #6BA4FF | 选中项图标 |
| `icon.brand` | `--ds-color-icon-brand` | brand/06 #2E81FD | brand/05 #6BA4FF | 品牌图标 |
| `icon.error` | `--ds-color-icon-error` | red/06 #F5212D | red/05 #FF726A | 错误图标 |
| `icon.success` | `--ds-color-icon-success` | green/06 #00B42A | green/05 #5DBE60 | 成功图标 |
| `icon.warning` | `--ds-color-icon-warning` | orange/06 #FF7D00 | orange/05 #F99759 | 警告图标 |
| `icon.info` | `--ds-color-icon-info` | brand/06 #2E81FD | brand/05 #6BA4FF | 信息图标 |

### 边框（border.*）

常规边框用对应透明色：白底上等于 grayblue 实色，叠在其他背景上也自然。

| 语义色 | CSS 变量 | 亮色 | 暗色 | 用途 |
| --- | --- | --- | --- | --- |
| `border.strong` | `--ds-color-border-strong` | grayblue-alpha/04 rgba(1, 23, 49, 0.228) | grayblue-alpha/05 rgba(255, 255, 255, 0.24) | 强调边框、悬停边框（亮色 = grayblue/04） |
| `border.medium` | `--ds-color-border-medium` | grayblue-alpha/03 rgba(0, 37, 82, 0.11) | grayblue-alpha/04 rgba(255, 255, 255, 0.16) | 常规边框（输入框、卡片；亮色 = grayblue/03） |
| `border.weak` | `--ds-color-border-weak` | grayblue-alpha/02 rgba(0, 20, 59, 0.051) | grayblue-alpha/03 rgba(255, 255, 255, 0.08) | 分割线（亮色 = grayblue/02） |
| `border.focus` | `--ds-color-border-focus` | brand/06 #2E81FD | brand/05 #6BA4FF | 焦点 |
| `border.error` | `--ds-color-border-error` | red/06 #F5212D | red/05 #FF726A | 错误 |
| `border.success` | `--ds-color-border-success` | green/06 #00B42A | green/05 #5DBE60 | 成功 |
| `border.warning` | `--ds-color-border-warning` | orange/06 #FF7D00 | orange/05 #F99759 | 警告 |
| `border.info` | `--ds-color-border-info` | brand/06 #2E81FD | brand/05 #6BA4FF | 信息 |
| `border.selected` | `--ds-color-border-selected` | brand/06 #2E81FD | brand/05 #6BA4FF | 选中项边框（卡片、选项块） |
| `border.disabled` | `--ds-color-border-disabled` | grayblue-alpha/04 rgba(1, 23, 49, 0.228) | grayblue-alpha/03 rgba(255, 255, 255, 0.08) | 禁用 |
| `border.accent-blue` | `--ds-color-border-accent-blue` | brand-alpha/03 rgba(1, 101, 255, 0.24) | brand-alpha/03 rgba(46, 129, 253, 0.22) | 蓝色描边标签 |
| `border.accent-green` | `--ds-color-border-accent-green` | green-alpha/03 rgba(4, 152, 0, 0.271) | green-alpha/03 rgba(0, 180, 42, 0.22) | 绿色描边标签 |
| `border.accent-orange` | `--ds-color-border-accent-orange` | orange-alpha/03 rgba(241, 91, 1, 0.287) | orange-alpha/03 rgba(255, 125, 0, 0.22) | 橙色描边标签 |
| `border.accent-red` | `--ds-color-border-accent-red` | red-alpha/03 rgba(255, 28, 0, 0.22) | red-alpha/03 rgba(245, 33, 45, 0.22) | 红色描边标签 |
| `border.accent-yellow` | `--ds-color-border-accent-yellow` | yellow-alpha/03 rgba(198, 115, 1, 0.299) | yellow-alpha/03 rgba(250, 173, 20, 0.22) | 黄色描边标签 |
| `border.accent-purple` | `--ds-color-border-accent-purple` | purple-alpha/03 rgba(0, 0, 255, 0.165) | purple-alpha/03 rgba(129, 112, 249, 0.22) | 紫色描边标签 |
| `border.accent-cyan` | `--ds-color-border-accent-cyan` | cyan-alpha/03 rgba(1, 207, 186, 0.393) | cyan-alpha/03 rgba(0, 174, 174, 0.22) | 青色描边标签 |
| `border.accent-gray` | `--ds-color-border-accent-gray` | grayblue-alpha/03 rgba(0, 37, 82, 0.11) | grayblue-alpha/03 rgba(255, 255, 255, 0.08) | 灰色描边标签 |

### 填充（fill.*）

实底类显示白字在其上的对比度。成功 / 警告 / 危险实底跟随国内主流 B 端设计系统用亮色 06，白字对比度低于 4.5 属于有意取舍。

| 语义色 | CSS 变量 | 亮色 | 暗色 | 用途 |
| --- | --- | --- | --- | --- |
| `fill.primary` | `--ds-color-fill-primary` | brand/07 #1B66D1 | brand/07 #1B66D1 | 主要操作 |
| `fill.primary-hover` | `--ds-color-fill-primary-hover` | brand/08 #094CA9 | brand/08 #094CA9 | 主要操作 · 悬停 |
| `fill.primary-active` | `--ds-color-fill-primary-active` | brand/09 #04377E | brand/09 #04377E | 主要操作 · 按下 |
| `fill.primary-disabled` | `--ds-color-fill-primary-disabled` | brand/03 #C2DAFF | #1B66D180 #1B66D180 | 主要操作 · 禁用：浅品牌色；暗色为 brand/07 的 50%（v8） |
| `fill.secondary` | `--ds-color-fill-secondary` | grayblue-alpha/02 rgba(0, 20, 59, 0.051) | grayblue-alpha/03 rgba(255, 255, 255, 0.08) | 次要操作、输入框底色 |
| `fill.secondary-hover` | `--ds-color-fill-secondary-hover` | grayblue-alpha/03 rgba(0, 37, 82, 0.11) | grayblue-alpha/04 rgba(255, 255, 255, 0.16) | 次要操作 · 悬停 |
| `fill.secondary-active` | `--ds-color-fill-secondary-active` | grayblue-alpha/04 rgba(1, 23, 49, 0.228) | grayblue-alpha/05 rgba(255, 255, 255, 0.24) | 次要操作 · 按下 |
| `fill.tertiary` | `--ds-color-fill-tertiary` | grayblue-alpha/01 rgba(5, 36, 99, 0.032) | grayblue-alpha/01 rgba(255, 255, 255, 0.04) | 最弱填充 |
| `fill.tertiary-hover` | `--ds-color-fill-tertiary-hover` | grayblue-alpha/02 rgba(0, 20, 59, 0.051) | grayblue-alpha/02 rgba(255, 255, 255, 0.06) | 最弱填充 · 悬停 |
| `fill.ghost` | `--ds-color-fill-ghost` | white #FFFFFF | grayblue/10 #192027 | 幽灵按钮底色 |
| `fill.ghost-hover` | `--ds-color-fill-ghost-hover` | grayblue-alpha/01 rgba(5, 36, 99, 0.032) | grayblue-alpha/02 rgba(255, 255, 255, 0.06) | 幽灵按钮 · 悬停 |
| `fill.ghost-active` | `--ds-color-fill-ghost-active` | grayblue-alpha/02 rgba(0, 20, 59, 0.051) | grayblue-alpha/03 rgba(255, 255, 255, 0.08) | 幽灵按钮 · 按下 |
| `fill.error` | `--ds-color-fill-error` | red/06 #F5212D | red/06 #F5212D | 危险实底（06，白字 4.09） |
| `fill.error-hover` | `--ds-color-fill-error-hover` | red/07 #D11522 | red/07 #D11522 | 危险实底 · 悬停 |
| `fill.error-active` | `--ds-color-fill-error-active` | red/08 #A60014 | red/08 #A60014 | 危险实底 · 按下 |
| `fill.error-disabled` | `--ds-color-fill-error-disabled` | red/03 #FFCDC7 | #F5212D80 #F5212D80 | 危险实底 · 禁用：亮 red/03，暗色为 red/06 的 50%（v8 新增） |
| `fill.error-weak` | `--ds-color-fill-error-weak` | red-alpha/02 rgba(255, 30, 0, 0.102) | red-alpha/03 rgba(245, 33, 45, 0.22) | 错误浅底（v9：亮 01→02、暗 01→03） |
| `fill.error-weak-hover` | `--ds-color-fill-error-weak-hover` | red-alpha/03 rgba(255, 28, 0, 0.22) | red-alpha/04 rgba(245, 33, 45, 0.32) | 错误浅底 · 悬停（v9：亮 03、暗 04） |
| `fill.success` | `--ds-color-fill-success` | green/06 #00B42A | green/06 #00B42A | 成功实底（06，白字 2.78） |
| `fill.success-hover` | `--ds-color-fill-success-hover` | green/07 #039823 | green/07 #039823 | 成功实底 · 悬停 |
| `fill.success-active` | `--ds-color-fill-success-active` | green/08 #007B1A | green/08 #007B1A | 成功实底 · 按下 |
| `fill.success-weak` | `--ds-color-fill-success-weak` | green-alpha/02 rgba(9, 168, 1, 0.138) | green-alpha/03 rgba(0, 180, 42, 0.22) | 成功浅底（v9：亮 01→02、暗 01→03） |
| `fill.warning` | `--ds-color-fill-warning` | orange/06 #FF7D00 | orange/06 #FF7D00 | 警告实底（06，白字 2.57） |
| `fill.warning-hover` | `--ds-color-fill-warning-hover` | orange/07 #D26603 | orange/07 #D26603 | 警告实底 · 悬停 |
| `fill.warning-active` | `--ds-color-fill-warning-active` | orange/08 #A95100 | orange/08 #A95100 | 警告实底 · 按下 |
| `fill.warning-weak` | `--ds-color-fill-warning-weak` | orange-alpha/02 rgba(255, 91, 1, 0.134) | orange-alpha/03 rgba(255, 125, 0, 0.22) | 警告浅底（v9：亮 01→02、暗 01→03） |
| `fill.warning-weak-hover` | `--ds-color-fill-warning-weak-hover` | orange-alpha/03 rgba(241, 91, 1, 0.287) | orange-alpha/04 rgba(255, 125, 0, 0.32) | 警告浅底 · 悬停（v9：亮 03、暗 04） |
| `fill.info` | `--ds-color-fill-info` | brand/07 #1B66D1 | brand/07 #1B66D1 | 信息实底（与主要操作一致） |
| `fill.info-hover` | `--ds-color-fill-info-hover` | brand/08 #094CA9 | brand/08 #094CA9 | 信息实底 · 悬停 |
| `fill.info-active` | `--ds-color-fill-info-active` | brand/09 #04377E | brand/09 #04377E | 信息实底 · 按下 |
| `fill.info-weak` | `--ds-color-fill-info-weak` | brand-alpha/02 rgba(0, 100, 255, 0.11) | brand-alpha/03 rgba(46, 129, 253, 0.22) | 信息浅底（v9：亮 01→02、暗 01→03） |
| `fill.disabled` | `--ds-color-fill-disabled` | grayblue-alpha/03 rgba(0, 37, 82, 0.11) | grayblue-alpha/03 rgba(255, 255, 255, 0.08) | 禁用填充 |
| `fill.selected` | `--ds-color-fill-selected` | brand-alpha/01 rgba(5, 119, 255, 0.044) | brand-alpha/02 rgba(46, 129, 253, 0.14) | 选中（列表行、菜单项） |
| `fill.checked-disabled` | `--ds-color-fill-checked-disabled` | brand/04 #9CC3FE | #1B66D180 #1B66D180 | 选中的多选框、单选框禁用时的底色，配白色勾 / 圆点（v10 新增） |
| `fill.knob` | `--ds-color-fill-knob` | white #FFFFFF | grayblue/01 #F7F8FA | 开关、滑块的圆点；暗色略降亮度（v8 新增） |
| `fill.avatar-group` | `--ds-color-fill-avatar-group` | grayblue/04 #C5CAD0 | grayblue/08 #4B535E | 头像组的头像和剩余人数用实色底，防止叠放时透色 |
| `fill.avatar-blue` | `--ds-color-fill-avatar-blue` | brand/07 #1B66D1 | brand/07 #1B66D1 | 蓝色头像实底，配白字或图标 |
| `fill.avatar-cyan` | `--ds-color-fill-avatar-cyan` | cyan/08 #057178 | cyan/08 #057178 | 青色头像实底，配白字或图标 |
| `fill.avatar-purple` | `--ds-color-fill-avatar-purple` | purple/07 #6857CF | purple/07 #6857CF | 紫色头像实底，配白字或图标 |
| `fill.avatar-orange` | `--ds-color-fill-avatar-orange` | orange/08 #A95100 | orange/08 #A95100 | 橙色头像实底，配白字或图标 |
| `fill.person-group` | `--ds-color-fill-person-group` | brand/01 #F4F9FF | #1C2E45 #1C2E45 | 业务成员组的浅蓝实底，配 text.selected |
| `fill.selected-hover` | `--ds-color-fill-selected-hover` | brand-alpha/02 rgba(0, 100, 255, 0.11) | brand-alpha/03 rgba(46, 129, 253, 0.22) | 选中 · 悬停 |

### 背景（background.*）

页面与区域背景；accent-* 为分类标签底色。

| 语义色 | CSS 变量 | 亮色 | 暗色 | 用途 |
| --- | --- | --- | --- | --- |
| `background.primary` | `--ds-color-background-primary` | white #FFFFFF | grayblue/10 #192027 | 主背景：卡片、面板、内容区 |
| `background.secondary` | `--ds-color-background-secondary` | grayblue/01 #F7F8FA | #11161C #11161C | 次背景：页面底、侧栏 |
| `background.tertiary` | `--ds-color-background-tertiary` | grayblue/02 #F2F3F5 | grayblue/09 #323A44 | 第三背景：分组、嵌套区 |
| `background.elevated` | `--ds-color-background-elevated` | white #FFFFFF | #232A33 #232A33 | 浮层：下拉、弹窗、气泡 |
| `background.inverse` | `--ds-color-background-inverse` | grayblue/10 #192027 | grayblue/09 #323A44 | 强调浮层底色：tooltip、toast、深色气泡；暗色下仍是深底，比卡片亮一档（v11） |
| `background.mask` | `--ds-color-background-mask` | ink-alpha/07 rgba(25, 32, 39, 0.48) | ink-alpha/08 rgba(2, 4, 7, 0.64) | 遮罩（带中性色蓝调） |
| `background.error` | `--ds-color-background-error` | red-alpha/01 rgba(255, 30, 5, 0.04) | red-alpha/01 rgba(245, 33, 45, 0.08) | 错误区块底色 |
| `background.success` | `--ds-color-background-success` | green-alpha/01 rgba(1, 207, 1, 0.063) | green-alpha/01 rgba(0, 180, 42, 0.08) | 成功区块底色 |
| `background.warning` | `--ds-color-background-warning` | orange-alpha/01 rgba(255, 98, 0, 0.051) | orange-alpha/01 rgba(255, 125, 0, 0.08) | 警告区块底色 |
| `background.info` | `--ds-color-background-info` | brand-alpha/01 rgba(5, 119, 255, 0.044) | brand-alpha/01 rgba(46, 129, 253, 0.08) | 信息区块底色 |
| `background.accent-blue` | `--ds-color-background-accent-blue` | brand-alpha/02 rgba(0, 100, 255, 0.11) | brand-alpha/02 rgba(46, 129, 253, 0.14) | 蓝色标签底 |
| `background.accent-green` | `--ds-color-background-accent-green` | green-alpha/02 rgba(9, 168, 1, 0.138) | green-alpha/02 rgba(0, 180, 42, 0.14) | 绿色标签底 |
| `background.accent-orange` | `--ds-color-background-accent-orange` | orange-alpha/02 rgba(255, 91, 1, 0.134) | orange-alpha/02 rgba(255, 125, 0, 0.14) | 橙色标签底 |
| `background.accent-red` | `--ds-color-background-accent-red` | red-alpha/02 rgba(255, 30, 0, 0.102) | red-alpha/02 rgba(245, 33, 45, 0.14) | 红色标签底 |
| `background.accent-yellow` | `--ds-color-background-accent-yellow` | yellow-alpha/01 rgba(255, 142, 1, 0.071) | yellow-alpha/02 rgba(250, 173, 20, 0.14) | 黄色标签底（用 01 档，保证金棕字达到 4.5） |
| `background.accent-purple` | `--ds-color-background-accent-purple` | purple-alpha/02 rgba(2, 14, 255, 0.079) | purple-alpha/02 rgba(129, 112, 249, 0.14) | 紫色标签底 |
| `background.accent-cyan` | `--ds-color-background-accent-cyan` | cyan-alpha/02 rgba(0, 231, 197, 0.208) | cyan-alpha/02 rgba(0, 174, 174, 0.14) | 青色标签底 |
| `background.accent-gray` | `--ds-color-background-accent-gray` | grayblue-alpha/02 rgba(0, 20, 59, 0.051) | grayblue-alpha/02 rgba(255, 255, 255, 0.06) | 灰色标签底 |

### 图表（chart.*）

分类图表色按顺序分配给系列，颜色跟随系列本身，不随排序变化；状态色（成功 / 警告 / 危险）不作为普通系列使用。

| 语义色 | CSS 变量 | 亮色 | 暗色 | 用途 |
| --- | --- | --- | --- | --- |
| `chart.sequential-1` | `--ds-color-chart-sequential-1` | brand/01 #F4F9FF | brand/10 #022356 | 强度 1，低值 |
| `chart.sequential-2` | `--ds-color-chart-sequential-2` | brand/02 #E3EEFF | brand/09 #04377E | 强度 2 |
| `chart.sequential-3` | `--ds-color-chart-sequential-3` | brand/03 #C2DAFF | brand/08 #094CA9 | 强度 3 |
| `chart.sequential-4` | `--ds-color-chart-sequential-4` | brand/04 #9CC3FE | brand/06 #2E81FD | 强度 4 |
| `chart.sequential-5` | `--ds-color-chart-sequential-5` | brand/06 #2E81FD | brand/04 #9CC3FE | 强度 5 |
| `chart.sequential-6` | `--ds-color-chart-sequential-6` | brand/08 #094CA9 | brand/02 #E3EEFF | 强度 6，高值 |
| `chart.categorical-1` | `--ds-color-chart-categorical-1` | brand/06 #2E81FD | brand/06 #2E81FD | 系列 1 |
| `chart.categorical-2` | `--ds-color-chart-categorical-2` | orange/08 #A95100 | orange/08 #A95100 | 系列 2 |
| `chart.categorical-3` | `--ds-color-chart-categorical-3` | green/06 #00B42A | green/06 #00B42A | 系列 3（亮色下对白底 2.78，需配数据标签或表格视图） |
| `chart.categorical-4` | `--ds-color-chart-categorical-4` | purple/06 #8170F9 | purple/06 #8170F9 | 系列 4 |
| `chart.categorical-5` | `--ds-color-chart-categorical-5` | red/08 #A60014 | red/07 #D11522 | 系列 5 |
| `chart.categorical-6` | `--ds-color-chart-categorical-6` | yellow/08 #C48600 | yellow/08 #C48600 | 系列 6 |
| `chart.categorical-7` | `--ds-color-chart-categorical-7` | cyan/07 #028F94 | cyan/07 #028F94 | 系列 7（v15 由品红改为青色） |

## 字体

文字**只用文本角色**：一个角色 = 字号 + 行高 + 字重，成套使用，不单独改字号或行高。
类名 `.ds-text-<角色>`；变量 `--ds-text-<角色>-size / -line-height / -weight / -family`。
字重只用 400（regular） / 500（medium） / 600（semibold）：标题与正文加粗 600；非标题的强调（标签、选中项、表头、大数字）500。

### 展示

大数字，字重 500，用数字字体栈并开启数字等宽。

| 角色 | 字号 / 行高 | 字重 | 字体族 | 用途 |
| --- | --- | --- | --- | --- |
| `display-large` | 48 / 56 | 500 | numeric，数字等宽 | 超大展示：大屏、核心数字（最大字号） |
| `display-medium` | 36 / 44 | 500 | numeric，数字等宽 | 看板主指标 |
| `display-small` | 32 / 40 | 500 | numeric，数字等宽 | 卡片内的关键数字 |

### 标题

按大小命名；同一页面不超过 3 级。

| 角色 | 字号 / 行高 | 字重 | 字体族 | 用途 |
| --- | --- | --- | --- | --- |
| `title-xlarge` | 28 / 36 | 600 | sans | 大标题：引导页、空状态 |
| `title-large` | 24 / 32 | 600 | sans | 页面标题 |
| `title-medium` | 20 / 28 | 600 | sans | 大模块标题：看板分区、详情页主区块 |
| `title-small` | 18 / 26 | 600 | sans | 详情页信息分组、看板卡片组标题 |
| `title-xsmall` | 16 / 24 | 600 | sans | 区块标题：卡片、分组；弹窗、抽屉标题（v9） |

### 正文

默认 body-medium；body-compact 只用于高密度表格。

| 角色 | 字号 / 行高 | 字重 | 字体族 | 用途 |
| --- | --- | --- | --- | --- |
| `body-large` | 16 / 26 | 400 | sans | 长文阅读：文档、说明页 |
| `body-medium` | 14 / 22 | 400 | sans | 默认正文：表格、表单、列表、Agent 回复 |
| `body-compact` | 13 / 20 | 400 | sans | 紧凑正文：高密度表格、侧栏列表 |
| `body-small` | 12 / 20 | 400 | sans | 辅助说明、时间戳、表单提示 |

### 标签

单行紧凑文字，行高比正文紧。

| 角色 | 字号 / 行高 | 字重 | 字体族 | 用途 |
| --- | --- | --- | --- | --- |
| `label-small` | 12 / 18 | 600 | sans | 单行紧凑：标签、徽标、表头小字 |

### 代码

等宽字体，两个大小；正文里的行内代码用修饰类 .ds-text-mono，字号跟随所在文本。

| 角色 | 字号 / 行高 | 字重 | 字体族 | 用途 |
| --- | --- | --- | --- | --- |
| `code-medium` | 14 / 22 | 400 | mono | 代码块、配置、接口返回（默认） |
| `code-small` | 12 / 20 | 400 | mono | 日志、表格里的 ID、密集代码块（v5 新增） |

### 修饰类

| 类名 | 作用 |
| --- | --- |
| `.ds-text-strong` | 加粗强调（字重 600），替代原 body-strong |
| `.ds-text-mono` | 行内代码：只换成等宽字体，字号、行高跟随所在文本（v5 新增） |

### 字体族

| 名称 | CSS 变量 | 字体栈 |
| --- | --- | --- |
| `sans` | `--ds-font-family-sans` | -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Segoe UI", "Helvetica Neue", Helvetica, Arial, sans-serif |
| `numeric` | `--ds-font-family-numeric` | -apple-system, BlinkMacSystemFont, "Segoe UI Variable Display", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Segoe UI", "Helvetica Neue", Helvetica, Arial, sans-serif |
| `mono` | `--ds-font-family-mono` | "SF Mono", SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace |

## 间距

只有一层数值，变量 `--ds-space-<数值>`。可用数值：0 / 2 / 4 / 6 / 8 / 10 / 12 / 16 / 20 / 24 / 32 / 36 / 40 / 48 / 56 / 60 / 64 / 72 / 80 / 84 / 96 / 100 / 120。
常用 2 / 4 / 6 / 8 / 12 / 16，页面布局 20 / 24 / 32 / 48；其余数值平时不用。

### 组件内部

控件、标签、图标与文字之间的细小距离。

| 场景 | 数值 | 变量 |
| --- | --- | --- |
| 对齐微调：图标与角标、文字基线修正 | 2 | `--ds-space-2` |
| 图标与文字之间、标签文字与关闭图标 | 4 | `--ds-space-4` |
| 紧凑标签、徽标的左右内边距 | 6 | `--ds-space-6` |

### 组件之间

同一区域内相邻的控件、列表项。

| 场景 | 数值 | 变量 |
| --- | --- | --- |
| 按钮组、标签组、并排的表单控件 | 8 | `--ds-space-8` |
| 表单标签与输入框（上下排列）、标题与说明 | 8 | `--ds-space-8` |
| 工具栏分组、筛选项之间 | 12 | `--ds-space-12` |
| 列表项、段落之间 | 12 | `--ds-space-12` |
| 卡片内的分组 | 16 | `--ds-space-16` |
| 表单项之间（跟随组件库；出错时错误文字占用这段间距，页面不跳动） | 20 | `--ds-space-20` |

### 容器内边距

容器边缘到内容的距离。

| 场景 | 数值 | 变量 |
| --- | --- | --- |
| 表格单元格、小气泡、紧凑面板 | 8 | `--ds-space-8` |
| 卡片、下拉面板 | 16 | `--ds-space-16` |
| 弹窗、抽屉、页面内容区 | 24 | `--ds-space-24` |

### 页面布局

页面级的分栏与分区。

| 场景 | 数值 | 变量 |
| --- | --- | --- |
| 区块标题与区块内容 | 20 | `--ds-space-20` |
| 栅格列间隔 | 24 | `--ds-space-24` |
| 页面内区块之间 | 32 | `--ds-space-32` |
| 页面主要分区之间 | 48 | `--ds-space-48` |

## 圆角

可用数值：0 / 2 / 4 / 6 / 8 / 12 / 16 / full（999px）。变量 `--ds-radius-<数值>`。

### 控件

可交互的小元素。默认 4（含小号控件），大号控件大一档。

| 场景 | 数值 | 变量 |
| --- | --- | --- |
| 默认控件：按钮、输入框、下拉框、标签、复选框（含小号） | 4 | `--ds-radius-4` |
| 大号控件：大按钮、大输入框 | 6 | `--ds-radius-6` |

### 表面

承载内容的容器。离页面越「远」（浮在上层）、面积越大，圆角越大。

| 场景 | 数值 | 变量 |
| --- | --- | --- |
| 卡片、面板、表格外框 | 8 | `--ds-radius-8` |
| 浮层：下拉菜单、气泡、弹窗、抽屉 | 12 | `--ds-radius-12` |
| 重点区域：引导卡片、空状态插画区 | 16 | `--ds-radius-16` |

### 特殊

不属于上面两类的情况。

| 场景 | 数值 | 变量 |
| --- | --- | --- |
| 贴边或连续排列的元素：表格单元格、分段内的中间项 | 0 | `--ds-radius-0` |
| 极小元素：徽标数字底、进度条、滚动条 | 2 | `--ds-radius-2` |
| 胶囊：胶囊标签、开关、计数气泡 | full | `--ds-radius-full` |

## 阴影

三档，颜色为带蓝调的墨色。离页面越「远」，阴影越深。

| 档位 | 变量 | 亮色 | 暗色 |
| --- | --- | --- | --- |
| 1 | `--ds-shadow-1` | 0 2px 5px rgba(25, 32, 39, 0.1) | 0 2px 5px rgba(2, 4, 7, 0.36) |
| 1（向上） | `--ds-shadow-1-up` | 0 -2px 5px rgba(25, 32, 39, 0.1) | 0 -2px 5px rgba(2, 4, 7, 0.36) |
| 2 | `--ds-shadow-2` | 0 4px 10px rgba(25, 32, 39, 0.1) | 0 4px 10px rgba(2, 4, 7, 0.36) |
| 2（向上） | `--ds-shadow-2-up` | 0 -4px 10px rgba(25, 32, 39, 0.1) | 0 -4px 10px rgba(2, 4, 7, 0.36) |
| 3 | `--ds-shadow-3` | 0 8px 20px rgba(25, 32, 39, 0.1) | 0 8px 20px rgba(2, 4, 7, 0.36) |
| 3（向上） | `--ds-shadow-3-up` | 0 -8px 20px rgba(25, 32, 39, 0.1) | 0 -8px 20px rgba(2, 4, 7, 0.36) |

| 滚动阴影 | 变量 | 亮色 | 暗色 |
| --- | --- | --- | --- |
| start | `--ds-shadow-scroll-start` | inset 6px 0 8px -3px rgba(25, 32, 39, 0.15) | inset 6px 0 8px -3px rgba(2, 4, 7, 0.5) |
| end | `--ds-shadow-scroll-end` | inset -6px 0 8px -3px rgba(25, 32, 39, 0.15) | inset -6px 0 8px -3px rgba(2, 4, 7, 0.5) |

### 贴近页面

静止在页面上的元素默认不加阴影，用边框区分；只在悬停、吸顶等需要「浮起一点」时用 1 档。

| 场景 | 档位 |
| --- | --- |
| 卡片、面板（静止）：不加阴影，用边框 | 不加 |
| 卡片悬停、可拖拽元素拿起 | 1 |
| 吸顶表头、日期 / 时间选择面板、表格筛选面板 | 1 |
| 吸底操作栏（阴影向上） | 1（向上） |

### 浮层

浮在内容上方、由操作临时弹出的元素。

| 场景 | 档位 |
| --- | --- |
| 下拉菜单、选择器浮层、气泡卡片、文字提示 | 2 |
| 全局消息（Message） | 2 |

### 远离页面

层级最高、没有遮罩衬托的浮层。

| 场景 | 档位 |
| --- | --- |
| 通知（Notification）、颜色选择器面板 | 3 |
| 弹窗、抽屉：有遮罩时不加阴影（与 Arco 一致） | 不加 |

## 动效

写新页面和新组件时按场景选用。浮层按常用下拉面板归纳，已有组件的动画保持原样。

| 变量 | 值 |
| --- | --- |
| `--ds-motion-duration-fast` | `100ms` |
| `--ds-motion-duration-base` | `200ms` |
| `--ds-motion-duration-slow` | `300ms` |
| `--ds-motion-duration-slower` | `400ms` |
| `--ds-motion-duration-loading` | `1000ms` |
| `--ds-motion-curve-linear` | `cubic-bezier(0, 0, 1, 1)` |
| `--ds-motion-curve-standard` | `cubic-bezier(0.34, 0.69, 0.1, 1)` |
| `--ds-motion-curve-emphasized` | `cubic-bezier(0.3, 1.3, 0.3, 1)` |

| 过渡 | 时长 | 曲线 | 属性 | 适用场景 |
| --- | --- | --- | --- | --- |
| 反馈 `--ds-motion-transition-feedback` | fast | linear | color / background-color / border-color | 按钮、输入框、链接和表格行 |
| 状态 `--ds-motion-transition-state` | base | standard | background-color / transform | 开关、标签页指示条和锚点 |
| 展开 `--ds-motion-transition-expand` | base | standard | height / transform | 折叠面板、菜单和树节点 |
| 浮层出现 `--ds-motion-transition-enter` | base | standard | opacity / transform | 下拉菜单、选择器和日期面板 |
| 浮层消失 `--ds-motion-transition-exit` | base | standard | opacity / transform | 下拉菜单、选择器和日期面板 |

- 菜单和分页文字用 base + linear。多选框勾选和滑块按钮用 slow + emphasized。
- 文字提示和气泡出现用 base + standard，消失用 base + emphasized。
- 弹窗和遮罩用 slower + emphasized，抽屉位移用 slow + standard。
- 全局消息出现用 fast + linear，通知出现用 slower + emphasized。两者收起用 slow + standard，改变高度和透明度。

## 主要设计决策

以下是规范相对常见做法的取舍，遇到「为什么不是 X」时先看这里（每类最近 5 条）。

### 颜色

- **删除品红色板（v15）**：删除 magenta 整组和 text / background / border.accent-magenta；图表系列 7 改为 cyan/07，分类色仍为 7 个。。使用少，且与红、紫接近。青色原来不能进图表是因为与品红相邻时红绿色盲分不清，品红删除后相邻色差亮 12.5 / 暗 11.4，达到要求。
- **删除青柠色板（v14）**：删除 lime 整组、text / background / border.accent-lime 与 chart.categorical-8；图表分类色最多 7 个。。色相夹在绿和黄之间，使用少。系列 8 没有改用青色：它与相邻的品红在红绿色盲下色差只有 4.5～6.1，低于 8 的要求。
- **精简重复的原始色和语义色（v13）**：删除 gray 整组、grayblue-alpha 06–10、fill.overlay-* 三个语义色。其余按完整色阶保留，暂时没用到的标为备用。。只删有替代、以后也用不上的；成套的留完整，方便以后扩展。界面颜色不变。
- **新增图表顺序色（v12）**：新增 chart.sequential-1～6；亮色 brand 1/2/3/4/6/8，暗色 10/9/8/6/4/2。。热力图需要浅到深的有序色阶；暗色以越亮表达越多，同时保留数值与数据表。
- **文字提示等反色浮层在暗色下保持深底（v11）**：background.inverse 暗色改为 grayblue/09（比卡片亮一档的深灰），text.inverse / icon.inverse 暗色改为 grayblue/02；文字提示接到这组语义色。暗色下也保持深底浅字（Arco、antd 的做法），浅底提示在暗色界面里太跳。

### 字体

- **弹窗、抽屉标题改用 title-xsmall；页头标题对齐 title-large（v9）**：弹窗、抽屉标题改为 title-xsmall（16 / 24），并左对齐；页头组件标题改为 title-large（24 / 32）；title-small 改作详情页信息分组标题。弹窗标题跟随 Arco、antd、TDesign 的 16（Semi 为 14），18 在弹窗里偏大；页面标题全站只用一种大小，与列表页模板一致。
- **字重规则：标题 600，非标题强调 500；新增数字字体栈（v8）**：标题类（对话框、抽屉、卡片、提示条、Typography 标题等）与正文加粗用 600；标签、选中项、表头等非标题强调保留 500；display-* 改为 500，并改用数字字体栈（-apple-system → Segoe UI Variable Display → 原字体栈）。按你在组件规格讨论中的决定：标题在 Windows 上也要看得出来；其余强调优先照顾 Mac 的观感，表头不宜太重（紧凑表格尤其如此）。数字在 Windows 上原本由微软雅黑显示、没有 500，数字字体栈让 Mac 与 Windows 11 都显示真正的 500（Windows 10 退回 400，需实机确认）。
- **规范里的 500 全部改为 600（v7）**：都改为 600；规范的文本角色与修饰只用 400 和 600。Windows 的微软雅黑没有 500，500 会显示成常规体，标签和加粗都看不出来；600 在 Windows 上显示为雅黑 Bold，在 Mac 上是苹方 Semibold。
- **标题与展示字重改回 600（v6）**：title-* 与 display-* 改回 600（semibold）；正文 400、label-small 与 .ds-text-strong 仍为 500。浏览器找不到某个字重时，按 CSS 字体规范：要 500 先往下找 400，要 600 往上找 700。Windows 的微软雅黑只有 Light / Regular / Bold，没有 500 和 600，所以 500 的标题在 Windows 上会显示成常规体，和正文一样粗；600 会显示成 Bold。Mac 的苹方有 Medium 和 Semibold，两种都正常。
- **代码单独成组：两个大小 + 行内修饰（v5）**：code-medium 14 / 22（代码块，默认）、code-small 12 / 20（日志、表格 ID、密集代码块）；行内代码用修饰类 .ds-text-mono，只换等宽字体，字号跟随所在文本。参照 IBM Carbon 的 code-01（12）/ code-02（14）两个大小，以及 GitHub Primer 把行内代码和代码块分开处理（行内代码字号跟随上下文）。code-small 行高按「字号 + 7 取偶」为 20。

### 间距

- **表单项之间改为 20（v4）**：表单项之间 20，跟随组件库；「卡片内的分组」仍为 16。组件库出错时让错误文字占用这 20px，出错前后页面不跳动；改成 16 反而要覆盖组件库，并让错误文字更挤。
- **去掉语义间距，改为场景使用建议（v3）**：只保留原始尺度；另写一份按场景的使用建议（组件内部、组件之间、容器内边距、页面布局），直接给出数值。间距的关键是数值够用、取值一致；与 Arco、IBM Carbon、GitHub Primer 一样只保留一层数值。场景建议保留了「什么情况用多少」的参考，但不增加额外的变量名。
- **原始间距完全采用 Arco 的尺度（v2）**：23 档，与 Arco 的 @spacing-none、spacing-1 … spacing-22 一一对应：新增 10、36、56、60、72、80、84、96、100、120；仍按数值命名（--ds-space-16 = Arco spacing-7）。组件库是 Arco，原始尺度与它完全一致后，自己写的组件和 Arco 组件用的是同一套间距；Arco 的间距是编译进 CSS 的 Less 变量，数值一致就不存在翻译问题。语义间距的 12 个数值都在新尺度里，保持不变。
- **原始间距改为数值命名**：原始：--ds-space-16；语义：--ds-space-inline-tight。数值与旧版完全一致。与字体的原始尺度同一种命名方式（数值命名，语义放在上层），GitHub Primer（base-size-16）也是这样。

### 圆角

- **Arco 卡片与文字提示单独对齐（v3）**：在 Arco 套件里单独覆盖：带边框卡片（含封面）8，文字提示 12。直接覆盖这两个组件的圆角属性，不在容器上改 --border-radius-small，避免卡片里的按钮、输入框也跟着变成 8。
- **控件默认圆角改为 4（v2）**：控件：默认 4（含小号）/ 大号 6；Arco small 映射为 4。控件圆角收回到 4，更接近 Arco 偏方正的观感；小号控件与默认合并为一档，复选框也随之与建议一致。
- **去掉语义圆角，改为数值 + 场景使用建议**：只保留原始数值：--ds-radius-0 / 2 / 4 / 6 / 8 / 12 / 16 / full；旧语义圆角改写成场景使用建议，数值不变（控件 4 / 6 / 8，表面 8 / 12 / 16）。与间距规范同一种结构，只保留一层数值。
- **Arco 组件的圆角同步为规范值**：small → 6、medium → 12、large → 16。控件默认圆角定为 6；Arco 的圆角是 CSS 变量（与字号、间距不同），覆盖后 Arco 组件和自己写的组件圆角一致。medium 主要用于弹窗、下拉浮层，对应「浮层 12」；large 没有组件引用，按顺序映射到 16。

### 阴影

- **表格固定列滚动阴影改为墨色（v2）**：--ds-shadow-scroll-start / end：偏移与模糊沿用 Arco（inset ±6px 0 8px -3px），颜色改为墨色，亮色 15%、暗色 50%；Arco 表格的 8 条相关规则由构建自动覆盖。与其他阴影同一颜色来源；暗色下提高不透明度，避免在深色表格上看不见。暗色浮层阴影确认保持 36%。
- **新建阴影规范：Arco 的 3 档 + 墨色**：--ds-shadow-1 / 2 / 3（向下）与 -up（向上）；数值同 Arco，颜色改为墨色：亮色 grayblue/10 10%，暗色 #020407 36%。数值与 Arco 一致，自己写的浮层和 Arco 组件观感相同；颜色跟随中性色的蓝调，与遮罩（ink-alpha）一致。
- **Arco 组件阴影覆盖为规范值**：构建时自动扫描 arco.css，把用到 Arco 阴影的组件（下拉、选择器、气泡、文字提示、消息、日期面板、通知等）逐个改为规范变量，暗色模式随之切换。与卡片、文字提示圆角的对齐方式相同；自动扫描可以避免手写遗漏，Arco 升级后重新生成即可。

### 动效

- **整理常用时长、曲线与过渡（v1）**：提取时长、曲线和过渡变量。浮层以常用下拉面板为例，保留弹窗、抽屉等差异。。便于比较页面节奏，已有组件继续使用原来的动画。
