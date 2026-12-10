import { useSettingsState } from './SettingsSession';
import { useRef, useState } from 'react';
import { Checkbox, Form, Message, Switch } from '@ds/react-arco';
import { SettingSection } from './blocks/SettingSection';
import { SettingItem } from './blocks/SettingItem';
import { EditableSettingSection } from './blocks/EditableSettingSection';
// 每个事件写清楚什么时候提醒，不用同一句通用说明。
const events = [
  '任务分配给我',
  '任务即将逾期',
  '审批待我处理',
  '审批结果',
  '评论 @我',
  '系统公告',
];
const eventNotes = [
  '有人把任务分配给你时提醒',
  '你负责的任务截止前 1 天提醒',
  '有审批需要你处理时提醒',
  '你提交的审批通过或驳回时提醒',
  '有人在评论中提到你时提醒',
  '团队发布新公告时提醒',
];
export function NotificationSettings({
  onDirtyChange,
  failFirst,
}: {
  onDirtyChange: (dirty: boolean) => void;
  failFirst?: boolean;
}) {
  const [enabled, setEnabled] = useSettingsState('notification-events', () =>
    events.map(() => true),
  );
  const [busy, setBusy] = useState<number>(),
    failed = useRef(false);
  const [editing, setEditing] = useState(false);
  const [channels, setChannels] = useSettingsState<Record<string, unknown>>(
    'notification-channels',
    {
      channels: ['站内消息', '邮件'],
    },
  );
  return (
    <>
      <SettingSection title="事件通知" description="选择需要提醒你的事件。">
        {events.map((name, index) => (
          <SettingItem
            key={name}
            name={name}
            description={eventNotes[index]}
          >
            <Switch
              aria-label={name}
              checked={enabled[index]}
              loading={busy === index}
              disabled={busy !== undefined}
              onChange={async (next) => {
                setEnabled((v) => v.map((x, i) => (i === index ? next : x)));
                setBusy(index);
                await new Promise((r) => setTimeout(r, 400));
                if (failFirst && !failed.current) {
                  failed.current = true;
                  setEnabled((v) => v.map((x, i) => (i === index ? !next : x)));
                  Message.error('设置失败，请重试');
                } else Message.success(`已${next ? '开启' : '关闭'}${name}`);
                setBusy(undefined);
              }}
            />
          </SettingItem>
        ))}
      </SettingSection>
      <EditableSettingSection
        title="接收方式"
        description="选择通知发送到哪里。"
        values={channels}
        editing={editing}
        onEdit={() => setEditing(true)}
        onClose={() => {
          setEditing(false);
          onDirtyChange(false);
        }}
        onSave={setChannels}
        onDirtyChange={onDirtyChange}
        read={
          <SettingItem name="接收方式">
            {(channels.channels as string[]).join('、') || '不接收'}
          </SettingItem>
        }
      >
        {() => (
          <Form.Item field="channels" label="接收方式">
            <Checkbox.Group options={['站内消息', '邮件', '短信']} />
          </Form.Item>
        )}
      </EditableSettingSection>
    </>
  );
}
