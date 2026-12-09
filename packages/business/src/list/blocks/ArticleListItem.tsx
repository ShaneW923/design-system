import type { CSSProperties, ReactNode } from 'react';
import {
  IconMessage,
  IconStar,
  IconStarFill,
  IconThumbUp,
  IconThumbUpFill,
} from '@ds/react-arco/icon';
import { Person } from '../../blocks/cells/Person';
import { IconAction } from '../../blocks/cells/IconAction';
import { ListItem } from './ListItem';
import { ListMedia, type ListMediaSource } from './MediaProvider';
export function ArticleListItem({
  title,
  tags,
  description,
  lines = 2,
  person,
  time,
  media,
  onClick,
  likes = 0,
  liked,
  onLike,
  favorites = 0,
  favorited,
  onFavorite,
  comments = 0,
  onComment,
  actions,
  className,
  style,
}: {
  title: string;
  tags?: ReactNode;
  description: ReactNode;
  lines?: 1 | 2;
  person: string;
  time: string;
  media?: ListMediaSource;
  onClick?: () => void;
  likes?: number;
  liked?: boolean;
  onLike?: () => void;
  favorites?: number;
  favorited?: boolean;
  onFavorite?: () => void;
  comments?: number;
  onComment?: () => void;
  actions?: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <article className={`ds-article-item ${className ?? ''}`} style={style}>
      <ListItem title={title} tags={tags} description={description} lines={lines} onClick={onClick}>
        <div className="ds-article-footer">
          <Person name={person} />
          <time className="ds-list-number ds-list-label">{time}</time>
          <div className="ds-list-actions">
            <IconAction
              label={`点赞 ${likes}`}
              icon={liked ? <IconThumbUpFill /> : <IconThumbUp />}
              aria-pressed={Boolean(liked)}
              onClick={onLike}
              disabled={!onLike}
            >
              {likes}
            </IconAction>
            <IconAction
              label={`收藏 ${favorites}`}
              icon={favorited ? <IconStarFill /> : <IconStar />}
              aria-pressed={Boolean(favorited)}
              onClick={onFavorite}
              disabled={!onFavorite}
            >
              {favorites}
            </IconAction>
            <IconAction
              label={`评论 ${comments}`}
              icon={<IconMessage />}
              onClick={onComment}
              disabled={!onComment}
            >
              {comments}
            </IconAction>
          </div>
          {actions}
        </div>
      </ListItem>
      <ListMedia media={media} size="article" />
    </article>
  );
}
