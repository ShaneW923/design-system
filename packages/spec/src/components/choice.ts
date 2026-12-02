/**
 * 选择类 · 规格 v1：多选框 Checkbox、单选框 Radio、开关 Switch
 */
import type { ComponentSpec } from './types';


export const checkboxSpec: ComponentSpec = {
  key: 'checkbox',
  title: '多选框 / 单选框',
  name: 'Checkbox · Radio',
  description: '在一组选项里选一个（单选）或多个（多选）。只有一种尺寸，跟随文字大小。',
  anatomy: [
    { part: '方框 / 圆圈', note: '14 × 14，2px 边框；多选框圆角 4，单选框正圆' },
    { part: '悬停底', note: '24 × 24 圆形，fill.tertiary，悬停时出现在方框后面（选中、禁用时不出现）' },
    { part: '单选选中', note: '品牌色实心圆 + 中间 6px 白点' },
    { part: '文字', note: 'body-medium，与方框间距 8' },
  ],
  sizeColumns: [
    { key: 'box', label: '方框' },
    { key: 'border', label: '边框宽' },
    { key: 'radius', label: '圆角' },
    { key: 'textRole', label: '文本角色' },
    { key: 'gap', label: '方框与文字' },
    { key: 'groupGap', label: '选项间距', note: '横排' },
    { key: 'rowHeight', label: '竖排行高' },
    { key: 'dot', label: '选中白点' },
  ],
  sizes: [
    { size: 'checkbox', label: '多选框', values: { box: 14, border: 2, radius: 4, textRole: 'body-medium', gap: 8, groupGap: 16, rowHeight: 32, dot: '—' } },
    { size: 'radio', label: '单选框', values: { box: 14, border: 2, radius: 'full', textRole: 'body-medium', gap: 8, groupGap: 20, rowHeight: 32, dot: 6 } },
  ],
  states: [
    { key: 'default', label: '默认' },
    { key: 'hover', label: '悬停' },
    { key: 'disabled', label: '禁用' },
  ],
  variants: [
    {
      key: 'unchecked',
      label: '未选中',
      usage: '',
      states: {
        default: { background: 'background.primary', border: 'border.medium', text: 'text.strong' },
        hover: { background: 'background.primary', border: 'border.strong', text: 'text.strong' },
        disabled: { background: 'fill.tertiary', border: 'border.medium', text: 'text.disabled' },
      },
    },
    {
      key: 'checked',
      label: '选中 / 半选',
      usage: '',
      states: {
        default: { background: 'fill.primary', border: 'transparent', icon: 'icon.on-solid', text: 'text.strong' },
        hover: { background: 'fill.primary', border: 'transparent', icon: 'icon.on-solid', text: 'text.strong' },
        disabled: { background: 'fill.checked-disabled', border: 'transparent', icon: 'text.on-solid-disabled', text: 'text.disabled' },
      },
    },
  ],
  rules: [
    '选项不超过 5 个且需要一眼看全时用单选框；更多用选择器。',
    '两个互斥选项、且立即生效的设置用开关，不用单选框。',
    '选项竖排时每行 32，与表单控件对齐。',
  ],
  changes: [
    {
      title: '按参考样式调整禁用与悬停（v3）',
      before: 'v2 的选中禁用是灰底 + 灰勾；未选禁用底色 fill.secondary；悬停光圈 fill.secondary；单选白点 4px',
      after: '选中禁用：fill.checked-disabled（brand/04）+ 白勾 / 白点（text.on-solid-disabled：亮白、暗 30% 白，与禁用按钮文字一致）；未选禁用底色与悬停光圈改为更浅的 fill.tertiary；单选白点 6px',
      why: '按你给的参考图（Arco 官方默认样式：选中禁用 #94BFFF 配白勾，禁用底与悬停光圈 #F7F8FA）。v2 的灰勾虽然对比度够，但看起来像另一套控件。',
    },
    {
      title: '选中禁用改为灰底 + 灰勾（v2，已被 v3 取代）',
      before: '浅品牌色底 + 勾 / 圆点用 fill.secondary（亮 5% 深蓝、暗 8% 白），几乎看不见',
      after: '底色、边框与未选禁用一致（fill.secondary + border.medium），勾 / 圆点 icon.weak（grayblue/06），亮暗对比度都 ≥ 3',
      why: 'antd、TDesign 的做法。多选框只有 14px，禁用时也要能看出是否勾选；按钮、开关的禁用仍保留浅品牌色。',
    },
    {
      title: '建立多选框 / 单选框规格（v1）',
      before: '使用组件库默认样式',
      after: '一种尺寸：方框 14、边框 2、与文字间距 8；未选中 / 选中 × 默认 / 悬停 / 禁用',
      why: '数值跟随国内主流 B 端设计系统。',
    },
    {
      title: '边框改用 border.*，单选框补上悬停（v1）',
      before: '多选框边框借用填充色（fill-3 / fill-4），单选框悬停时边框不变',
      after: '未选中边框 border.medium，悬停 border.strong，两者一致',
      why: '边框取边框语义色；亮暗下数值与原来相同，只是单选框补上了悬停反馈。',
    },
  ],
  openQuestions: [],
};

export const switchSpec: ComponentSpec = {
  key: 'switch',
  title: '开关',
  name: 'Switch',
  description: '立即生效的开 / 关设置。两档尺寸：默认用于表单和设置页，小号用于表格行内。',
  sizeColumns: [
    { key: 'height', label: '高度' },
    { key: 'width', label: '宽度' },
    { key: 'dot', label: '圆点' },
    { key: 'inset', label: '圆点边距' },
    { key: 'radius', label: '圆角' },
  ],
  sizes: [
    { size: 'default', label: '默认', values: { height: 24, width: 40, dot: 16, inset: 4, radius: 'full' } },
    { size: 'small', label: '小', values: { height: 16, width: 28, dot: 12, inset: 2, radius: 'full' } },
  ],
  states: [
    { key: 'default', label: '默认' },
    { key: 'disabled', label: '禁用' },
  ],
  variants: [
    {
      key: 'off',
      label: '关',
      usage: '',
      states: {
        default: { background: 'fill.secondary-active', icon: 'fill.knob' },
        disabled: { background: 'fill.secondary-active', icon: 'fill.knob', opacity: 0.45 },
      },
    },
    {
      key: 'on',
      label: '开',
      usage: '',
      states: {
        default: { background: 'fill.primary', icon: 'fill.knob' },
        disabled: { background: 'fill.primary', icon: 'fill.knob', opacity: 0.45 },
      },
    },
  ],
  rules: ['开关表示立即生效；需要点「保存」才生效的选项用多选框。', '开关旁边的文字描述「开」时的状态，例如「接收通知」。'],
  changes: [
    {
      title: '禁用改为正常颜色 + 45% 不透明度（v2）',
      before: '关闭态禁用轨道 fill.secondary（暗色 8% 白，与背景几乎一样），圆点满亮度，看起来只剩一个亮点；开启态禁用用浅品牌色',
      after: '禁用时轨道和圆点保持正常颜色（关 fill.secondary-active、开 fill.primary），整体不透明度 45%',
      why: 'antd 的做法（65%）。开关的形状保持完整，圆点随之变暗；开、关两种禁用用同一条规则。',
    },
    {
      title: '圆点改用 fill.knob（v2）',
      before: '圆点用组件库变量：亮色白、暗色 #F6F6F6，规范里没有对应语义色',
      after: '新增语义色 fill.knob：亮 white，暗 grayblue/01（#F7F8FA）',
      why: '暗色下略降亮度、不刺眼（与 Arco 思路一致），并带中性色蓝调；以后滑块的圆点也用它。',
    },
    {
      title: '建立开关规格（v1）',
      before: '使用组件库默认样式',
      after: '两档：默认 24 × 40、小号 16 × 28；开 / 关 × 默认 / 禁用',
      why: '数值跟随国内主流 B 端设计系统。',
    },
  ],
  openQuestions: [],
};
