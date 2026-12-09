import { Tag } from '@ds/react-arco';
import { PersonGroup } from '../blocks/cells/PersonGroup';
import { StatusDot } from '../blocks/cells/StatusDot';
import { DetailDrawer } from '../detail/DetailDrawer';
import { taskColumns, type BoardTask } from './data';
export function TaskDetails({ task, onClose }: { task?: BoardTask; onClose: () => void }) {
  const column = taskColumns.find((item) => item.id === task?.columnId);
  return (
    <DetailDrawer
      visible={Boolean(task)}
      onClose={onClose}
      record={
        task
          ? {
              id: task.id,
              title: task.title,
              status: (
                <StatusDot
                  className="ds-view-status"
                  text={column?.title ?? ''}
                  status={column?.status}
                />
              ),
              fields: [
                { label: '任务编号', value: task.id },
                { label: '状态', value: column?.title },
                { label: '任务类型', value: task.type },
                {
                  label: '优先级',
                  value: (
                    <Tag color={{ 高: 'red', 中: 'orange', 低: 'green' }[task.priority]}>
                      {task.priority}
                    </Tag>
                  ),
                },
                { label: '说明', value: task.description || '-' },
                { label: '成员', value: <PersonGroup names={task.people} /> },
                { label: '子任务', value: `${task.done}/${task.total}` },
              ],
            }
          : undefined
      }
    />
  );
}
