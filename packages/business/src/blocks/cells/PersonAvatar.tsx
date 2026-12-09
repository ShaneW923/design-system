import { createContext, useContext, type CSSProperties, type ReactNode } from 'react';
import { Avatar } from '@ds/react-arco';
import { personAvatarStyle } from './avatarStyle';

/** 按人名取头像地址；没有提供时显示姓名首字。业务接入时传真实头像，演示环境传示例头像。 */
export type AvatarResolver = (name: string) => string | undefined;
const AvatarContext = createContext<AvatarResolver | undefined>(undefined);

export function PersonAvatarProvider({ resolve, children }: { resolve: AvatarResolver; children: ReactNode }) {
  return <AvatarContext.Provider value={resolve}>{children}</AvatarContext.Provider>;
}

export function usePersonAvatar(name: string, src?: string) {
  const resolve = useContext(AvatarContext);
  return src ?? resolve?.(name);
}

export function PersonAvatar({ name, src, size = 24, style }: {
  name: string;
  src?: string;
  size?: number;
  style?: CSSProperties;
}) {
  const url = usePersonAvatar(name, src);
  return (
    <Avatar size={size} style={{ ...personAvatarStyle, ...style }}>
      {url ? <img src={url} alt={name} /> : name.slice(0, 1)}
    </Avatar>
  );
}
