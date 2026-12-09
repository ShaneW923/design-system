import type { CSSProperties, ReactNode } from 'react';
import { Button, Empty, Modal, Tag } from '@ds/react-arco';
import { PersonAvatar } from '../../blocks/cells/PersonAvatar';

export interface DetailComment {
  id: string;
  person: string;
  role?: string;
  time: string;
  content: string;
}
export function CommentList({
  items,
  currentUser,
  onDelete,
  extra,
  className,
  style,
}: {
  items: DetailComment[];
  currentUser?: string;
  onDelete?: (id: string) => void | Promise<void>;
  extra?: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div className={`ds-comment-list ${className ?? ''}`} style={style}>
      {!items.length && <Empty description="还没有评论" />}
      {items.map((item) => (
        <article key={item.id} className="ds-comment">
          <PersonAvatar name={item.person} />
          <div className="ds-comment-body">
            <div className="ds-detail-row">
              <span>
                {item.person} {item.role && <Tag size="small">{item.role}</Tag>}
              </span>
              {currentUser === item.person && onDelete && (
                <Button
                  type="text"
                  size="mini"
                  onClick={() =>
                    Modal.confirm({
                      title: '删除这条评论？',
                      content: '删除后不可恢复。',
                      okText: '删除',
                      cancelText: '取消',
                      okButtonProps: { status: 'danger' },
                      onOk: () => onDelete(item.id),
                    })
                  }
                >
                  删除
                </Button>
              )}
            </div>
            <time className="ds-detail-muted ds-text-body-small">{item.time}</time>
            <p>{item.content}</p>
          </div>
        </article>
      ))}
      {extra}
    </div>
  );
}
