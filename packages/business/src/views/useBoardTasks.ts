import { useMemo, useState } from 'react';
import { Message } from '@ds/react-arco';
import { makeTasks, taskColumns, viewPeople, type BoardTask } from './data';

export function useBoardTasks(empty = false, emptyLastColumn = false) {
  const [tasks, setTasks] = useState(() =>
    empty ? [] : makeTasks().filter((task) => !emptyLastColumn || task.columnId !== 'overdue'),
  );
  const [selectedId, setSelectedId] = useState<string>();
  const [adding, setAdding] = useState<string>();
  const initial = useMemo(() => ({ taskStatus: adding ?? 'todo', owner: viewPeople[0] }), [adding]);
  const selected = tasks.find((task) => task.id === selectedId);

  function move(id: string, columnId: string, index: number, visible = tasks) {
    if (!taskColumns.some((column) => column.id === columnId)) return;
    setTasks((current) => {
      const task = current.find((row) => row.id === id);
      if (!task) return current;
      const rest = current.filter((row) => row.id !== id);
      const siblings = rest.filter((row) => row.columnId === columnId);
      const shown = visible.filter((row) => row.columnId === columnId && row.id !== id);
      const anchor = shown[index];
      const last = shown.at(-1);
      const insertion = anchor
        ? siblings.findIndex((row) => row.id === anchor.id)
        : last
          ? siblings.findIndex((row) => row.id === last.id) + 1
          : 0;
      const next = { ...task, columnId };
      const before = siblings[insertion];
      if (before)
        rest.splice(
          rest.findIndex((row) => row.id === before.id),
          0,
          next,
        );
      else if (siblings.length)
        rest.splice(rest.findIndex((row) => row.id === siblings.at(-1)?.id) + 1, 0, next);
      else rest.push(next);
      return rest;
    });
    Message.success(`已移到「${taskColumns.find((column) => column.id === columnId)?.title}」`);
  }
  function saved(values?: Record<string, unknown>) {
    const name = String(values?.name ?? '').trim();
    if (!name) return;
    const columnId = String(values?.taskStatus ?? adding ?? 'todo');
    const task: BoardTask = {
      id: `T${Date.now()}`,
      title: name,
      columnId,
      description: String(values?.description ?? ''),
      owner: String(values?.owner ?? viewPeople[0]),
      priority: '中',
      type: '协作',
      people: [String(values?.owner ?? viewPeople[0])],
      done: 0,
      total: 0,
      comments: 0,
      attachments: 0,
    };
    setTasks((current) => [task, ...current]);
  }
  return { tasks, selected, setSelectedId, adding, setAdding, initial, move, saved };
}
