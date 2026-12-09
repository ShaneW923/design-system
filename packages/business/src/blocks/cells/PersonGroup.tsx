import type { CSSProperties } from 'react';
import { Avatar } from '@ds/react-arco';
import { personAvatarStyle } from './avatarStyle';
import { PersonAvatar } from './PersonAvatar';

export function PersonGroup({ names, max = 3, className, style }: {
  names: string[];
  max?: number;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <span className={className} style={style} aria-label={names.join('、')}>
      <Avatar.Group size={24}>
        {names.slice(0, max).map((name, index) => (
          <PersonAvatar key={`${name}-${index}`} name={name} />
        ))}
        {names.length > max && (
          <Avatar style={personAvatarStyle}>+{names.length - max}</Avatar>
        )}
      </Avatar.Group>
    </span>
  );
}
