import { useId } from 'react';
/** Rate 的字符插槽：小号语义色星形，半星和空星仍保留完整轮廓。 */
export function RatingStar({ fraction }: { fraction: number }) {
  const id = useId();
  const offset = `${Math.max(0, Math.min(1, fraction)) * 100}%`;
  return (
    <svg
      className="arco-icon ds-list-rating-star"
      width="12"
      height="12"
      viewBox="0 0 24 24"
      aria-hidden="true"
      style={{ width: 12, height: 12, color: 'var(--ds-color-text-warning)' }}
    >
      <defs>
        <linearGradient id={id}>
          <stop offset={offset} stopColor="currentColor" />
          <stop offset={offset} stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon
        points="12,2 15,9 22,9 17,14 19,22 12,18 5,22 7,14 2,9 9,9"
        fill={`url(#${id})`}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}
