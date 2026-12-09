import {
  createContext,
  isValidElement,
  useContext,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react';
import { IconImage } from '@ds/react-arco/icon';

export type MediaResolver = (key: string) => string | undefined;
const MediaContext = createContext<MediaResolver | undefined>(undefined);
export function MediaProvider({
  resolve,
  children,
}: {
  resolve: MediaResolver;
  children: ReactNode;
}) {
  return <MediaContext.Provider value={resolve}>{children}</MediaContext.Provider>;
}
export type ListMediaSource =
  | ReactNode
  | {
      src?: string;
      key?: string;
      shape?: 'square' | 'circle';
      alt?: string;
    };
export function ListMedia({
  media,
  size = 'small',
  className,
  style,
}: {
  media?: ListMediaSource;
  size?: 'small' | 'large' | 'article';
  className?: string;
  style?: CSSProperties;
}) {
  const resolve = useContext(MediaContext);
  const [failed, setFailed] = useState<string>();
  if (media === undefined || media === null || media === false) return null;
  if (isValidElement(media) || typeof media !== 'object' || Array.isArray(media))
    return <>{media as ReactNode}</>;
  const source = media as { src?: string; key?: string; shape?: string; alt?: string };
  const src = source.src ?? (source.key ? resolve?.(source.key) : undefined);
  return (
    <span
      className={`ds-list-media ds-list-media-${size} ${className ?? ''}`}
      style={{
        borderRadius: source.shape === 'circle' ? 'var(--ds-radius-full)' : undefined,
        ...style,
      }}
    >
      {src && src !== failed ? (
        <img src={src} alt={source.alt ?? '内容配图'} onError={() => setFailed(src)} />
      ) : (
        <IconImage aria-label="暂无配图" />
      )}
    </span>
  );
}
