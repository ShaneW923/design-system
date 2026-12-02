/**
 * 按钮 Button · 规格 v1
 */
import type { ComponentSpec, StateStyle } from './types';

const primaryStates: Record<string, StateStyle> = {
  default: { background: 'fill.primary', text: 'text.on-solid' },
  hover: { background: 'fill.primary-hover', text: 'text.on-solid' },
  active: { background: 'fill.primary-active', text: 'text.on-solid' },
  disabled: { background: 'fill.primary-disabled', text: 'text.on-solid-disabled' },
};

export const buttonSpec: ComponentSpec = {
  key: 'button',
  title: '按钮',
  name: 'Button',
  description: '触发一个操作。一组操作里只放一个主要按钮；其余用次要、线框或文字按钮。',
  anatomy: [
    { part: '容器', note: '高度按档位；左右内边距含 1px 边框（无边框的类型边框为透明）' },
    { part: '文字', note: '迷你 body-small（12 / 20），其余 body-medium（14 / 22），字重 400' },
    { part: '图标（可选）', note: '与文字同字号；图标和文字之间的间距随档位变化' },
    { part: '仅图标', note: '正方形，边长 = 高度' },
  ],
  sizeColumns: [
    { key: 'height', label: '高度' },
    { key: 'paddingX', label: '左右内边距', note: '含 1px 边框' },
    { key: 'textRole', label: '文本角色' },
    { key: 'iconSize', label: '图标' },
    { key: 'iconGap', label: '图标与文字间距' },
    { key: 'radius', label: '圆角' },
    { key: 'iconOnly', label: '仅图标边长' },
  ],
  sizes: [
    { size: 'mini', label: '迷你', values: { height: 24, paddingX: 12, textRole: 'body-small', iconSize: 12, iconGap: 4, radius: 4, iconOnly: 24 } },
    { size: 'small', label: '小', values: { height: 28, paddingX: 16, textRole: 'body-medium', iconSize: 14, iconGap: 6, radius: 4, iconOnly: 28 } },
    { size: 'default', label: '默认', values: { height: 32, paddingX: 16, textRole: 'body-medium', iconSize: 14, iconGap: 8, radius: 4, iconOnly: 32 } },
    { size: 'large', label: '大', values: { height: 36, paddingX: 20, textRole: 'body-medium', iconSize: 14, iconGap: 8, radius: 6, iconOnly: 36 } },
  ],
  states: [
    { key: 'default', label: '默认' },
    { key: 'hover', label: '悬停' },
    { key: 'active', label: '按下' },
    { key: 'disabled', label: '禁用' },
  ],
  variants: [
    { key: 'primary', label: '主要', usage: '页面或弹窗里最重要的一个操作：提交、保存、新建', states: primaryStates },
    {
      key: 'secondary',
      label: '次要',
      usage: '默认按钮：取消、返回、一般操作',
      states: {
        default: { background: 'fill.secondary', text: 'text.medium' },
        hover: { background: 'fill.secondary-hover', text: 'text.medium' },
        active: { background: 'fill.secondary-active', text: 'text.medium' },
        disabled: { background: 'fill.tertiary', text: 'text.disabled' },
      },
    },
    {
      key: 'outline',
      label: '线框',
      usage: '需要强调、但不是主要操作；或主要按钮旁的并列重要操作',
      states: {
        default: { background: 'transparent', text: 'text.link', border: 'text.link' },
        hover: { background: 'transparent', text: 'text.link-hover', border: 'text.link-hover' },
        active: { background: 'transparent', text: 'text.link-active', border: 'text.link-active' },
        disabled: { background: 'transparent', text: 'fill.primary-disabled', border: 'fill.primary-disabled' },
      },
    },
    {
      key: 'dashed',
      label: '虚线',
      usage: '添加类操作：添加一行、上传区域',
      states: {
        default: { background: 'fill.secondary', text: 'text.medium', border: 'border.medium', borderStyle: 'dashed' },
        hover: { background: 'fill.secondary-hover', text: 'text.medium', border: 'border.strong', borderStyle: 'dashed' },
        active: { background: 'fill.secondary-active', text: 'text.medium', border: 'border.strong', borderStyle: 'dashed' },
        disabled: { background: 'fill.secondary', text: 'text.disabled', border: 'border.medium', borderStyle: 'dashed' },
      },
    },
    {
      key: 'text',
      label: '文字',
      usage: '弱操作、表格行内操作、卡片右上角操作',
      states: {
        default: { background: 'transparent', text: 'text.link' },
        hover: { background: 'fill.secondary', text: 'text.link-hover' },
        active: { background: 'fill.secondary-hover', text: 'text.link-active' },
        disabled: { background: 'transparent', text: 'fill.primary-disabled' },
      },
    },
    {
      key: 'danger',
      label: '危险（主要）',
      usage: '不可撤销的操作：删除、停用；通常在二次确认弹窗里',
      states: {
        default: { background: 'fill.error', text: 'text.on-solid' },
        hover: { background: 'fill.error-hover', text: 'text.on-solid' },
        active: { background: 'fill.error-active', text: 'text.on-solid' },
        disabled: { background: 'fill.error-disabled', text: 'text.on-solid-disabled' },
      },
    },
  ],
  rules: [
    '一个区域只放一个主要按钮；按钮组里主要按钮统一放在最右（弹窗、抽屉、页面吸底操作栏都一样）。',
    '同一行的按钮用同一档尺寸。表格行内操作用文字按钮 + 迷你或小号。',
    '危险操作默认用次要或线框样式的危险按钮，在二次确认里才用实底危险按钮。',
    '成功 / 警告状态的按钮（status="success" / "warning"）不建议使用：按钮表示操作，不表示状态。',
    '按钮文字 2～4 个字为宜，动词开头；不加句号。',
  ],
  changes: [
    {
      title: '按钮组里主要按钮统一放最右（v3）',
      before: '规则写「最右（弹窗底部）或最左（表单底部），全站统一一种」，没有定',
      after: '统一放最右：弹窗、抽屉、页面吸底操作栏都一样',
      why: '按你的决定（做表单模板时确认）。全站一种位置，用户不用找；弹窗、抽屉本来就在右下角。',
    },
    {
      title: '危险文字 / 线框按钮改用 text.error（v3）',
      before: '组件库亮暗都用 red/06，暗色下对比度只有 4.02',
      after: '文字（线框按钮同时边框）改用 text.error：亮 red/07、暗 red/05（暗色对比度 6.16）',
      why: '做列表页模板时发现表格操作列的「删除」在暗色下偏暗；与线框 / 文字按钮改用 text.link 同一个思路。',
    },
    {
      title: '线框 / 文字按钮改用 text.link 系列（v2）',
      before: '文字借用主要按钮的实底色 fill.primary 系列，亮暗同值；暗色下对比度只有 3.03 / 2.05 / 1.45',
      after: '默认 / 悬停 / 按下 = text.link / text.link-hover / text.link-active（新增）；亮色仍是 brand/07、08、09，暗色改为 05、04、03（6.56 / 9.12 / 11.56）；线框边框跟随文字色',
      why: '文字取文字语义色。Arco、TDesign 暗色下的品牌文字也都比亮色更亮。',
    },
    {
      title: '禁用色定为语义色（v2）',
      before: '主要 / 危险按钮禁用用组件库变量（浅品牌色），颜色规范里的 fill.primary-disabled 却是灰色，两边不一致；暗色禁用文字 30% 白没有出处',
      after: '底色 fill.primary-disabled（亮 brand/03，暗 brand/07 的 50%）、fill.error-disabled；文字 text.on-solid-disabled（亮白，暗 30% 白）。显示效果不变',
      why: '按你的决定保留浅品牌色（Arco、TDesign 做法）：表单未填完时提交按钮仍能看出是主要操作。暗色保留 30% 白，因为暗底上的白字太亮，看起来像可以点。',
    },
    {
      title: '大号按钮字号保持 14（v2）',
      before: '待定：antd、TDesign 大号用 16',
      after: '保持 14（Arco、Semi 做法）',
      why: '大号按钮常和大号输入框（14）并排；大号用来加大点击区域，不是放大文字。',
    },
    {
      title: '建立按钮规格（v1）',
      before: '直接使用组件库默认样式，没有成文规格',
      after: '四档尺寸 24 / 28 / 32 / 36；六种类型 × 四个状态，每格对应语义色',
      why: '尺寸数值跟随国内主流 B 端设计系统，颜色全部落到已有的语义色上，方便设计稿和代码对齐。',
    },
    {
      title: '大号按钮圆角 4 → 6（v1）',
      before: '组件库所有档位都引用同一个圆角（4）',
      after: '迷你 / 小 / 默认 4，大号 6',
      why: '圆角规范（v2）已定「大号控件 6」，但组件库没有区分档位；在套件里单独覆盖大号。',
    },
    {
      title: '次要按钮、虚线按钮接到语义色（v1）',
      before: '次要按钮底色用组件库自己的灰（暗色下是白色 8% 透明），虚线边框用不透明的灰',
      after: '次要按钮 fill.secondary / -hover / -active，禁用 fill.tertiary；虚线边框 border.medium，悬停 / 按下 border.strong',
      why: '亮色下数值不变（透明色在白底上与实色一致）；暗色下与输入框、其他填充保持同一套灰。',
    },
  ],
  openQuestions: [],
};
