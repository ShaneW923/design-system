/**
 * 组件规格 → Arco 覆盖样式
 *
 * 大部分颜色已经通过「Arco 变量 → 语义色」自动对上（见 arco.ts），
 * 这里只处理组件库写法与规格不一致的地方：
 *   - 大号控件圆角 6（组件库所有档位共用一个圆角变量）
 *   - 输入类：聚焦 / 错误 / 警告边框、占位符（扫描 arco.css 自动替换）
 *   - 多选框 / 单选框：未选中边框
 *   - 虚线按钮边框
 *   - 标签：13 种组件库颜色 → 10 个规范强调色
 *   - 线框 / 文字按钮文字改用 text.link 系列（v2）
 *   - 选择器、日期选择器的文字距外沿与输入框对齐（v2）
 *   - 字重：标题类 500 → 600，正文加粗 600，统计数值用数字字体栈（v2）
 *   - 开关圆点 fill.knob（v2）
 *   - 表格：三档密度、表头 / 分割线 / 文字接语义色（扫描 arco.css）、勾选行、斑马纹悬停、排序列
 */
import {
  buttonSpec,
  checkboxSpec,
  controlRadius,
  controlSizeOrder,
  fieldSpec,
  switchSpec,
  radiusVar,
  semanticVar,
  tagColorAlias,
  tagSpec,
  tableDensities,
  tableSpec,
  paginationSpec,
  type ColorValue,
  type TableDensity,
} from '@ds/spec';

function color(v: ColorValue | undefined): string | undefined {
  if (v === undefined) return undefined;
  if (v === 'transparent') return 'transparent';
  if (typeof v === 'object') return `var(--${v.arco})`;
  return `var(${semanticVar(v)})`;
}

function rule(selector: string | string[], decls: Record<string, string | undefined>): string {
  const sel = Array.isArray(selector) ? selector.join(',\n') : selector;
  const body = Object.entries(decls)
    .filter(([, v]) => v !== undefined)
    .map(([k, v]) => `  ${k}: ${v};`)
    .join('\n');
  return `${sel} {\n${body}\n}`;
}

const norm = (v: string) => v.trim().replace(/\s+/g, ' ');

/** 大号控件圆角 */
function largeRadius(): string {
  const r = `var(${radiusVar(controlRadius.large)})`;
  return [
    '/* 大号控件圆角（圆角规范：大号控件 6） */',
    rule(
      [
        '.arco-btn-size-large:not(.arco-btn-shape-circle):not(.arco-btn-shape-round)',
        '.arco-input-inner-wrapper.arco-input-inner-wrapper-large',
        '.arco-input.arco-input-size-large',
        '.arco-textarea-wrapper.arco-input-size-large, .arco-textarea.arco-input-size-large',
        '.arco-select-size-large .arco-select-view',
        '.arco-picker-size-large',
        '.arco-input-tag-size-large .arco-input-tag-view',
        '.arco-cascader-size-large .arco-cascader-view',
        '.arco-tree-select-size-large .arco-tree-select-view',
      ],
      { 'border-radius': r },
    ),
    // 输入框组合（前后置标签）：只圆外侧两角
    rule('.arco-input-group-wrapper-large .arco-input-group > :first-child', {
      'border-top-left-radius': r,
      'border-bottom-left-radius': r,
    }),
    rule('.arco-input-group-wrapper-large .arco-input-group > :last-child', {
      'border-top-right-radius': r,
      'border-bottom-right-radius': r,
    }),
  ].join('\n');
}

/** 虚线按钮：边框取规格里的 border.* */
function dashedButton(): string {
  const s = buttonSpec.variants.find((v) => v.key === 'dashed')!.states;
  const base = '.arco-btn-dashed:not(.arco-btn-disabled):not(.arco-btn-loading)';
  return [
    '/* 虚线按钮边框 */',
    rule('.arco-btn-dashed:not(.arco-btn-disabled)', { 'border-color': color(s.default.border) }),
    rule(`${base}:hover`, { 'border-color': color(s.hover.border) }),
    rule(`${base}:active`, { 'border-color': color(s.active.border) }),
    rule('.arco-btn-dashed.arco-btn-disabled', { 'border-color': color(s.disabled.border) }),
  ].join('\n');
}

/** 线框 / 文字按钮：文字（线框连同边框）取规格里的 text.link 系列 */
function linkButtons(): string {
  const out = ['/* 线框 / 文字按钮：text.link 系列（暗色下更亮） */'];
  for (const key of ['outline', 'text'] as const) {
    const s = buttonSpec.variants.find((v) => v.key === key)!.states;
    const base = `.arco-btn-${key}:not(.arco-btn-disabled)`;
    const live = `${base}:not(.arco-btn-loading)`;
    const decl = (st: typeof s.default) => ({
      color: color(st.text),
      ...(key === 'outline' ? { 'border-color': color(st.border) } : {}),
    });
    out.push(rule(base, decl(s.default)));
    out.push(rule(`${live}:hover`, decl(s.hover)));
    out.push(rule(`${live}:active`, decl(s.active)));
  }
  return out.join('\n');
}

/** 选择器、日期选择器：文字距外沿与输入框一致（规格值 − 1px 边框） */
function fieldInset(): string {
  const out = ['/* 选择器、日期选择器的文字距外沿与输入框对齐 */'];
  for (const size of controlSizeOrder) {
    const inset = fieldSpec.sizes.find((r) => r.size === size)!.values.paddingX as number;
    const pad = inset - 1;
    out.push(rule(`.arco-select-size-${size}.arco-select-single .arco-select-view`, { 'padding-left': `${pad}px`, 'padding-right': `${pad}px` }));
    // 日期选择器：外框左 4px 固定，里面的输入框补足；右侧到图标同样按档位
    out.push(rule(`.arco-picker-size-${size}:not(.arco-picker-rtl) input`, { 'padding-left': `${pad - 4}px` }));
    out.push(rule(`.arco-picker-size-${size}:not(.arco-picker-rtl)`, { 'padding-right': `${pad}px` }));
  }
  return out.join('\n');
}

/**
 * 字重（字体规范 v8）：标题类 500 → 600，Windows 上也能看出是标题；
 * 非标题的强调（标签、选中项、表头等）保留组件库的 500：Mac 更精致，Windows 退回常规体。
 */
function fontWeights(): string {
  const titles = [
    '.arco-alert-title',
    '.arco-card-header-title',
    '.arco-card-meta-title',
    '.arco-descriptions-title',
    '.arco-drawer-header-title',
    '.arco-modal-title',
    '.arco-image-caption-title',
    '.arco-list-header',
    '.arco-list-item-meta-title',
    '.arco-notification-title',
    '.arco-popconfirm-has-content .arco-popconfirm-title',
    '.arco-popover-title',
    '.arco-result-title',
    '.arco-transfer-view-header',
    ...[1, 2, 3, 4, 5, 6].flatMap((n) => [`h${n}.arco-typography`, `.arco-typography-h${n}`]),
  ];
  return [
    '/* 字重：标题类 500 → 600 */',
    rule(titles, { 'font-weight': 'var(--ds-font-weight-semibold)' }),
    '/* 正文加粗 600（与 .ds-text-strong 一致） */',
    rule(['.arco-typography b', '.arco-typography strong'], { 'font-weight': 'var(--ds-font-weight-semibold)' }),
    '/* 统计数值：保持 500，改用数字字体栈（Mac 与 Windows 11 都有真正的 500） */',
    rule('.arco-statistic-content .arco-statistic-value', { 'font-family': 'var(--ds-font-family-numeric)' }),
  ].join('\n');
}

/** 多选框 / 单选框：禁用、悬停光圈、单选白点（按参考样式，组件规格 v3） */
function choiceStates(): string {
  const unchecked = checkboxSpec.variants.find((v) => v.key === 'unchecked')!.states;
  const checked = checkboxSpec.variants.find((v) => v.key === 'checked')!.states.disabled;
  const radioDot = checkboxSpec.sizes.find((r) => r.size === 'radio')!.values.dot as number;
  const halo = `var(${semanticVar('fill.tertiary')})`;
  return [
    '/* 未选禁用：更浅的底色 */',
    rule(['.arco-checkbox-disabled .arco-checkbox-mask', '.arco-radio-disabled .arco-radio-mask::after'], {
      'background-color': color(unchecked.disabled.background),
    }),
    '/* 选中禁用：浅品牌色底 + 白勾 / 白点 */',
    rule(
      [
        '.arco-checkbox-disabled.arco-checkbox-checked .arco-checkbox-mask',
        '.arco-checkbox-disabled.arco-checkbox-checked:hover .arco-checkbox-mask',
        '.arco-checkbox-disabled.arco-checkbox-indeterminate .arco-checkbox-mask',
        '.arco-checkbox-disabled.arco-checkbox-indeterminate:hover .arco-checkbox-mask',
        '.arco-radio-checked.arco-radio-disabled .arco-radio-mask',
        '.arco-radio-checked.arco-radio-disabled:hover .arco-radio-mask',
      ],
      { 'background-color': color(checked.background), 'border-color': color(checked.border) },
    ),
    rule('.arco-checkbox-disabled .arco-checkbox-mask-icon', { color: color(checked.icon) }),
    rule(['.arco-checkbox-disabled.arco-checkbox-indeterminate .arco-checkbox-mask::after', '.arco-radio-checked.arco-radio-disabled .arco-radio-mask::after'], {
      'background-color': color(checked.icon),
    }),
    '/* 悬停光圈 */',
    rule(['.arco-checkbox:hover .arco-checkbox-icon-hover::before', '.arco-radio:hover .arco-radio-icon-hover::before'], { 'background-color': halo }),
    `/* 单选选中白点 ${radioDot}px（内圈 10px 缩放） */`,
    rule('.arco-radio-checked .arco-radio-mask::after', { transform: `scale(${radioDot / 10})` }),
  ].join('\n');
}

/** 开关禁用：正常颜色 + 整体不透明度 */
function switchDisabled(): string {
  const off = switchSpec.variants.find((v) => v.key === 'off')!.states.disabled;
  const on = switchSpec.variants.find((v) => v.key === 'on')!.states.disabled;
  return [
    '/* 开关禁用 */',
    rule('.arco-switch[disabled]', { 'background-color': color(off.background), opacity: String(off.opacity) }),
    rule('.arco-switch[disabled].arco-switch-checked', { 'background-color': color(on.background) }),
    rule('.arco-switch-type-line[disabled]', { 'background-color': 'transparent' }),
    rule('.arco-switch-type-line[disabled]::after', { 'background-color': color(off.background) }),
    rule('.arco-switch-type-line[disabled].arco-switch-checked::after', { 'background-color': color(on.background) }),
  ].join('\n');
}

/** 开关圆点 */
function switchKnob(): string {
  const knob = color(switchSpec.variants[0].states.default.icon);
  return ['/* 开关圆点 */', rule(['.arco-switch-dot', '.arco-switch-type-line .arco-switch-dot'], { 'background-color': knob })].join('\n');
}

/**
 * 输入类：扫描 arco.css，把输入类控件里的
 *   border-color: rgb(var(--primary-6))  → border.focus
 *   border-color: rgb(var(--danger-6))   → border.error
 *   border-color: rgb(var(--warning-6))  → border.warning
 *   ::placeholder 的 color: var(--color-text-3) → text.placeholder
 */
function fieldStates(arcoCss: string): string {
  const prefixes = ['input', 'textarea', 'select', 'picker', 'input-number', 'input-tag', 'cascader', 'tree-select', 'mentions', 'auto-complete'];
  const isField = (sel: string) =>
    sel.split(',').every((s) => prefixes.some((p) => new RegExp(`^\\.arco-${p}(?![\\w-]*-(popup|dropdown|option|panel|list))`).test(s.trim())));
  const borderMap: Record<string, string> = {
    'rgb(var(--primary-6))': semanticVar('border.focus'),
    'rgb(var(--danger-6))': semanticVar('border.error'),
    'rgb(var(--warning-6))': semanticVar('border.warning'),
  };
  const out: string[] = [];
  for (const m of arcoCss.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const selector = norm(m[1]);
    if (selector.startsWith('@') || !isField(selector)) continue;
    const decls: Record<string, string> = {};
    for (const d of m[2].matchAll(/(border-color|color)\s*:\s*([^;]+);/g)) {
      const prop = d[1];
      const value = norm(d[2]);
      if (prop === 'border-color' && borderMap[value]) decls['border-color'] = `var(${borderMap[value]})`;
      if (prop === 'color' && value === 'var(--color-text-3)' && selector.includes('placeholder')) {
        decls.color = `var(${semanticVar('text.placeholder')})`;
      }
    }
    if (Object.keys(decls).length) out.push(rule(selector, decls));
  }
  return `/* 输入类：聚焦 / 错误 / 警告边框、占位符（自动扫描 arco.css，共 ${out.length} 条） */\n${out.join('\n')}`;
}

/** 多选框 / 单选框：未选中边框 border.medium，悬停 border.strong */
function choiceBorders(): string {
  const medium = `var(${semanticVar('border.medium')})`;
  const strong = `var(${semanticVar('border.strong')})`;
  return [
    '/* 多选框 / 单选框边框 */',
    rule(['.arco-checkbox-mask', '.arco-radio-mask'], { 'border-color': medium }),
    rule(['.arco-checkbox:hover .arco-checkbox-mask', '.arco-radio:hover .arco-radio-mask'], { 'border-color': strong }),
    rule(
      [
        '.arco-checkbox-disabled .arco-checkbox-mask',
        '.arco-checkbox.arco-checkbox-disabled:hover .arco-checkbox-mask',
        '.arco-radio-disabled .arco-radio-mask',
        '.arco-radio-disabled:hover .arco-radio-mask',
      ],
      { 'border-color': medium },
    ),
  ].join('\n');
}

/**
 * 标签颜色。选择器前加 `html body` 并重复 .arco-tag，
 * 优先级高过组件库暗色模式的 body[arco-theme='dark'] .arco-tag-checked.arco-tag-* 规则。
 */
function tagColors(): string {
  const d = tagSpec.variants.find((v) => v.key === 'default')!.states;
  const out = [
    '/* 标签：默认（不设颜色）。组件库暗色下把文字改成 90% 白，这里改回规格 */',
    rule('html body .arco-tag.arco-tag-checked', { color: color(d.light.text), 'background-color': color(d.light.background) }),
    '/* 标签：组件库颜色 → 规范强调色 */',
  ];
  for (const [arcoColor, accentKey] of Object.entries(tagColorAlias)) {
    const s = tagSpec.variants.find((v) => v.key === accentKey)!.states;
    const base = `html body .arco-tag.arco-tag-checked.arco-tag-${arcoColor}`;
    out.push(rule(base, { color: color(s.light.text), 'background-color': color(s.light.background) }));
    out.push(rule([`${base}.arco-tag-bordered`, `${base}.arco-tag-bordered:hover`], { 'border-color': color(s.bordered.border) }));
    out.push(
      rule([`${base} .arco-tag-icon`, `${base} .arco-tag-close-icon`, `${base} .arco-tag-loading-icon`], {
        color: color(s.light.text),
      }),
    );
    out.push(rule(`${base} .arco-icon-hover.arco-tag-icon-hover:hover::before`, { 'background-color': color(s.bordered.border) }));
  }
  // 上面的默认标签灰底会盖掉组件库「输入框里的标签」规则，导致标签和填充式输入框同色。
  // 按组件库原逻辑恢复：平时白底（与灰色输入框区分），聚焦时输入框变白、标签改灰底，禁用灰底。
  const inTag = 'html body .arco-input-tag .arco-tag.arco-tag-checked.arco-input-tag-tag';
  out.push(
    '/* 输入框里的标签（标签输入、多选选择器等）：与输入框底色区分 */',
    rule(inTag, { 'background-color': `var(${semanticVar('background.primary')})` }),
    // 聚焦：灰底、不要边框（边框透明，保留宽度不跳动）
    rule(`html body .arco-input-tag.arco-input-tag-focus .arco-tag.arco-tag-checked.arco-input-tag-tag`, {
      'background-color': `var(${semanticVar('fill.secondary')})`,
      'border-color': 'transparent',
    }),
    rule(`html body .arco-input-tag.arco-input-tag-disabled .arco-tag.arco-tag-checked.arco-input-tag-tag`, {
      'background-color': `var(${semanticVar('fill.secondary')})`,
    }),
  );
  return out.join('\n');
}

/**
 * 表格颜色：扫描 arco.css 里 .arco-table 的规则，把组件库自己的灰换成语义色。
 *   背景 neutral-2 → fill.secondary（表头、表尾），neutral-3 → fill.secondary-hover，neutral-4 → fill.secondary-active
 *   边框里的 neutral-3 → border.medium；文字 gray-10 → text.strong
 */
function tableColors(arcoCss: string): string {
  const bgMap: Record<string, string> = {
    'var(--color-neutral-2)': semanticVar('fill.secondary'),
    'var(--color-neutral-3)': semanticVar('fill.secondary-hover'),
    'var(--color-neutral-4)': semanticVar('fill.secondary-active'),
  };
  const out: string[] = [];
  for (const m of arcoCss.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const selector = norm(m[1]);
    if (selector.startsWith('@') || !selector.includes('.arco-table') || selector.includes('arco-table-filters-popup')) continue;
    const decls: Record<string, string> = {};
    for (const d of m[2].matchAll(/([\w-]+)\s*:\s*([^;]+);/g)) {
      const prop = d[1];
      const value = norm(d[2]);
      if (prop === 'background-color' && bgMap[value]) decls[prop] = `var(${bgMap[value]})`;
      else if (prop.startsWith('border') && value.includes('var(--color-neutral-3)'))
        decls[prop] = value.replace('var(--color-neutral-3)', `var(${semanticVar('border.medium')})`);
      else if (prop === 'color' && value === 'rgb(var(--gray-10))') decls[prop] = `var(${semanticVar('text.strong')})`;
    }
    if (Object.keys(decls).length) out.push(rule(selector, decls));
  }
  return `/* 表格颜色（自动扫描 arco.css，共 ${out.length} 条） */\n${out.join('\n')}`;
}

/**
 * 表格密度：紧凑 / 适中 / 宽松。
 * 组件库 size：small、mini → 紧凑；default、middle → 适中；套件 density="loose" 加 .ds-table-loose → 宽松。
 * 行高含 1px 分割线，上下内边距 = (行高 - 1 - 文字行高) / 2。
 */
function tableDensity(): string {
  const roots: Record<TableDensity, string[]> = {
    compact: ['.arco-table-size-small', '.arco-table-size-mini'],
    default: ['.arco-table-size-default', '.arco-table-size-middle'],
    loose: ['.arco-table.ds-table-loose'],
  };
  const out: string[] = [];
  for (const [key, d] of Object.entries(tableDensities) as [TableDensity, (typeof tableDensities)[TableDensity]][]) {
    const py = (d.rowHeight - 1 - d.lineHeight) / 2;
    const pad = `${py}px ${d.paddingX}px`;
    const fontSize = key === 'compact' ? 13 : 14;
    const sel = (inner: string) => roots[key].map((r) => `${r} ${inner}`);
    out.push(`/* ${d.label}：行高 ${d.rowHeight}，左右 ${d.paddingX}，${d.textRole} */`);
    out.push(rule(sel('.arco-table-td:not(.arco-table-operation)'), { padding: pad }));
    out.push(rule([...sel('.arco-table-td'), ...sel('.arco-table-th')], { 'font-size': `${fontSize}px`, 'line-height': `${d.lineHeight}px` }));
    out.push(
      rule(
        [
          ...sel('.arco-table-th-item'),
          ...sel('.arco-table-col-has-sorter .arco-table-cell-with-sorter'),
          ...sel('.arco-table-footer'),
          ...sel('.arco-table-expand-fixed-row'),
          ...sel('.arco-table-editable-row .arco-table-cell-wrap-value'),
        ],
        { padding: pad },
      ),
    );
    out.push(rule(sel('.arco-table-col-has-sorter'), { padding: '0' }));
    out.push(
      rule([...sel('.arco-table-th-item.arco-table-col-has-filter'), ...sel('.arco-table-col-has-sorter.arco-table-col-has-filter .arco-table-cell-with-sorter')], {
        'padding-right': '28px',
      }),
    );
  }
  return out.join('\n');
}

/**
 * 表格行状态：勾选行浅品牌色、斑马纹行悬停加深、排序列不改底色。
 * 固定列（sticky）必须不透明，否则滚动内容会透出来：语义色多为透明色，
 * 所以固定列用「background.primary 底色 + 一层同色渐变」叠出与普通单元格相同的颜色。
 */
function tableStates(): string {
  const v = (k: string) => tableSpec.variants.find((x) => x.key === k)!.states;
  const notFixed = ':not(.arco-table-col-fixed-left):not(.arco-table-col-fixed-right)';
  const fixed = (prefix: string, cell = '.arco-table-td') => [`${prefix} ${cell}.arco-table-col-fixed-left`, `${prefix} ${cell}.arco-table-col-fixed-right`];
  const fixedBefore = (prefix: string) => fixed(prefix).map((x) => `${x}::before`);
  const layer = (c: ColorValue | undefined) => ({
    'background-color': `var(${semanticVar('background.primary')})`,
    'background-image': `linear-gradient(${color(c)}, ${color(c)})`,
  });
  const checked = '.arco-table .arco-table-tr.arco-table-row-checked';
  const checkedHover = '.arco-table-hover .arco-table-tr.arco-table-row-checked:not(.arco-table-empty-row):hover';
  const stripe = 'html body .arco-table.arco-table-stripe .arco-table-tr:nth-child(even)';
  const stripeHover = '.arco-table-stripe.arco-table-hover .arco-table-tr:nth-child(even):not(.arco-table-empty-row):hover';
  return [
    // 固定列表头
    rule(['.arco-table-th.arco-table-col-fixed-left', '.arco-table-th.arco-table-col-fixed-right'], layer(v('header').default.background)),
    // 勾选行
    rule(`${checked} .arco-table-td${notFixed}`, { 'background-color': color(v('checked').default.background) }),
    rule(fixed(checked), layer(v('checked').default.background)),
    rule(`${checkedHover} .arco-table-td${notFixed}`, { 'background-color': color(v('checked').hover.background) }),
    rule(fixed(checkedHover), layer(v('checked').hover.background)),
    rule(fixedBefore(checkedHover), { 'background-color': 'transparent' }),
    // 斑马纹（暗色下组件库用 bg-3，统一为 fill.tertiary）
    rule(`${stripe} .arco-table-td${notFixed}`, { 'background-color': color(v('stripe').default.background) }),
    rule(fixed(stripe), layer(v('stripe').default.background)),
    rule(`${stripeHover} .arco-table-td${notFixed}`, { 'background-color': color(v('stripe').hover.background) }),
    rule(fixed(stripeHover), layer(v('stripe').hover.background)),
    rule(fixedBefore(stripeHover), { 'background-color': 'transparent' }),
    // 单元格里的标签、头像、按钮等组件：垂直居中，且不撑高行（高度固定为一行文字，超出部分落在上下内边距里）
    rule('.arco-table-td .arco-table-cell-wrap-value:has(> *)', { display: 'inline-flex', 'align-items': 'center', 'vertical-align': 'top', height: '1lh' }),
    rule('.arco-table-td .arco-table-cell-wrap-value .arco-space-item', { display: 'flex', 'align-items': 'center' }),
    // 排序列：表头与其他表头相同，内容列不改底色
    rule('.arco-table-th.arco-table-col-sorted', { 'background-color': color(v('header').default.background) }),
    rule('.arco-table-td.arco-table-col-sorted', { 'background-color': 'var(--color-bg-2)' }),
  ].join('\n');
}

/** 分页：当前页 fill.selected + text.selected；表格下方间距 16，总条数在最左 */
function pagination(): string {
  const cur = paginationSpec.variants.find((v) => v.key === 'current')!.states.default;
  const mt = paginationSpec.sizes[0].values.marginTop;
  return [
    rule('.arco-pagination-item.arco-pagination-item-active', { 'background-color': color(cur.background), color: color(cur.text) }),
    rule('.arco-table-pagination .arco-pagination', { flex: '1', 'margin-top': `${mt}px` }),
    rule('.arco-table-pagination-top .arco-pagination', { 'margin-top': '0' }),
    rule('.arco-table-pagination .arco-pagination-total-text', { 'margin-right': 'auto' }),
  ].join('\n');
}

/**
 * 漏接语义色的全局修正（扫描 arco.css 里所有 .arco- 规则；总览时发现）：
 *   边框里的组件库灰 neutral-3 → border.medium（亮色数值相同，暗色改为与其他边框一致的透明白）
 *   分隔线（::before / ::after / tail）的 neutral-3 底色 → border.medium
 *   文字色 var(--color-white)（暗色为 90% 白）→ text.on-solid（实底上的文字：步骤条、头像、徽标等）
 */
function grayScan(arcoCss: string): string {
  const out: string[] = [];
  for (const m of arcoCss.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const selector = norm(m[1]);
    if (selector.startsWith('@') || !selector.includes('.arco-')) continue;
    // 表格已由 tableColors 处理
    if (selector.includes('.arco-table')) continue;
    const decls: Record<string, string> = {};
    for (const d of m[2].matchAll(/([\w-]+)\s*:\s*([^;]+);/g)) {
      const prop = d[1];
      const value = norm(d[2]);
      if (prop.startsWith('border') && !prop.includes('radius') && value.includes('var(--color-neutral-3)'))
        decls[prop] = value.replace('var(--color-neutral-3)', `var(${semanticVar('border.medium')})`);
      else if (prop === 'background-color' && value === 'var(--color-neutral-3)' && /tail|::before|::after/.test(selector))
        decls[prop] = `var(${semanticVar('border.medium')})`;
      else if (prop === 'color' && value === 'var(--color-white)') decls[prop] = `var(${semanticVar('text.on-solid')})`;
    }
    if (Object.keys(decls).length) out.push(rule(selector, decls));
  }
  return `/* 漏接语义色的全局修正（自动扫描 arco.css，共 ${out.length} 条） */\n${out.join('\n')}`;
}

/** 总览例外：菜单选中项、文字提示文字、空状态、描述列表间距、文本标记 */
function overviewFixes(): string {
  return [
    // 菜单选中项：浅品牌底 + 选中文字（与表格勾选行、分页当前页同一个选中色）
    rule('.arco-menu-light .arco-menu-item.arco-menu-selected', { 'background-color': color('fill.selected'), color: color('text.selected') }),
    rule('.arco-menu-light .arco-menu-item.arco-menu-selected:hover', { 'background-color': color('fill.selected-hover') }),
    rule('.arco-menu-light .arco-menu-item.arco-menu-selected .arco-icon', { color: color('icon.selected') }),
    // 危险文字 / 线框按钮：文字改用 text.error（组件库亮暗都用 red/06，暗色对比度只有 4.02）
    rule(
      [
        '.arco-btn-text.arco-btn-status-danger:not(.arco-btn-disabled)',
        '.arco-btn-text.arco-btn-status-danger:not(.arco-btn-disabled):not(.arco-btn-loading):hover',
        '.arco-btn-text.arco-btn-status-danger:not(.arco-btn-disabled):not(.arco-btn-loading):active',
      ],
      { color: color('text.error') },
    ),
    rule('.arco-btn-outline.arco-btn-status-danger:not(.arco-btn-disabled)', { color: color('text.error'), 'border-color': color('text.error') }),
    // 胶囊式标签页靠左（组件库默认靠右）：用于表格上方的状态筛选、视图切换
    rule('.arco-tabs-header-nav-capsule .arco-tabs-header-wrapper', { 'justify-content': 'flex-start' }),
    // 标签页选中文字：text.selected（组件库亮暗都用 brand/06，暗色底上对比度不足）
    rule(['.arco-tabs-header-title-active', '.arco-tabs-header-title-active:hover'], { color: color('text.selected') }),
    // 按钮式单选的组底色：组件库给每个按钮的 ::after 各画一块灰底并互相重叠 3px，
    // 我们的 fill.secondary 是半透明的，重叠处会多出深色缝；改为整组画一块底色
    rule('.arco-radio-group-type-button', {
      'background-color': color('fill.secondary'),
      'border-radius': 'var(--border-radius-small)',
    }),
    rule('.arco-radio-button::after', { 'background-color': 'transparent' }),
    // 胶囊标签页、按钮式单选的选中项：选中块已是浮起的底色，文字用 text.strong + 500
    //（暗色选中块是浅灰底，蓝字对比度只有约 3）
    rule(
      [
        '.arco-tabs-header-nav-capsule .arco-tabs-header-title-active',
        '.arco-tabs-header-nav-capsule .arco-tabs-header-title-active:hover',
        '.arco-radio-button.arco-radio-checked',
      ],
      { color: color('text.strong') },
    ),
    // 徽标状态点：接语义图标色（组件库用原始色板，暗色不切换）
    rule('.arco-badge-status-default', { 'background-color': color('icon.medium') }),
    rule('.arco-badge-status-processing', { 'background-color': color('icon.info') }),
    rule('.arco-badge-status-success', { 'background-color': color('icon.success') }),
    rule('.arco-badge-status-warning', { 'background-color': color('icon.warning') }),
    rule('.arco-badge-status-error', { 'background-color': color('icon.error') }),
    // 文字提示：反色浮层上的文字
    rule('.arco-tooltip-content', { color: color('text.inverse') }),
    // 弹窗、抽屉标题：title-xsmall（16 / 24），左对齐（字体规范 v9）；确认弹窗的按钮随之靠右
    rule(['.arco-modal-header .arco-modal-title', '.arco-modal-simple .arco-modal-title'], { 'text-align': 'left', 'justify-content': 'flex-start' }),
    rule(['.arco-modal-title', '.arco-drawer-header-title'], { 'font-size': '16px', 'line-height': '24px' }),
    rule('.arco-modal-simple .arco-modal-footer', { 'text-align': 'right' }),
    // 页头标题：title-large（24 / 32）
    rule('.arco-page-header-title', { 'font-size': '24px', 'line-height': '32px' }),
    // 表单校验文字：错误 text.error、警告 text.warning（输入类规格 · 错误信息写在控件下方）
    rule('.arco-form-message', { color: color('text.error') }),
    rule(['.arco-form-item-status-warning .arco-form-message-help', '.arco-form-item-status-warning .arco-form-message-help .arco-form-message-help-warning'], { color: color('text.warning') }),
    // 日历星期栏：组件库写死 #7d7d7f
    rule(['.arco-calendar-week-list-item', '.arco-calendar-month-cell .arco-calendar-week-list-item'], { color: color('text.weak') }),
    // 伸缩框拖动条
    rule('.arco-resizebox-trigger-icon-wrapper', { 'background-color': color('border.medium') }),
    // 空状态
    rule('.arco-empty .arco-empty-wrapper', { color: color('icon.weak') }),
    rule('.arco-empty .arco-empty-description', { color: color('text.weak') }),
    // 描述列表（无边框）：标签与内容间距 16，各项之间 24
    rule('.arco-descriptions:not(.arco-descriptions-border) .arco-descriptions-item-label', { 'padding-right': '16px' }),
    rule('.arco-descriptions:not(.arco-descriptions-border) .arco-descriptions-item-value', { 'padding-right': '24px' }),
    // 上传按钮：组件库写死为主要按钮，改成次要按钮的颜色（一个区域只放一个主要按钮）
    ...(() => {
      const sec = buttonSpec.variants.find((x) => x.key === 'secondary')!.states;
      const b = '.arco-upload .arco-btn.arco-btn-primary.arco-upload-trigger-with-icon';
      const ok = ':not(.arco-btn-disabled):not(.arco-btn-loading)';
      return [
        rule(b, { 'background-color': color(sec.default.background), color: color(sec.default.text), 'border-color': 'transparent' }),
        rule(`${b}${ok}:hover`, { 'background-color': color(sec.hover.background), color: color(sec.hover.text), 'border-color': 'transparent' }),
        rule(`${b}${ok}:active`, { 'background-color': color(sec.active.background), color: color(sec.active.text), 'border-color': 'transparent' }),
        rule(`${b}.arco-btn-disabled`, { 'background-color': color(sec.disabled.background), color: color(sec.disabled.text), 'border-color': 'transparent' }),
      ];
    })(),
    // 文本标记：用标签规范里的黄色浅底
    rule('.arco-typography mark', { 'background-color': color('background.accent-yellow'), color: color('text.accent-yellow') }),
  ].join('\n');
}

export function componentsCss(arcoCss: string): string {
  return [
    '/* ===== 组件规格（packages/spec/src/components） ===== */',
    // 全局修正放最前面，后面各组件更具体的规则优先
    grayScan(arcoCss),
    largeRadius(),
    dashedButton(),
    linkButtons(),
    fieldStates(arcoCss),
    fieldInset(),
    choiceBorders(),
    tagColors(),
    fontWeights(),
    switchKnob(),
    choiceStates(),
    switchDisabled(),
    tableColors(arcoCss),
    tableDensity(),
    tableStates(),
    pagination(),
    overviewFixes(),
  ].join('\n\n');
}
