import { Message, useThemeMode } from '@ds/react-arco';
import {
  displayRef,
  resolveSemantic,
  semantic,
  semanticGroups,
  semanticVar,
  type SemanticName,
  type ThemeMode,
} from '@ds/spec';
import { contrast, copy, flatten } from '../utils/color';
import { SemanticSample } from './SemanticSample';

function ContrastBadge({ ratio, min }: { ratio: number; min: number }) {
  const cls = ratio >= min ? 'ok' : ratio >= 3 ? 'warn' : 'bad';
  return <span className={`pg-badge ${cls}`}>{ratio.toFixed(2)}</span>;
}

interface ContrastPair {
  fg: string;
  bg: string;
  min: number;
  /** 背景不是页面底色时，标注放在什么上面 */
  on?: string;
}

/** 每个 token 按它真实的使用场景计算对比度；返回 null 表示不需要 */
function contrastPair(name: SemanticName, mode: ThemeMode): ContrastPair | null {
  const [group, key] = name.split('.') as [string, string];
  const page = resolveSemantic('background.primary', mode);
  const val = resolveSemantic(name, mode);
  const on = (bgName: SemanticName) => flatten(resolveSemantic(bgName, mode), page);
  if (key === 'disabled') return null;
  if (group === 'text' || group === 'icon') {
    const min = group === 'icon' || key === 'placeholder' ? 3 : 4.5;
    if (key === 'on-solid') return { fg: val, bg: on('fill.primary'), min, on: '实底' };
    if (key === 'inverse') return { fg: val, bg: on('background.inverse'), min, on: '反色底' };
    if (key.startsWith('accent-')) {
      return { fg: val, bg: on(`background.${key}` as SemanticName), min, on: '标签底' };
    }
    return { fg: flatten(val, page), bg: page, min };
  }
  if (group === 'fill' && /^(primary|error|success|warning|info)(-hover|-active)?$/.test(key)) {
    return { fg: '#FFFFFF', bg: val, min: 4.5, on: '白字' };
  }
  if (group === 'chart') return { fg: val, bg: page, min: 3 };
  return null;
}

export function SemanticColors() {
  const mode = useThemeMode();
  const names = Object.keys(semantic) as SemanticName[];

  return (
    <div>
      {semanticGroups.map((group) => {
        const items = names.filter((n) => n.startsWith(group.key + '.'));
        const hasContrast = items.some((n) => contrastPair(n, mode));
        return (
          <div key={group.key}>
            <h2 className="pg-h2">
              {group.title} <span className="pg-muted pg-mono">{group.key} · {items.length}</span>
            </h2>
            <p className="pg-muted" style={{ margin: '-4px 0 10px' }}>{group.note}</p>
            <div style={{ overflowX: 'auto' }}>
            <table className="pg-table">
              <thead>
                <tr>
                  <th style={{ width: 132 }}>示例</th>
                  <th>Token</th>
                  <th>CSS 变量</th>
                  <th>引用（{mode === 'light' ? '亮色' : '暗色'}）</th>
                  <th>值</th>
                  {hasContrast && <th>对比度</th>}
                  <th>用途</th>
                </tr>
              </thead>
              <tbody>
                {items.map((name) => {
                  const value = resolveSemantic(name, mode);
                  const cssVar = semanticVar(name);
                  const pair = contrastPair(name, mode);
                  return (
                    <tr key={name}>
                      <td>
                        <SemanticSample name={name} />
                      </td>
                      <td style={{ fontWeight: 500, whiteSpace: 'nowrap' }}>{name.replace('.', '/')}</td>
                      <td>
                        <button
                          className="pg-copy pg-mono"
                          title="点击复制"
                          onClick={() => copy(`var(${cssVar})`).then(() => Message.success(`已复制 var(${cssVar})`))}
                        >
                          {cssVar}
                        </button>
                      </td>
                      <td className="pg-mono pg-muted" style={{ whiteSpace: 'nowrap' }}>{displayRef(semantic[name][mode])}</td>
                      <td className="pg-mono" style={{ whiteSpace: 'nowrap' }}>{value}</td>
                      {hasContrast && (
                        <td style={{ whiteSpace: 'nowrap' }}>
                          {pair && (
                            <>
                              {pair.on && <span className="pg-muted" style={{ fontSize: 12 }}>{pair.on} </span>}
                              <ContrastBadge ratio={contrast(pair.fg, pair.bg)} min={pair.min} />
                            </>
                          )}
                        </td>
                      )}
                      <td className="pg-muted" style={{ minWidth: 200 }}>{semantic[name].description}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            </div>
          </div>
        );
      })}
    </div>
  );
}
