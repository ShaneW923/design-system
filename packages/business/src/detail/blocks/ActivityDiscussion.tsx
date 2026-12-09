import { useState, type CSSProperties } from 'react';
import { ActivityLog, type ActivityItem } from './ActivityLog';
import { CommentInput } from './CommentInput';

/** 评论与操作记录合并，调用方负责切换记录时用记录编号作为 key。 */
export function ActivityDiscussion({
  items,
  comments,
  onCommentsChange,
  draft,
  onDraftChange,
  currentUser = '林一',
  className,
  style,
}: {
  items: ActivityItem[];
  comments?: ActivityItem[];
  onCommentsChange?: (comments: ActivityItem[]) => void;
  draft?: string;
  onDraftChange?: (value: string) => void;
  currentUser?: string;
  className?: string;
  style?: CSSProperties;
}) {
  const [localComments, setLocalComments] = useState<ActivityItem[]>([]);
  const currentComments = comments ?? localComments;
  return (
    <div className={`ds-activity-discussion ${className ?? ''}`} style={style}>
      <CommentInput
        draft={draft}
        onDraftChange={onDraftChange}
        onPublish={(content) => {
          const next: ActivityItem[] = [
            {
              id: `comment-${Date.now()}`,
              time: new Date().toLocaleString('sv-SE').slice(0, 16),
              person: currentUser,
              content,
              type: 'comment',
            },
            ...currentComments,
          ];
          setLocalComments(next);
          onCommentsChange?.(next);
        }}
      />
      <ActivityLog items={[...currentComments, ...items]} filters />
    </div>
  );
}
