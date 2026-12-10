/**
 * 相对旧版「AI Agent Design Tokens」颜色体系的改动记录。
 * Playground 的「优化说明」页读取这里。
 */
export interface ColorChange {
  title: string;
  before: string;
  after: string;
  why: string;
}

export const colorChanges: ColorChange[] = [
  {
    title: '新增图表顺序色（v12）',
    before: '图表只有分类色，不能表达同一指标的连续强度。',
    after: '新增 chart.sequential-1～6；亮色 brand 1/2/3/4/6/8，暗色 10/9/8/6/4/2。',
    why: '热力图需要浅到深的有序色阶；暗色以越亮表达越多，同时保留数值与数据表。',
  },
  {
    title: '文字提示等反色浮层在暗色下保持深底（v11）',
    before: 'background.inverse 暗色为 grayblue/02（浅底），配深字；组件库暗色文字提示另用写死的 #373739，没接语义色',
    after: 'background.inverse 暗色改为 grayblue/09（比卡片亮一档的深灰），text.inverse / icon.inverse 暗色改为 grayblue/02；文字提示接到这组语义色',
    why: '按你的决定：暗色下也保持深底浅字（Arco、antd 的做法），浅底提示在暗色界面里太跳。',
  },
  {
    title: '新增 fill.checked-disabled（v10）',
    before: '多选框、单选框选中禁用借用灰色（fill.secondary），或按钮的 fill.primary-disabled（brand/03 #C2DAFF，白勾几乎看不见）',
    after: 'fill.checked-disabled：亮 brand/04 #9CC3FE，暗 brand/07 的 50%；配白色勾 / 圆点',
    why: '按你给的参考样式（Arco 官方默认：#94BFFF 配白勾），我们色板里最接近的是 brand/04。按钮禁用仍用更浅的 brand/03。',
  },
  {
    title: '状态浅底加深一档（v9）',
    before: 'fill.error / warning / success / info-weak 亮暗都用透明色 01 档（亮约 4%，暗 8%），悬停 02 档；亮色错误浅底 #FFF6F5 比 Arco（#FFECE8）、Semi（#FEF2ED）都浅，暗色下发灰发脏，错误和警告几乎分不出',
    after: '浅底：亮 02 档（错误 #FFE8E5）、暗 03 档（22%）；悬停：亮 03 档、暗 04 档（32%）。区块底色 background.* 不变',
    why: '按你看 Storybook 后的反馈。数值向 Arco 原值靠拢（亮 #FFECE8 / 悬停 #FDCDC5，暗 20% / 35%）。提示条、校验输入框、状态按钮悬停等用到这组颜色的地方一起变清楚。',
  },
  {
    title: '组件规格带来的语义色调整（v8）',
    before: 'fill.primary-disabled 是灰色（grayblue-alpha/03），但组件实际显示浅品牌色；线框 / 文字按钮借用 fill.primary 当文字色，暗色下对比度只有 3.03 / 2.05 / 1.45；开关圆点没有语义色',
    after: 'fill.primary-disabled 改为浅品牌色（亮 brand/03，暗 brand/07 的 50%）；新增 fill.error-disabled、text.on-solid-disabled（暗色 30% 白）、text.link-active（亮 brand/09，暗 brand/03）、fill.knob（亮 white，暗 grayblue/01）、fill.error-weak-hover / fill.warning-weak-hover（对应透明色 02 档，亮色数值不变）',
    why: '按你在组件规格讨论中的决定：主要按钮禁用保留品牌色相（跟随 Arco、TDesign）；线框 / 文字按钮改用 text.link 系列，暗色对比度提高到 6.56 / 9.12 / 11.56，亮色不变。',
  },
  {
    title: '黑色透明色改为带蓝调的墨色（v7）',
    before: 'black-alpha 以纯黑 #000000 为基色，叠在白底上是无色调的纯灰（遮罩 48% → #858585），和偏蓝的 grayblue 中性色不统一',
    after: '更名为 ink-alpha：亮色以 grayblue/10 #192027 为基色（遮罩 48% → #919497），暗色以同色相更深的 #020407 为基色；基色 black 也从 #000000 改为 #020407；white-alpha 与基色 white 保持纯白',
    why: '工具透明色也要跟随整套中性色的色相（Arco 的遮罩同样用自己的 gray-10 而不是纯黑）。暗色单独用更深的基色，是因为暗色页面底本身就是 grayblue/10，用它做遮罩会看不出来。',
  },
  {
    title: '新增青柠 / 青 / 品红色板（v6）',
    before: '6 个彩色色相（红、橙、金、绿、蓝、紫），绿–蓝之间空缺 115°、紫–红之间空缺 101°；Arco 13 色、Ant Design 12 色、Semi 16 色都覆盖了这几处',
    after: '新增 lime（127°）、cyan（195°）、magenta（352°），色相取自 Arco 同名色，明度曲线与现有色板一致；同步生成对应透明色、分类标签 token；图表分类色扩展到 8 色（新增品红 06、青柠 07）',
    why: '补齐分类标签和图表需要的颜色。青色不进入图表默认顺序：它和品红相邻时红绿色弱区分度只有 ΔE 6.1；8 色顺序用 dataviz 校验通过。不加橙红、靛蓝、粉紫、纯黄：与已有颜色过近或在白底上不可读。',
  },
  {
    title: '补齐第一优先级语义（v5）',
    before: '76 个语义色；text/inverse 同时承担「实底上的文字」和「反色背景上的文字」，暗色下按钮文字会变成深色；选中态只有底色；没有分类标签色和图表色',
    after: '109 个：新增 text / icon.on-solid（亮暗都为白色）、background.inverse；text / icon / border.selected；7 个色相的分类标签色（text / background / border.accent-*）；6 色图表分类色 chart.categorical-1～6',
    why: '对照 GitHub Primer、Atlassian、IBM Carbon 的语义层补齐 B 端常用场景。标签文字都在标签底上达到 4.5；黄 / 橙标签按主流规范的做法用文字色相区分（橙为红棕字、黄为金棕字 yellow/10，黄标签用 01 档浅底，对比度 4.56）；图表色用 dataviz 校验脚本选出档位与顺序，色盲区分度亮 / 暗 ΔE ≥ 12.5 / 11.4。',
  },
  {
    title: '状态色跟随国内主流 B 端设计系统（v4）',
    before: '成功 / 警告 / 危险实底用 07（#007B1A / #A95100 / #D11522，明度 L51～55），在 9 套主流方案里最深；v2 拉匀色阶时 green/06、orange/06 被压到 L61 / L63，图标也偏暗',
    after: 'green/06、orange/06 恢复为 #00B42A / #FF7D00，深色档依次后移；状态实底改用 06 / 07 / 08（默认 / 悬停 / 按下），状态文字改用 08（red 仍为 07）',
    why: '对比 9 套方案后，成功 / 警告 / 危险的亮度对齐国内主流 B 端设计系统（Arco、Ant Design、Semi、Element 的状态色明度在 L64～80）。面向 B 端企业，确定的对比度原则是：信息必须看得清，装饰性色块可以跟随主流亮度。因此成功 / 警告按钮白字对比度为 2.78 / 2.57、危险为 4.09，图标低于 3:1，均属有意取舍；正文、操作按钮（brand 07，5.4）和状态文字（08，约 5.4）保持 AA。若客户有无障碍要求，只需把 fill.success / fill.warning 改为 08 或改用深色文字。',
  },
  {
    title: '色阶明度拉匀（v2）',
    before: 'orange / green 的 06→07 明度落差 19 / 16；brand / red / purple 的 03→04 落差 12～14；grayblue 的 07→08 只差 6，08→09 差 13',
    after: '彩色 04/05/06 按 OKLCH 明度重排到约 81 / 72 / 63（green 为 80 / 71 / 61），grayblue 和 gray 的 08 调到 44；相邻档明度差都在 7～10',
    why: '过渡不均会让悬停、按下显得突兀，文字层级也不好区分。色相保持不变，01–03 与 07–10 原值不动，07 的白字对比度不受影响。附带效果：orange/06、green/06 对白底的对比度从 2.57、2.78 提到 3.72、3.51，警告和成功图标都达到了 3:1；text/medium 的对比度从 6.79 提到 7.78。',
  },
  {
    title: '状态实底改用 07 档（v4 起仅 info 保留，其余改为 06）',
    before: 'fill/error · success · warning · info 引用 06',
    after: '引用 07；悬停 08；按下 09（新增 *-active）',
    why: '06 上的白字对比度只有 red 4.09、green 2.78、orange 2.57，不达标。07 上都在 5.4 左右，和主要操作的规则保持一致。',
  },
  {
    title: '去掉 text/ultraweak，新增 text/placeholder',
    before: 'text/ultraweak 与 text/disabled 都是 grayblue/04（对比度 1.65）',
    after: 'text/placeholder = grayblue/06（3.4）；disabled 保持 04',
    why: '两个名字指向同一个值、职责重叠；而 1.65 用在非禁用文字上几乎看不清。',
  },
  {
    title: '弱图标从 05 提到 06',
    before: 'icon/weak = grayblue/05（2.40），icon/ultraweak = grayblue/04',
    after: 'icon/weak = grayblue/06（3.4），删除 icon/ultraweak',
    why: '有含义的图标需要 3:1（WCAG 1.4.11）。',
  },
  {
    title: '透明色板改为与实色一一对应（v3）',
    before: 'brandtsp / graybluetsp 是「一个基色 + 不同透明度」，叠在白底上和实色对不上（例如 graybluetsp 叠白底偏蓝，brandtsp 最深一档只接近 brand/02）；只有 brand 和 grayblue 两组',
    after: 'grayblue 01–10、brand / red / orange / green / yellow / purple 01–05 各有一套对应透明色，由实色自动推导：叠在白底上与同档实色完全一致；black-alpha / white-alpha 保留为工具色',
    why: '同一个浅底或边框，用实色还是透明色在白底上应该看不出区别，差别只体现在非白背景上。参考 Radix Colors：每个色阶都同时提供实色和透明版，亮暗各一套。06 以后的透明度已接近不透明，所以只做浅色档。',
  },
  {
    title: '明确实色与透明色的使用规则',
    before: '没有规定什么时候用透明色',
    after: '文字、图标、承载白字的实底一律用实色；浅底、悬停、选中、边框、标签、状态浅底用对应透明色',
    why: '透明的文字叠在不同背景上对比度会变，无法提前保证；浅底和边框用透明色，叠在灰底、选中行、彩色提示条、暗色模式里都能保持和背景的深浅关系。',
  },
  {
    title: '边框加深一档',
    before: 'border/weak · medium · strong 叠白底约为 #F7F8FA / #F4F6F8 / #E9EDF1，几乎看不见',
    after: 'weak · medium · strong 在白底上分别等于 grayblue/02 · 03 · 04',
    why: '改为对应透明色时顺带对齐到实色档位；常规输入框边框更清楚。',
  },
  {
    title: '新增暗色模式（草案）',
    before: '只有亮色',
    after: '每个语义色都补了暗色引用，不新增实色色板；文字用浅灰实色（v3 起不再用 white-alpha）',
    why: '文字用浅灰实色，填充和边框用透明色（暗色下以白色或 06 为基色），状态色改用更亮的 05。正文对比度都达到 4.5 以上，但暗色背景的具体色值还需要你在实际界面里校准。',
  },
  {
    title: 'gray 不进入语义层',
    before: 'gray 与 grayblue 同为中性色，明度几乎一致',
    after: 'gray 保留为原始色板，语义层只用 grayblue',
    why: '两套中性色并存时容易混用，导致同一界面灰度不统一。',
  },
];

/** 色阶调整前的旧值（只列改动过的色板），用于对比和回退 */
export const previousPalettes: Record<string, readonly string[]> = {
  brand: ['#F4F9FF', '#E3EEFF', '#C2DAFF', '#88B1EF', '#5B96F3', '#2E81FD', '#1B66D1', '#094CA9', '#04377E', '#022356'],
  grayblue: ['#F7F8FA', '#F2F3F5', '#E3E7EC', '#C5CAD0', '#A1A8B0', '#848C96', '#656E7A', '#535C67', '#323A44', '#192027'],
  red: ['#FFF6F5', '#FFE8E5', '#FFCDC7', '#F08F86', '#F06059', '#F5212D', '#D11522', '#A60014', '#7C000C', '#540005'],
  orange: ['#FFF7F2', '#FFE9DD', '#FBD0B6', '#F4B28B', '#F99759', '#FF7D00', '#A95100', '#833D00', '#612B00', '#411B00'],
  green: ['#EFFCEF', '#DDF3DC', '#BBE3BA', '#8ECC8E', '#5DBE60', '#00B42A', '#007B1A', '#005E11', '#00450A', '#002D04'],
  purple: ['#F8F8FF', '#EBECFF', '#D5D5FF', '#ADABF1', '#958EF5', '#8675FF', '#6857CF', '#5040A7', '#3A2E7D', '#251C55'],
  gray: ['#FAFAFA', '#F5F5F5', '#E7E7E7', '#C9C9C9', '#A7A7A7', '#8B8B8B', '#6D6D6D', '#5B5B5B', '#393939', '#1F1F1F'],
};

/** 暂未改动、需要你决定的问题 */
export const colorOpenQuestions: string[] = [
  '亮色提示条的警告底（橙 13%）和错误底（红 10%）看起来都偏粉，不太好区分（2026-11-27 总览时发现，暂不改）。',
  'border/strong 现在等于 grayblue/04，对白底对比度 1.65。B 端常见做法也是这样，但如果要满足输入框边界 3:1（WCAG 1.4.11），需要单独加一个 border/control（例如 grayblue/06）。',
  ];
