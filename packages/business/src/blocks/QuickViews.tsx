import type { CSSProperties, ReactNode } from 'react';
import { Button, Dropdown, Menu, Space, Tabs } from '@ds/react-arco';

export interface QuickViewsProps {
  items: { key: string; label: ReactNode }[];
  value: string;
  onChange: (key: string) => void;
  maxVisible?: number;
  className?: string;
  style?: CSSProperties;
}

export function QuickViews({
  items,
  value,
  onChange,
  maxVisible = 4,
  className,
  style,
}: QuickViewsProps) {
  const limit = Math.max(1, maxVisible);
  const shown = items.slice(0, limit);
  const overflow = items.slice(limit);

  return (
    <Space className={className} style={{ minWidth: 0, ...style }} size={8} wrap>
      <span>显示：</span>
      <Tabs type="capsule" activeTab={value} onChange={onChange}>
        {shown.map((item) => (
          <Tabs.TabPane key={item.key} title={item.label} />
        ))}
      </Tabs>
      {overflow.length > 0 && (
        <Dropdown
          trigger="click"
          droplist={
            <Menu selectedKeys={[value]} onClickMenuItem={onChange}>
              {overflow.map((item) => (
                <Menu.Item key={item.key}>{item.label}</Menu.Item>
              ))}
            </Menu>
          }
        >
          <Button size="small">
            {overflow.find((item) => item.key === value)?.label ?? '更多'}
          </Button>
        </Dropdown>
      )}
    </Space>
  );
}
