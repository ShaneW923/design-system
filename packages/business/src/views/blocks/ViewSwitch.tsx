import type { CSSProperties, ReactNode } from 'react';
import { Radio, Space } from '@ds/react-arco';
import { IconApps, IconLayout, IconList } from '@ds/react-arco/icon';
export type ViewType = 'list' | 'card' | 'board';
export interface ViewSwitchProps {
  views: ViewType[];
  value: ViewType;
  onChange: (value: ViewType) => void;
  renderLabel?: (view: ViewType) => ReactNode;
  className?: string;
  style?: CSSProperties;
}
const labels = { list: '列表', card: '卡片', board: '看板' };
const icons = { list: <IconList />, card: <IconApps />, board: <IconLayout /> };
export function ViewSwitch({
  views,
  value,
  onChange,
  renderLabel,
  className,
  style,
}: ViewSwitchProps) {
  return (
    <Radio.Group
      type="button"
      size="small"
      aria-label="视图切换"
      value={value}
      onChange={onChange}
      className={className}
      style={style}
    >
      {views.map((view) => (
        <Radio key={view} value={view}>
          <Space size={4}>
            {icons[view]}
            {renderLabel?.(view) ?? labels[view]}
          </Space>
        </Radio>
      ))}
    </Radio.Group>
  );
}
