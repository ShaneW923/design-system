/**
 * 字体规范：相对旧版的改动、待决问题，以及主流方案对照数据。
 * Playground 的字体页读取这里。
 */
import type { ColorChange } from './changes';

export const typographyChanges: ColorChange[] = [
  {
    title: '弹窗、抽屉标题改用 title-xsmall；页头标题对齐 title-large（v9）',
    before: '规范写弹窗、抽屉标题用 title-small（18），组件库是 16；组件库页头标题 20，规范页面标题是 title-large（24）',
    after: '弹窗、抽屉标题改为 title-xsmall（16 / 24），并左对齐；页头组件标题改为 title-large（24 / 32）；title-small 改作详情页信息分组标题',
    why: '按你的决定：弹窗标题跟随 Arco、antd、TDesign 的 16（Semi 为 14），18 在弹窗里偏大；页面标题全站只用一种大小，与列表页模板一致。',
  },
  {
    title: '字重规则：标题 600，非标题强调 500；新增数字字体栈（v8）',
    before: '只用 400 / 600；display-* 为 600；组件库里 42 处写死 500，Windows 上显示为常规体',
    after: '标题类（对话框、抽屉、卡片、提示条、Typography 标题等）与正文加粗用 600；标签、选中项、表头等非标题强调保留 500；display-* 改为 500，并改用数字字体栈（-apple-system → Segoe UI Variable Display → 原字体栈）',
    why: '按你在组件规格讨论中的决定：标题在 Windows 上也要看得出来；其余强调优先照顾 Mac 的观感，表头不宜太重（紧凑表格尤其如此）。数字在 Windows 上原本由微软雅黑显示、没有 500，数字字体栈让 Mac 与 Windows 11 都显示真正的 500（Windows 10 退回 400，需实机确认）。',
  },
  {
    title: '规范里的 500 全部改为 600（v7）',
    before: 'label-small 与加粗修饰 .ds-text-strong 用 500',
    after: '都改为 600；规范的文本角色与修饰只用 400 和 600',
    why: 'Windows 的微软雅黑没有 500，500 会显示成常规体，标签和加粗都看不出来；600 在 Windows 上显示为雅黑 Bold，在 Mac 上是苹方 Semibold。',
  },
  {
    title: '标题与展示字重改回 600（v6）',
    before: 'v2 起标题与展示用 500（与 Arco 一致）',
    after: 'title-* 与 display-* 改回 600（semibold）；正文 400、label-small 与 .ds-text-strong 仍为 500',
    why: '浏览器找不到某个字重时，按 CSS 字体规范：要 500 先往下找 400，要 600 往上找 700。Windows 的微软雅黑只有 Light / Regular / Bold，没有 500 和 600，所以 500 的标题在 Windows 上会显示成常规体，和正文一样粗；600 会显示成 Bold。Mac 的苹方有 Medium 和 Semibold，两种都正常。',
  },
  {
    title: '代码单独成组：两个大小 + 行内修饰（v5）',
    before: '只有一个 code（14 / 22），日志、表格里的 ID 等小号场景不够用；正文里夹一段代码也没有写法',
    after: 'code-medium 14 / 22（代码块，默认）、code-small 12 / 20（日志、表格 ID、密集代码块）；行内代码用修饰类 .ds-text-mono，只换等宽字体，字号跟随所在文本',
    why: '参照 IBM Carbon 的 code-01（12）/ code-02（14）两个大小，以及 GitHub Primer 把行内代码和代码块分开处理（行内代码字号跟随上下文）。code-small 行高按「字号 + 7 取偶」为 20。',
  },
  {
    title: '文本角色按层级重组（v4）',
    before: '15 个角色按用途命名（title-section / panel / module / page…），metric 与 display 都是大数字、用途重叠，body-strong 只是加粗版的 body',
    after: '14 个角色分 5 组：display-small / medium / large（32 / 36 / 48）、title-xsmall～xlarge（16 / 18 / 20 / 24 / 28）、body-small / compact / medium / large（12 / 13 / 14 / 16）、label-small、code；加粗改为修饰类 .ds-text-strong。数值全部不变',
    why: '参照 Arco 的 display / title / body 分层与 Material 3 的大小命名：按层级命名不依赖具体场景，抽屉里的大区块也不会纠结该用 panel 还是 module。旧名对应：caption→body-small，body→body-medium，body-strong→body-medium + strong，body-reading→body-large，title-section→title-xsmall，title-panel→title-small，title-module→title-medium，title-page→title-large，title-large→title-xlarge，metric→display-small，display→display-medium。',
  },
  {
    title: 'caption 行高 18 → 20（v3）',
    before: 'caption 12 / 18（1.5 倍）',
    after: 'caption 12 / 20（1.67 倍）；label-small 仍为 12 / 18，用于标签、徽标等单行紧凑场景',
    why: 'Ant Design、TDesign 的 12px 都配 20；12px 中文小字多为多行辅助说明，行距宽一点更好读。',
  },
  {
    title: '补齐字号尺度，最大 48（v2）',
    before: '字号 12 / 14 / 16 / 18 / 20 / 24 / 32；字号 20、行高 20 和 28 没有角色使用，18 与 24 之间缺一级标题',
    after: '字号 12 / 13 / 14 / 16 / 18 / 20 / 24 / 28 / 32 / 36 / 48；新增角色 body-compact（13/20）、title-module（20/28）、title-large（28/36）、display（36/44）、display-large（48/56）',
    why: '13 用于高密度表格（Arco 的 body-2 同为 13）；36、48 参照 Arco 的展示字号，最大到 48。标题行高沿用旧版规律「字号 + 8」。',
  },
  {
    title: '标题字重统一为 500（v2）',
    before: 'title-section / panel / page 与 metric 用 600',
    after: '统一为 500；600 保留在原始尺度中',
    why: 'Arco 组件内置的弹窗、卡片等标题是 500，自定义标题也用 500，同一页面不会出现两种粗细；苹方 500 也更轻盈。',
  },
  {
    title: '补上默认字体族',
    before: '旧版写「字体族由宿主产品配置」，规范里没有具体值',
    after: 'sans：-apple-system、苹方、微软雅黑等中文优先的系统字体栈；mono：SF Mono、Menlo、Consolas 等',
    why: '没有默认值时，每个项目各写一套，中英文混排效果不一致。用系统字体，不加载网络字体，首屏不受影响；产品要换品牌字体时整体替换即可。',
  },
  {
    title: 'code 角色指定等宽字体',
    before: 'code 只有 14 / 22 / 400，和 body 完全一样',
    after: 'code 使用 mono 字体族',
    why: '代码、ID、日志用等宽字体，字符对齐、0 和 O 好区分。',
  },
  {
    title: 'metric 角色开启数字等宽',
    before: '指标数字使用比例数字',
    after: 'metric 开启 tabular-nums（每个数字等宽）',
    why: '数字刷新或上下排列时不会左右跳动，B 端看板和表格常用。',
  },
];

export const typographyOpenQuestions: string[] = [
  'Arco 组件内部有 35 个组件写死了字重 500（弹窗 / 抽屉 / 卡片标题、表格表头、标签页与菜单选中态等），在 Windows 上仍显示为常规体。规范已改用 600，但 Arco 编译好的 CSS 不受规范控制；如需修正，可在 Arco 套件里用 @font-face 给系统字体起别名，或逐个覆盖组件样式，都需要在 Windows 上实测。',
  'Arco 的字号是编译进 CSS 的 Less 变量，不是 CSS 变量。当前尺度已包含 Arco 的全部常用字号（12 / 13 / 14 / 16 / 20 / 24 / 36 / 48），标题字重也一致，所以无需翻译。以后如果改字号，Arco 套件要在构建时用 Less 变量覆盖。',
];

/** 主流方案的字体数据（取自各方案官方包：arco global.less / default.less、antd seed + genFontSizes、Semi variables.scss） */
export interface TypeSystem {
  name: string;
  source: string;
  sizes: number[];
  /** 正文 14px 对应的行高（px）；null = 官方包里没查到 */
  bodyLineHeight: number | null;
  headingWeight: number;
  family: string;
}

export const typeSystems: TypeSystem[] = [
  {
    name: 'Arco Design',
    source: '@arco-design/web-react global.less / default.less',
    sizes: [12, 13, 14, 16, 20, 24, 36, 48, 56],
    bodyLineHeight: 22,
    headingWeight: 500,
    family: 'Inter, -apple-system, BlinkMacSystemFont, PingFang SC, Hiragino Sans GB, noto sans, Microsoft YaHei, …',
  },
  {
    name: 'Ant Design 5',
    source: 'antd seed fontSize 14 + genFontSizes（以 e^(i/5) 递增并取偶数）',
    sizes: [12, 14, 16, 20, 24, 30, 38, 46, 56, 68],
    bodyLineHeight: 22,
    headingWeight: 600,
    family: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, 'Noto Sans', …",
  },
  {
    name: 'Semi Design',
    source: '@douyinfe/semi-theme-default variables.scss',
    sizes: [12, 14, 16, 18, 20, 24, 28, 32],
    bodyLineHeight: null,
    headingWeight: 600,
    family: 'Inter, -apple-system, BlinkMacSystemFont, PingFang SC, Hiragino Sans GB, Microsoft YaHei, …',
  },
];
