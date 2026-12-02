import type { SemanticName } from '@ds/spec';
import { semanticVar } from '@ds/spec';

const v = (name: string) => `var(${semanticVar(name)})`;

/** 示例图标：圆形内一个对勾，颜色跟随 currentColor */
function SampleIcon({ color }: { color: string }) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" style={{ color, display: 'block' }} aria-hidden>
      <circle cx="10" cy="10" r="8.25" stroke="currentColor" strokeWidth="1.5" />
      <path d="M6.5 10.2l2.3 2.3 4.7-4.9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** 实底（会在上面放白字）的填充 */
const solidFill = /^fill\.(primary|error|success|warning|info)(-hover|-active)?$/;

/**
 * 按 token 的用途渲染示例：
 *   文字 → 一段文字；图标 → 一个图标；边框 → 画成边框；
 *   填充 → 色块（实底上放白字，浅底上放正文）；背景 → 整块背景。
 * inverse 类放在深色实底上展示。
 */
/** 文字 / 图标示例放在什么背景上 */
function surfaceFor(key: string): string {
  if (key === 'on-solid') return v('fill.primary');
  if (key === 'inverse') return v('background.inverse');
  if (key === 'selected') return v('fill.selected');
  return v('background.primary');
}

/** 分类标签 */
function Tag({ hue, outline }: { hue: string; outline?: boolean }) {
  return (
    <span
      className="pg-sample-tag"
      style={{
        color: v(`text.accent-${hue}`),
        background: outline ? 'transparent' : v(`background.accent-${hue}`),
        boxShadow: outline ? `inset 0 0 0 1px ${v(`border.accent-${hue}`)}` : 'none',
      }}
    >
      标签
    </span>
  );
}

export function SemanticSample({ name }: { name: SemanticName }) {
  const [group, key] = name.split('.') as [string, string];
  const color = v(name);

  if (key.startsWith('accent-')) {
    const hue = key.slice('accent-'.length);
    return (
      <div className="pg-sample">
        <Tag hue={hue} outline={group === 'border'} />
      </div>
    );
  }

  if (group === 'chart') {
    return (
      <div className="pg-sample" style={{ alignItems: 'flex-end', paddingBottom: 6, gap: 3 }}>
        {[14, 22, 18, 28].map((h, i) => (
          <span key={i} style={{ width: 10, height: h, background: color, borderRadius: '3px 3px 0 0' }} />
        ))}
      </div>
    );
  }

  if (group === 'text') {
    return (
      <div className="pg-sample" style={{ background: surfaceFor(key) }}>
        <span style={{ color, fontSize: 14, textDecoration: key.startsWith('link') ? 'underline' : 'none' }}>
          {key === 'placeholder' ? '请输入内容' : '示例文字 Aa'}
        </span>
      </div>
    );
  }

  if (group === 'icon') {
    return (
      <div className="pg-sample" style={{ background: surfaceFor(key) }}>
        <SampleIcon color={color} />
      </div>
    );
  }

  if (group === 'border') {
    const width = key === 'focus' ? 2 : 1;
    return (
      <div className="pg-sample">
        <div className="pg-sample-box" style={{ border: `${width}px solid ${color}` }} />
      </div>
    );
  }

  if (group === 'fill') {
    const solid = solidFill.test(name);
    const disabled = key.endsWith('disabled');
    return (
      <div className="pg-sample">
        <div
          className="pg-sample-block"
          style={{
            background: color,
            color: solid ? v('text.on-solid') : disabled ? v('text.disabled') : v('text.strong'),
            boxShadow: key === 'ghost' ? `inset 0 0 0 1px ${v('border.medium')}` : 'none',
          }}
        >
          {solid ? '按钮' : '内容'}
        </div>
      </div>
    );
  }

  // background
  return (
    <div className="pg-sample">
      <div className="pg-sample-surface" style={{ background: color }}>
        <span style={{ color: key === 'mask' ? '#FFFFFF' : key === 'inverse' ? v('text.inverse') : v('text.strong') }}>
          {key === 'mask' ? '遮罩' : key === 'inverse' ? '提示气泡' : '区域'}
        </span>
      </div>
    </div>
  );
}
