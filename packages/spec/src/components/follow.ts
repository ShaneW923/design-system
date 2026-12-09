/**
 * 跟随组件库默认的组件（2026-11-27 总览）
 *
 * 基础规范已通过全局变量套用到所有组件；这里只记录「怎么用」和「改了哪些地方」。
 * 没列出的组件：直接用组件库默认。
 */
export interface FollowComponent {
  key: string;
  title: string;
  name: string;
  /** 使用规则（什么时候用哪种） */
  usage: string[];
  /** 相对组件库默认改了什么（含漏接语义色的修正） */
  overrides: string[];
}

export const followComponents: FollowComponent[] = [
  {
    key: 'tabs',
    title: '标签页',
    name: 'Tabs',
    usage: [
      '只用 3 种：页面内容分区用线条式（line）；表格上方的状态筛选、视图切换用胶囊式（capsule）；工作台多开页签用卡片式（card）。',
      '不用 card-gutter、text、rounded。',
    ],
    overrides: [
      '卡片式边框、线条式底线改用 border.medium（原为组件库的灰）。',
      '胶囊式改为靠左（原为靠右）。',
      '选中文字改用 text.selected；胶囊式选中项改用 text.strong（暗色选中块是浅灰底，蓝字对比度只有约 3）。',
      '按钮式单选框（视图切换等）选中项同胶囊式，用 text.strong；组底色改为整组一块 fill.secondary（组件库每个按钮各画一块，半透明色重叠会出现深色缝）。',
    ],
  },
  {
    key: 'steps',
    title: '步骤条',
    name: 'Steps',
    usage: [
      '分步表单用默认样式；审批、物流这类进度用点状（dot）或竖直；详情页头部的阶段条用箭头式（arrow）。',
      '不用导航式（navigation）。',
    ],
    overrides: ['连接线改用 border.medium；实底图标里的数字、箭头式实底上的文字改用 text.on-solid（暗色下原为 90% 白）。'],
  },
  {
    key: 'descriptions',
    title: '描述列表',
    name: 'Descriptions',
    usage: ['详情页信息排列默认无边框；需要逐项对比或打印时用带边框。', '同一列标签等宽、内容对齐。'],
    overrides: ['无边框时标签与内容间距 16（原 4），各项之间 24。', '带边框时边框改用 border.medium。'],
  },
  {
    key: 'menu',
    title: '导航菜单',
    name: 'Menu',
    usage: ['侧边导航用竖直菜单，最多两级；顶部导航用水平菜单。'],
    overrides: [
      '选中项：浅品牌底 fill.selected + text.selected（原为灰底），悬停 fill.selected-hover；与表格勾选行、分页当前页同一个选中色。',
      '底色接到 background.primary（暗色下原为写死的 #232324）。',
    ],
  },
  {
    key: 'upload',
    title: '上传',
    name: 'Upload',
    usage: ['按钮上传用于附件；拖拽上传用于批量导入或主要操作就是上传的页面；图片用图片卡片。', '提示文字写清格式和大小限制。'],
    overrides: ['默认按钮由主要按钮改为次要按钮颜色（一个区域只放一个主要按钮）。'],
  },
  {
    key: 'tooltip',
    title: '文字提示',
    name: 'Tooltip',
    usage: ['只放一句补充说明，不放操作；需要标题或操作用气泡卡片（Popover）。'],
    overrides: ['底色 background.inverse、文字 text.inverse；暗色下保持深底浅字（颜色规范 v11，原为写死的 #373739）；暗色描边改用 border.medium。'],
  },
  {
    key: 'empty',
    title: '空状态',
    name: 'Empty',
    usage: ['文案见 基础规范 · 交互「空状态」：暂无{对象} / 没有符合条件的结果 / 暂无权限查看。'],
    overrides: ['图标 icon.weak、文字 text.weak（原为组件库的浅灰，对比度不足）。'],
  },
  {
    key: 'typography',
    title: '排版',
    name: 'Typography',
    usage: ['标题、正文优先用文本角色类（.ds-text-*），组件库排版组件只在需要复制、省略、编辑等功能时用。'],
    overrides: ['文本标记 <mark> 改用 background.accent-yellow + text.accent-yellow，与黄色标签一致（原为高饱和亮黄配黑字，暗色下看不清）。'],
  },
  {
    key: 'badge',
    title: '徽标',
    name: 'Badge',
    usage: ['状态点必须带文字，颜色只做辅助。'],
    overrides: ['状态点改用语义图标色：默认 icon.medium、进行中 icon.info、成功 / 警告 / 错误 icon.success / icon.warning / icon.error（原为原始色板，暗色不切换）。'],
  },
  {
    key: 'avatar',
    title: '头像',
    name: 'Avatar',
    usage: ['表格、列表里的人员用 20 或 24 的头像 + 姓名。'],
    overrides: ['文字头像的文字改用 text.on-solid（暗色下原为 90% 白）。'],
  },
  {
    key: 'modal',
    title: '弹窗 / 抽屉',
    name: 'Modal · Drawer',
    usage: ['字段少（≤ 8 个）的新建 / 编辑用弹窗；需要对照列表或内容较多用抽屉。确认弹窗规则见 基础规范 · 交互「危险操作」。', '抽屉宽度：表单 480、详情 560。按钮组主要按钮统一在最右。'],
    overrides: ['标题改用 title-xsmall（16 / 24）并左对齐（原为居中）；确认弹窗按钮靠右。'],
  },
  {
    key: 'page-header',
    title: '页头',
    name: 'PageHeader',
    usage: ['页面标题全站一种大小；详情页需要返回时用页头组件的返回按钮（要同时传 backIcon，组件库只传 onBack 不显示箭头）。'],
    overrides: ['标题改为 title-large（24 / 32，原为 20）。'],
  },
  {
    key: 'form',
    title: '表单',
    name: 'Form',
    usage: ['页面表单标签在上、两列；弹窗 / 抽屉表单标签在上、单列。规则见 基础规范 · 交互「表单校验」「提交」，模板见 业务组件 · 表单录入。'],
    overrides: [
      '校验文字：错误 text.error、警告 text.warning（原为组件库的 red/06、orange/06）。',
      '提交时滚到第一个错误，且滚到屏幕中间（原为滚到顶部，标签会被遮住）。',
    ],
  },
  {
    key: 'calendar',
    title: '日历',
    name: 'Calendar',
    usage: [],
    overrides: ['星期栏文字改用 text.weak（原为写死的 #7d7d7f）。'],
  },
  {
    key: 'resizebox',
    title: '伸缩框',
    name: 'ResizeBox',
    usage: [],
    overrides: ['拖动条改用 border.medium。'],
  },
  {
    key: 'date-panel',
    title: '日期面板',
    name: 'DatePicker（面板）',
    usage: [],
    overrides: ['面板外框、分隔线改用 border.medium。'],
  },
];
