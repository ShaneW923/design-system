import type { CSSProperties } from 'react';
import { Space } from '@ds/react-arco';
import { PersonAvatar } from './PersonAvatar';

export function Person({ name, src, className, style }: {
  name: string;
  src?: string;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <Space className={className} style={style} size={6}>
      <PersonAvatar name={name} src={src} />
      {name}
    </Space>
  );
}
