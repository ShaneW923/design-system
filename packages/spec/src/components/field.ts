/**
 * 输入类 Field · 规格 v1
 * 输入框、多行文本、选择器、数字输入框、日期 / 时间选择器共用一套外观：同样的档位、内边距、底色和状态。
 */
import type { ComponentSpec } from './types';

export const fieldSpec: ComponentSpec = {
  key: 'field',
  title: '输入类',
  name: 'Input · Select · InputNumber · DatePicker',
  description: '输入框、选择器、数字输入框、日期选择器共用同一套外观。填充式：默认是浅灰底、无边框，聚焦时变白底 + 品牌色边框。',
  anatomy: [
    { part: '容器', note: '高度按档位；1px 边框默认透明，聚焦 / 校验时才显示' },
    { part: '内容 / 占位符', note: '迷你 body-small，其余 body-medium；占位符用 text.placeholder' },
    { part: '前缀 / 后缀图标', note: '清除、下拉箭头、日历图标等，颜色 icon.medium' },
    { part: '多行文本', note: '最小高度 32，上下内边距 4；字数统计在右下角，body-small' },
  ],
  sizeColumns: [
    { key: 'height', label: '高度' },
    { key: 'paddingX', label: '文字距外沿', note: '含 1px 边框' },
    { key: 'textRole', label: '文本角色' },
    { key: 'iconSize', label: '后缀图标' },
    { key: 'radius', label: '圆角' },
  ],
  sizes: [
    { size: 'mini', label: '迷你', values: { height: 24, paddingX: 9, textRole: 'body-small', iconSize: 12, radius: 4 } },
    { size: 'small', label: '小', values: { height: 28, paddingX: 13, textRole: 'body-medium', iconSize: 14, radius: 4 } },
    { size: 'default', label: '默认', values: { height: 32, paddingX: 13, textRole: 'body-medium', iconSize: 14, radius: 4 } },
    { size: 'large', label: '大', values: { height: 36, paddingX: 17, textRole: 'body-medium', iconSize: 14, radius: 6 } },
  ],
  states: [
    { key: 'default', label: '默认' },
    { key: 'hover', label: '悬停' },
    { key: 'focus', label: '聚焦' },
    { key: 'disabled', label: '禁用' },
  ],
  variants: [
    {
      key: 'normal',
      label: '常规',
      usage: '默认状态',
      states: {
        default: { background: 'fill.secondary', border: 'transparent', text: 'text.strong', icon: 'icon.medium' },
        hover: { background: 'fill.secondary-hover', border: 'transparent', text: 'text.strong', icon: 'icon.medium' },
        focus: { background: 'background.primary', border: 'border.focus', text: 'text.strong', icon: 'icon.medium' },
        disabled: { background: 'fill.secondary', border: 'transparent', text: 'text.disabled', icon: 'icon.disabled' },
      },
    },
    {
      key: 'placeholder',
      label: '占位符',
      usage: '未填写时的提示文字',
      states: {
        default: { background: 'fill.secondary', text: 'text.placeholder' },
        hover: { background: 'fill.secondary-hover', text: 'text.placeholder' },
        focus: { background: 'background.primary', text: 'text.placeholder' },
        disabled: { background: 'fill.secondary', text: 'text.disabled' },
      },
    },
    {
      key: 'error',
      label: '校验错误',
      usage: '表单校验不通过（status="error"）',
      states: {
        default: { background: 'fill.error-weak', border: 'transparent', text: 'text.strong' },
        hover: { background: 'fill.error-weak-hover', border: 'transparent', text: 'text.strong' },
        focus: { background: 'background.primary', border: 'border.error', text: 'text.strong' },
      },
    },
    {
      key: 'warning',
      label: '校验警告',
      usage: '可以提交但需要注意（status="warning"）',
      states: {
        default: { background: 'fill.warning-weak', border: 'transparent', text: 'text.strong' },
        hover: { background: 'fill.warning-weak-hover', border: 'transparent', text: 'text.strong' },
        focus: { background: 'background.primary', border: 'border.warning', text: 'text.strong' },
      },
    },
  ],
  rules: [
    '表单里的输入类控件与按钮用同一档尺寸；筛选栏统一用小号（28）。',
    '占位符写「请输入 / 请选择 + 名称」，不要用占位符代替标签。',
    '错误信息写在控件下方（body-small，text.error），控件本身只换底色和边框。',
    '只读不等于禁用：只读内容用普通文字展示，不放进灰底控件。',
    '填充式控件放在白色卡片或面板里（background.primary）；不要直接放在灰色页面底（background.secondary）上，否则几乎看不出输入框。',
  ],
  changes: [
    {
      title: '校验错误 / 警告底色加深一档（v3）',
      before: '亮色浅底约 4%（#FFF6F5，比 Arco、Semi 都浅），暗色 8%，发灰，错误和警告几乎分不出',
      after: '随颜色规范 v9：亮 02 档（错误 #FFE8E5）、暗 03 档（22%）；悬停亮 03、暗 04',
      why: '按你看 Storybook 后的反馈；数值向 Arco 原值（亮 #FFECE8，暗 20%）靠拢。',
    },
    {
      title: '确定填充式，并补上使用规则（v2）',
      before: '待定：填充式（Arco、Semi）还是描边式（antd、TDesign）',
      after: '保持填充式；新增规则：表单放在白色卡片或面板里，不直接放在灰色页面底上',
      why: '按你的决定：跟随 Arco，B 端字段多时更轻；灰底上辨识度弱的问题用布局规则解决。',
    },
    {
      title: '校验错误 / 警告的悬停底色接到语义色（v2）',
      before: '用组件库变量 red/02、orange/02（不透明色）',
      after: '新增 fill.error-weak-hover、fill.warning-weak-hover（透明色 02 档）；亮色数值不变',
      why: '浅底都用透明色，暗色下与其他浅底统一。状态按钮的悬停底色也一起接到这两个语义色。',
    },
    {
      title: '选择器、日期选择器的文字与输入框对齐（v2）',
      before: '组件库内部不一致：输入框 9 / 13 / 13 / 17，选择器 8 / 12 / 12 / 16（扣掉了边框），日期选择器四档都是 13；并排时文字错开 1～4px',
      after: '统一为 9 / 13 / 13 / 17（内边距 8 / 12 / 12 / 16 + 1px 边框），右侧到图标的距离同样按档位',
      why: '按你的决定跟随 Arco 输入框的数值（也是 TDesign、Semi 的写法）。设计稿里：内边距填 12 并打开「描边计入布局」，或直接填 13。',
    },
    {
      title: '建立输入类规格（v1）',
      before: '输入框、选择器、数字输入框、日期选择器分别使用组件库默认样式',
      after: '四类控件共用一张规格：四档尺寸 24 / 28 / 32 / 36，四个状态 + 错误 / 警告',
      why: '这几类控件在表单里总是并排出现，外观必须一致；组件库本身也是同一套数值。',
    },
    {
      title: '占位符改用 text.placeholder（v1）',
      before: '组件库占位符用次要文字色 text.weak（grayblue/07）',
      after: 'text.placeholder（grayblue/06，对白底 ≥ 3:1）',
      why: '颜色规范已为占位符单独定了语义色，比辅助说明更弱一档，与已填写内容拉开区别。',
    },
    {
      title: '聚焦 / 错误 / 警告边框改用 border.*（v1）',
      before: '聚焦边框用主要按钮的底色（brand/07），错误边框用危险实底（red/06）',
      after: '聚焦 border.focus（亮 brand/06、暗 brand/05），错误 border.error，警告 border.warning',
      why: '边框应取边框语义色；亮色下几乎无差别，暗色下边框更亮、更容易看清。扫描组件库样式自动替换，覆盖输入框、选择器、日期选择器等所有输入类控件。',
    },
    {
      title: '大号输入类控件圆角 4 → 6（v1）',
      before: '所有档位圆角 4',
      after: '迷你 / 小 / 默认 4，大号 6（与按钮一致）',
      why: '按圆角规范「大号控件 6」。',
    },
  ],
  openQuestions: [],
};
