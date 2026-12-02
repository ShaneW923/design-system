import { tagSystems } from '../research/tagColors';

export function TagColorCompare() {
  return (
    <table className="pg-table" style={{ maxWidth: 1080 }}>
      <thead>
        <tr>
          <th>方案</th>
          <th>标签</th>
          <th>底色差 ΔE</th>
          <th>文字色差 ΔE</th>
          <th>文字色相（橙 → 黄）</th>
          <th>文字对比度</th>
        </tr>
      </thead>
      <tbody>
        {tagSystems.map((sys) => {
          const isOurs = sys.name.startsWith('当前') || sys.name.startsWith('金黄底');
          return (
            <tr key={sys.name} style={{ background: sys.name.startsWith('当前（主流') ? 'var(--ds-color-fill-selected)' : undefined }}>
              <td style={{ minWidth: 160 }}>
                <div style={{ fontWeight: isOurs ? 600 : 500 }}>{sys.name}</div>
                <div className="pg-muted" style={{ fontSize: 12 }}>{sys.source}</div>
              </td>
              <td style={{ background: '#FFFFFF' }}>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                  {sys.tags.map((t) => (
                    <span key={t.label} className="pg-sample-tag" style={{ background: t.bg, color: t.text }} title={`${t.bg} / ${t.text}`}>
                      {t.label}
                    </span>
                  ))}
                </div>
              </td>
              <td className="pg-mono">{sys.bgDE}</td>
              <td className="pg-mono">
                <span className={`pg-badge ${sys.textDE >= 7 ? 'ok' : 'bad'}`}>{sys.textDE}</span>
              </td>
              <td className="pg-mono">
                {sys.tags[0].textH}° → {sys.tags[sys.tags.length - 1].textH}°
              </td>
              <td className="pg-mono" style={{ whiteSpace: 'nowrap' }}>
                {sys.tags.map((t) => t.contrast.toFixed(2)).join(' / ')}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
