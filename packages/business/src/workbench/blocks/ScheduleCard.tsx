import {
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
} from 'react';
import { Button, Form, Input, Modal, Select, Tag } from '@ds/react-arco';
import { IconLeft, IconRight, IconExclamationCircleFill } from '@ds/react-arco/icon';
import { PersonGroup } from '../../blocks/cells/PersonGroup';
import { IconAction } from '../../blocks/cells/IconAction';
import { WorkbenchCard } from './WorkbenchCard';
export interface ScheduleItem {
  id: string;
  date: string;
  start: string;
  minutes: number;
  title: string;
  place: string;
  people: string[];
  type: string;
}
export const dateKey = (date: Date) =>
  [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0'),
  ].join('-');
const plusDay = (date: Date, days: number) => {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
};
export function ScheduleCard({
  items,
  onAdd,
  today = new Date(),
  className,
  style,
}: {
  items: ScheduleItem[];
  onAdd: (item: ScheduleItem) => void;
  today?: Date;
  className?: string;
  style?: CSSProperties;
}) {
  const [selected, setSelected] = useState(() => dateKey(today));
  const [visible, setVisible] = useState(false);
  const [form] = Form.useForm();
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const selectedDate = new Date(`${selected}T12:00:00`);
  const monday = plusDay(selectedDate, -((selectedDate.getDay() + 6) % 7));
  const days = Array.from({ length: 7 }, (_, index) => plusDay(monday, index));
  const typeColor = (type: string) =>
    ({
      会议: 'var(--ds-color-chart-categorical-1)',
      评审: 'var(--ds-color-chart-categorical-2)',
      协作: 'var(--ds-color-chart-categorical-3)',
    })[type];
  const dayItems = items
    .filter((item) => item.date === selected)
    .sort((a, b) => a.start.localeCompare(b.start));
  const changeDay = (event: KeyboardEvent, index: number) => {
    const delta =
      event.key === 'ArrowLeft' ? -1 : event.key === 'ArrowRight' ? 1 : 0;
    if (!delta && event.key !== 'Home' && event.key !== 'End') return;
    event.preventDefault();
    const next =
      event.key === 'Home'
        ? 0
        : event.key === 'End'
          ? 6
          : (index + delta + 7) % 7;
    setSelected(dateKey(days[next]));
    buttons.current[next]?.focus();
  };
  const cancel = () => {
    if (form.getTouchedFields().length > 0)
      Modal.confirm({
        title: '放弃未保存的日程？',
        content: '已填写的内容将不会保存。',
        okText: '放弃',
        cancelText: '继续编辑',
        autoFocus: false,
        focusLock: true,
        onOk: () => {
          setVisible(false);
          form.resetFields();
        },
        afterOpen: () =>
          document
            .querySelector<HTMLButtonElement>(
              '.ds-wb-discard .arco-btn-secondary',
            )
            ?.focus(),
        className: 'ds-wb-discard',
        icon: <IconExclamationCircleFill style={{ color: 'var(--ds-color-text-warning)' }} />,
        style: { maxWidth: 'calc(100vw - 32px)' },
      });
    else setVisible(false);
  };
  return (
    <WorkbenchCard
      title="我的日程"
      className={className}
      style={style}
      extra={
        <Button
          type="text"
          size="small"
          onClick={() => setSelected(dateKey(today))}
        >
          回到今天
        </Button>
      }
    >
      <div className="ds-wb-week-head">
        <IconAction
          label="上一周"
          icon={<IconLeft />}
          onClick={() => setSelected(dateKey(plusDay(selectedDate, -7)))}
        />
        <span className="ds-wb-number">{selected.slice(0, 7)}</span>
        <IconAction
          label="下一周"
          icon={<IconRight />}
          onClick={() => setSelected(dateKey(plusDay(selectedDate, 7)))}
        />
      </div>
      <div className="ds-wb-week" role="group" aria-label="选择日程日期">
        {days.map((day, index) => {
          const key = dateKey(day);
          return (
            <button
              key={key}
              ref={(el) => {
                buttons.current[index] = el;
              }}
              type="button"
              tabIndex={key === selected ? 0 : -1}
              aria-pressed={key === selected}
              aria-current={key === dateKey(today) ? 'date' : undefined}
              aria-label={key}
              className={key === selected ? 'ds-wb-day-selected' : ''}
              onClick={() => setSelected(key)}
              onKeyDown={(event) => changeDay(event, index)}
            >
              <span>{['一', '二', '三', '四', '五', '六', '日'][index]}</span>
              <strong>{day.getDate()}</strong>
              {key === dateKey(today) && (
                <span className="ds-wb-today">今</span>
              )}
            </button>
          );
        })}
      </div>
      {dayItems.length ? (
        <ol className="ds-wb-schedule">
          {dayItems.map((item) => (
            <li key={item.id}>
              <div className="ds-wb-schedule-time ds-wb-number">
                {item.start}
                <small>{item.minutes} 分钟</small>
              </div>
              <div
                className="ds-wb-schedule-detail"
                style={{
                  borderColor: typeColor(item.type),
                }}
              >
                <h3 className="ds-text-body-medium ds-text-strong">
                  {item.title}
                </h3>
                <div className="ds-wb-schedule-meta">
                  <Tag size="small">{item.type}</Tag>{' '}
                  <span className="ds-wb-muted">{item.place}</span>
                </div>
                <PersonGroup names={item.people} />
              </div>
            </li>
          ))}
        </ol>
      ) : (
        <div className="ds-wb-state ds-wb-muted">
          {selected === dateKey(today) ? '今天没有日程' : '当天没有日程'}
        </div>
      )}
      <Button
        long
        onClick={() => {
          form.resetFields();
          setVisible(true);
        }}
      >
        添加日程
      </Button>
      <Modal
        title="添加日程"
        visible={visible}
        style={{ maxWidth: 'calc(100vw - 32px)' }}
        okText="保存"
        onCancel={cancel}
        unmountOnExit
        onOk={async () => {
          const values = await form.validate();
          onAdd({
            id: `SCH${Date.now()}`,
            date: selected,
            start: values.start,
            title: values.title.trim(),
            minutes: Number(values.minutes),
            place: values.place.trim(),
            type: values.type,
            people: ['林一'],
          });
          setVisible(false);
          form.resetFields();
        }}
      >
        <p className="ds-wb-muted">日期：{selected}</p>
        <Form
          form={form}
          layout="vertical"
          initialValues={{ start: '09:00', minutes: '30', type: '会议' }}
        >
          <Form.Item
            label="日程名称"
            field="title"
            rules={[{ required: true, match: /\S/, message: '请填写有效内容' }]}
          >
            <Input maxLength={60} />
          </Form.Item>
          <Form.Item
            label="开始时间"
            field="start"
            rules={[{ required: true }]}
          >
            <Input type="time" />
          </Form.Item>
          <Form.Item label="时长" field="minutes">
            <Select
              options={['15', '30', '60', '90'].map((value) => ({
                value,
                label: `${value} 分钟`,
              }))}
            />
          </Form.Item>
          <Form.Item label="日程类型" field="type">
            <Select options={['会议', '评审', '协作']} />
          </Form.Item>
          <Form.Item
            label="地点或会议方式"
            field="place"
            rules={[{ required: true, match: /\S/, message: '请填写有效内容' }]}
          >
            <Input maxLength={60} />
          </Form.Item>
        </Form>
      </Modal>
    </WorkbenchCard>
  );
}
