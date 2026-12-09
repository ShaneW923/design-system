import type { ComponentProps, ReactNode } from 'react';
import { Tooltip } from '@ds/react-arco';
/** 顶栏图标按钮：28px 方块、16px 中性图标，与消息铃铛一致。 */
export function ShellIconButton({
  label,
  icon,
  className,
  ...props
}: ComponentProps<'button'> & { label: string; icon: ReactNode }) {
  return (
    <Tooltip content={label}>
      <button
        {...props}
        type="button"
        aria-label={label}
        className={`ds-shell-icon-button ${className ?? ''}`}
      >
        {icon}
      </button>
    </Tooltip>
  );
}
