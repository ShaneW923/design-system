/**
 * spec → DESIGN.md 的自动生成部分
 *
 * 只生成「数值类」章节（视觉层、控件层）和与组件库无关的 token 文件：
 *   docs/design/foundations/visual.md 基础规范 · 视觉：颜色 / 字体 / 间距 / 圆角 / 阴影
 *   docs/design/components/*.md       组件规格：尺寸、状态颜色、规则、设计决策
 *   docs/design/tokens/tokens.css     与组件库无关的 CSS 变量（亮 :root，暗 [data-theme="dark"]）
 *   docs/design/tokens/tokens.json    同一份数据的 JSON，给其他技术栈 / 组件库做映射
 * 手写章节（DESIGN.md、foundations/README·behaviors·content、business/、adapt-your-library）不在这里生成，也不会被覆盖。
 *
 * 运行：pnpm tokens（会一起生成）或 pnpm design-md
 */
import { mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  semantic,
  semanticGroups,
  semanticVar,
  resolveSemantic,
  displayRef,
  textRoles,
  textRoleGroups,
  textModifiers,
  fontFamilies,
  fontWeights,
  spaceScale,
  spaceVar,
  spaceUsage,
  radiusScale,
  radiusVar,
  radiusUsage,
  RADIUS_FULL,
  shadowLevels,
  shadowValue,
  shadowVar,
  shadowUsage,
  scrollShadowValue,
  scrollShadowVar,
  controlSizes,
  controlSizeOrder,
  componentSpecs,
  followComponents,
  colorChanges,
  typographyChanges,
  spacingChanges,
  radiusChanges,
  shadowChanges,
  type ColorChange,
  type ColorValue,
  type ComponentSpec,
  type SemanticName,
  type ShadowLevel,
  type TextRoleName,
  type ThemeMode,
} from '@ds/spec';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = resolve(here, '../../../docs/design');

const GENERATED = '<!-- 自动生成，请勿手改。数据来自 packages/spec，修改后运行 pnpm tokens。 -->';

// —— 小工具 ——
const esc = (s: string | number) => String(s).replace(/\|/g, '\\|').replace(/\n/g, ' ');
function table(head: string[], rows: (string | number)[][]): string {
  return [
    `| ${head.join(' | ')} |`,
    `| ${head.map(() => '---').join(' | ')} |`,
    ...rows.map((r) => `| ${r.map(esc).join(' | ')} |`),
  ].join('\n');
}
const code = (s: string) => `\`${s}\``;

/** 设计决策：取 changes 里未被取代的条目，只保留「改成什么 + 为什么」 */
function decisions(changes: ColorChange[], limit = Infinity): string {
  const live = changes.filter((c) => !/已被.*取代/.test(c.title)).slice(0, limit);
  if (!live.length) return '';
  return live.map((c) => `- **${c.title}**：${c.after}。${c.why}`).join('\n');
}

function groupOf(name: string) {
  return name.split('.')[0];
}

// —— 基础规范 ——
function colorSection(): string {
  const out: string[] = ['## 颜色', ''];
  out.push(
    '组件和页面**只用语义色**（下表），不直接写原始色板（如 brand/07）或色值。',
    '每个语义色有亮 / 暗两个值，CSS 变量名不变，切换主题时自动换值。',
    '',
  );
  for (const g of semanticGroups) {
    const names = (Object.keys(semantic) as SemanticName[]).filter((n) => groupOf(n) === g.key);
    if (!names.length) continue;
    out.push(`### ${g.title}（${g.key}.*）`, '', g.note, '');
    out.push(
      table(
        ['语义色', 'CSS 变量', '亮色', '暗色', '用途'],
        names.map((n) => {
          const s = semantic[n];
          return [
            code(n),
            code(semanticVar(n)),
            `${displayRef(s.light)} ${resolveSemantic(n, 'light')}`,
            `${displayRef(s.dark)} ${resolveSemantic(n, 'dark')}`,
            s.description,
          ];
        }),
      ),
      '',
    );
  }
  return out.join('\n');
}

function typographySection(): string {
  const out: string[] = ['## 字体', ''];
  out.push(
    '文字**只用文本角色**：一个角色 = 字号 + 行高 + 字重，成套使用，不单独改字号或行高。',
    `类名 ${code('.ds-text-<角色>')}；变量 ${code('--ds-text-<角色>-size / -line-height / -weight / -family')}。`,
    `字重只用 ${Object.entries(fontWeights).map(([k, v]) => `${v}（${k}）`).join(' / ')}：标题与正文加粗 600；非标题的强调（标签、选中项、表头、大数字）500。`,
    '',
  );
  for (const g of textRoleGroups) {
    const names = (Object.keys(textRoles) as TextRoleName[]).filter((n) => n.startsWith(g.key));
    out.push(`### ${g.title}`, '', g.note, '');
    out.push(
      table(
        ['角色', '字号 / 行高', '字重', '字体族', '用途'],
        names.map((n) => {
          const r = textRoles[n] as (typeof textRoles)[TextRoleName] & { family?: string; tabularNums?: boolean };
          return [
            code(n),
            `${r.size} / ${r.lineHeight}`,
            fontWeights[r.weight],
            (r.family ?? 'sans') + (r.tabularNums ? '，数字等宽' : ''),
            r.description,
          ];
        }),
      ),
      '',
    );
  }
  out.push('### 修饰类', '', table(['类名', '作用'], Object.entries(textModifiers).map(([k, m]) => [code(`.ds-text-${k}`), m.description])), '');
  out.push(
    '### 字体族',
    '',
    table(
      ['名称', 'CSS 变量', '字体栈'],
      Object.entries(fontFamilies).map(([k, v]) => [code(k), code(`--ds-font-family-${k}`), v.join(', ')]),
    ),
    '',
  );
  return out.join('\n');
}

function spacingSection(): string {
  const out: string[] = ['## 间距', ''];
  out.push(
    `只有一层数值，变量 ${code('--ds-space-<数值>')}。可用数值：${spaceScale.join(' / ')}。`,
    '常用 2 / 4 / 6 / 8 / 12 / 16，页面布局 20 / 24 / 32 / 48；其余数值平时不用。',
    '',
  );
  for (const g of spaceUsage) {
    out.push(`### ${g.category}`, '', g.note, '', table(['场景', '数值', '变量'], g.items.map((i) => [i.scene, i.value, code(spaceVar(i.value))])), '');
  }
  return out.join('\n');
}

function radiusSection(): string {
  const out: string[] = ['## 圆角', ''];
  out.push(`可用数值：${radiusScale.join(' / ')} / full（${RADIUS_FULL}px）。变量 ${code('--ds-radius-<数值>')}。`, '');
  for (const g of radiusUsage) {
    out.push(`### ${g.category}`, '', g.note, '', table(['场景', '数值', '变量'], g.items.map((i) => [i.scene, i.value, code(radiusVar(i.value))])), '');
  }
  return out.join('\n');
}

function shadowSection(): string {
  const out: string[] = ['## 阴影', ''];
  const levels = Object.keys(shadowLevels).map(Number) as ShadowLevel[];
  out.push(
    '三档，颜色为带蓝调的墨色。离页面越「远」，阴影越深。',
    '',
    table(
      ['档位', '变量', '亮色', '暗色'],
      levels.flatMap((l) => [
        [l, code(shadowVar(l)), shadowValue(l, 'light'), shadowValue(l, 'dark')],
        [`${l}（向上）`, code(shadowVar(l, 'up')), shadowValue(l, 'light', 'up'), shadowValue(l, 'dark', 'up')],
      ]),
    ),
    '',
    table(
      ['滚动阴影', '变量', '亮色', '暗色'],
      (['start', 'end'] as const).map((s) => [s, code(scrollShadowVar(s)), scrollShadowValue(s, 'light'), scrollShadowValue(s, 'dark')]),
    ),
    '',
  );
  for (const g of shadowUsage) {
    out.push(
      `### ${g.category}`,
      '',
      g.note,
      '',
      table(
        ['场景', '档位'],
        g.items.map((i) => [i.scene, i.level === 0 ? '不加' : `${i.level}${i.direction === 'up' ? '（向上）' : ''}`]),
      ),
      '',
    );
  }
  return out.join('\n');
}

function foundationsMd(): string {
  const dec = [
    ['颜色', colorChanges],
    ['字体', typographyChanges],
    ['间距', spacingChanges],
    ['圆角', radiusChanges],
    ['阴影', shadowChanges],
  ] as const;
  return [
    GENERATED,
    '',
    '# 基础规范（视觉层）',
    '',
    '颜色、字体、间距、圆角、阴影。写页面和组件时只引用这里的变量，不写具体数值。',
    '',
    colorSection(),
    typographySection(),
    spacingSection(),
    radiusSection(),
    shadowSection(),
    '## 主要设计决策',
    '',
    '以下是规范相对常见做法的取舍，遇到「为什么不是 X」时先看这里（每类最近 5 条）。',
    '',
    ...dec.flatMap(([t, c]) => [`### ${t}`, '', decisions(c as ColorChange[], 5), '']),
  ].join('\n');
}

// —— 组件规格 ——
function colorCell(v: ColorValue | undefined): string {
  if (v === undefined) return '—';
  if (v === 'transparent') return '透明';
  if (typeof v === 'object') return `${v.label}（组件库变量 ${v.arco}）`;
  return code(v);
}

function stateCell(s: ComponentSpec['variants'][number]['states'][string] | undefined): string {
  if (!s) return '—';
  const parts: string[] = [];
  if (s.background !== undefined) parts.push(`底 ${colorCell(s.background)}`);
  if (s.text !== undefined) parts.push(`字 ${colorCell(s.text)}`);
  if (s.border !== undefined) parts.push(`边 ${colorCell(s.border)}${s.borderStyle === 'dashed' ? '（虚线）' : ''}`);
  if (s.icon !== undefined) parts.push(`标记 ${colorCell(s.icon)}`);
  if (s.opacity !== undefined) parts.push(`不透明度 ${s.opacity}`);
  return parts.join('<br>');
}

function componentMd(spec: ComponentSpec): string {
  const out: string[] = [GENERATED, '', `# ${spec.title} ${spec.name}`, '', spec.description, ''];
  if (spec.anatomy?.length) {
    out.push('## 结构', '', table(['部位', '说明'], spec.anatomy.map((a) => [a.part, a.note])), '');
  }
  out.push(
    '## 尺寸',
    '',
    table(
      ['档位', ...spec.sizeColumns.map((c) => c.label + (c.note ? `（${c.note}）` : ''))],
      spec.sizes.map((r) => [`${r.label}（${r.size}）`, ...spec.sizeColumns.map((c) => r.values[c.key] ?? '—')]),
    ),
    '',
  );
  out.push(
    '## 状态颜色',
    '',
    '每格是语义色名称（CSS 变量 = `--ds-color-` + 名称里的点换成短横线），数值见 [基础规范 · 视觉](../foundations/visual.md#颜色)。',
    '',
    table(
      ['类型', '何时用', ...spec.states.map((s) => s.label)],
      spec.variants.map((v) => [`${v.label}（${v.key}）`, v.usage || '—', ...spec.states.map((s) => stateCell(v.states[s.key]))]),
    ),
    '',
  );
  if (spec.rules?.length) out.push('## 使用规则', '', ...spec.rules.map((r) => `- ${r}`), '');
  const d = decisions(spec.changes);
  if (d) out.push('## 设计决策', '', d, '');
  if (spec.openQuestions.length) out.push('## 待定', '', ...spec.openQuestions.map((q) => `- ${q}`), '');
  return out.join('\n');
}

function componentsIndexMd(): string {
  return [
    GENERATED,
    '',
    '# 组件规格（控件层）',
    '',
    '## 控件尺寸档位',
    '',
    '同一行的控件用同一档；无特殊理由都用默认。',
    '',
    table(
      ['档位', '高度', '用途'],
      controlSizeOrder.map((k) => [`${controlSizes[k].label}（${k}）`, controlSizes[k].height, controlSizes[k].usage]),
    ),
    '',
    '## 组件',
    '',
    table(
      ['组件', '说明'],
      componentSpecs.map((s) => [`[${s.title} ${s.name}](./${s.key}.md)`, s.description]),
    ),
    '',
    '其余组件跟随组件库默认，用法与改动见 [跟随组件库的组件](./follow.md)。',
    '',
  ].join('\n');
}

function followMd(): string {
  return [
    GENERATED,
    '',
    '# 跟随组件库默认的组件',
    '',
    '基础规范已通过全局变量套用到所有组件。下面只记录用法和相对组件库默认的改动；没列出的组件直接用默认。',
    '',
    ...followComponents.flatMap((c) => [
      `## ${c.title} ${c.name}`,
      '',
      ...(c.usage.length ? ['**用法**', '', ...c.usage.map((u) => `- ${u}`), ''] : []),
      ...(c.overrides.length ? ['**改动**', '', ...c.overrides.map((o) => `- ${o}`), ''] : []),
    ]),
  ].join('\n');
}

// —— 与组件库无关的 token ——
function tokensCss(): string {
  const colorVars = (mode: ThemeMode) =>
    (Object.keys(semantic) as SemanticName[]).map((n) => `  ${semanticVar(n)}: ${resolveSemantic(n, mode)};`).join('\n');
  const levels = Object.keys(shadowLevels).map(Number) as ShadowLevel[];
  const shadowVars = (mode: ThemeMode) =>
    [
      ...levels.flatMap((l) => [`  ${shadowVar(l)}: ${shadowValue(l, mode)};`, `  ${shadowVar(l, 'up')}: ${shadowValue(l, mode, 'up')};`]),
      ...(['start', 'end'] as const).map((s) => `  ${scrollShadowVar(s)}: ${scrollShadowValue(s, mode)};`),
    ].join('\n');
  const fixed = [
    ...Object.entries(fontFamilies).map(([k, v]) => `  --ds-font-family-${k}: ${v.join(', ')};`),
    ...(Object.keys(textRoles) as TextRoleName[]).flatMap((n) => {
      const r = textRoles[n] as (typeof textRoles)[TextRoleName] & { family?: string };
      const p = `--ds-text-${n}`;
      return [
        `  ${p}-size: ${r.size}px;`,
        `  ${p}-line-height: ${r.lineHeight}px;`,
        `  ${p}-weight: ${fontWeights[r.weight]};`,
        `  ${p}-family: var(--ds-font-family-${r.family ?? 'sans'});`,
      ];
    }),
    ...spaceScale.map((n) => `  ${spaceVar(n)}: ${n}px;`),
    ...radiusScale.map((n) => `  ${radiusVar(n)}: ${n}px;`),
    `  ${radiusVar('full')}: ${RADIUS_FULL}px;`,
    ...controlSizeOrder.map((k) => `  --ds-control-height-${k}: ${controlSizes[k].height}px;`),
  ].join('\n');
  return [
    '/* 自动生成，请勿手改。与组件库无关的设计 token；暗色在根元素上加 data-theme="dark"。 */',
    `:root {\n${fixed}\n\n${colorVars('light')}\n\n${shadowVars('light')}\n}`,
    `[data-theme="dark"] {\n${colorVars('dark')}\n\n${shadowVars('dark')}\n}`,
    '',
  ].join('\n\n');
}

function tokensJson(): string {
  const color = Object.fromEntries(
    (Object.keys(semantic) as SemanticName[]).map((n) => [
      n,
      { cssVar: semanticVar(n), light: resolveSemantic(n, 'light'), dark: resolveSemantic(n, 'dark'), description: semantic[n].description },
    ]),
  );
  const levels = Object.keys(shadowLevels).map(Number) as ShadowLevel[];
  return JSON.stringify(
    {
      $comment: '自动生成，请勿手改。数据来自 packages/spec。',
      color,
      textRole: Object.fromEntries(
        (Object.keys(textRoles) as TextRoleName[]).map((n) => {
          const r = textRoles[n] as (typeof textRoles)[TextRoleName] & { family?: string };
          return [n, { size: r.size, lineHeight: r.lineHeight, weight: fontWeights[r.weight], family: r.family ?? 'sans', description: r.description }];
        }),
      ),
      fontFamily: Object.fromEntries(Object.entries(fontFamilies).map(([k, v]) => [k, v.join(', ')])),
      space: spaceScale,
      radius: { scale: radiusScale, full: RADIUS_FULL },
      shadow: Object.fromEntries(levels.map((l) => [l, { light: shadowValue(l, 'light'), dark: shadowValue(l, 'dark') }])),
      controlHeight: Object.fromEntries(controlSizeOrder.map((k) => [k, controlSizes[k].height])),
      components: componentSpecs,
    },
    null,
    2,
  );
}

// —— 写文件 ——
function write(rel: string, content: string) {
  const file = resolve(outDir, rel);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, content.endsWith('\n') ? content : content + '\n');
}

// 组件目录整个重建，避免删掉的组件留下旧文件
rmSync(resolve(outDir, 'components'), { recursive: true, force: true });
write('foundations/visual.md', foundationsMd());
write('components/README.md', componentsIndexMd());
for (const s of componentSpecs) write(`components/${s.key}.md`, componentMd(s));
write('components/follow.md', followMd());
write('tokens/tokens.css', tokensCss());
write('tokens/tokens.json', tokensJson());

console.log(`✓ DESIGN.md 自动章节 → ${outDir}（${readdirSync(resolve(outDir, 'components')).length} 个组件文件）`);
