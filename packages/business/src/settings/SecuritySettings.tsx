import { useSettingsState } from './SettingsSession';
import { useState } from 'react';
import { Button, Message, Tag } from '@ds/react-arco';
import { ModalForm } from '../form/ModalForm';
import { SettingItem } from './blocks/SettingItem';
import { SettingSection } from './blocks/SettingSection';
import { confirmSettings } from './actions';
export function SecuritySettings() {
  const [modal, setModal] = useState<'phone' | 'password'>(),
    [phone, setPhone] = useSettingsState('masked-phone', '138****8000');
  const [devices, setDevices] = useSettingsState('demo-devices', [
    { id: 'local', name: 'Chrome · macOS', place: '本地演示', time: '刚刚' },
    {
      id: 'mobile',
      name: 'Safari · iPhone',
      place: '上海（演示）',
      time: '2026-12-09 18:20',
    },
    {
      id: 'desktop',
      name: 'Edge · Windows',
      place: '杭州（演示）',
      time: '2026-12-08 09:10',
    },
  ]);
  return (
    <>
      <SettingSection
        title="账号信息"
        description="账号操作仅为演示，不连接真实账号服务。"
      >
        <SettingItem
          name="手机号"
          description="展示脱敏号码，修改不发送真实短信。"
        >
          <span>{phone}</span>
          <Button onClick={() => setModal('phone')}>修改手机号</Button>
        </SettingItem>
        <SettingItem
          name="密码"
          description="定期检查账号安全，不要在演示中输入真实密码。"
        >
          <Button onClick={() => setModal('password')}>修改密码</Button>
        </SettingItem>
      </SettingSection>
      <SettingSection
        title="登录设备"
        description="设备与地点均为演示数据。下线只移除此列表记录。"
      >
        {devices.map((d) => (
          <SettingItem
            key={d.id}
            name={d.name}
            description={`${d.place} · 最近活跃 ${d.time}`}
          >
            {d.id === 'local' ? (
              <Tag>本机</Tag>
            ) : (
              <Button
                onClick={async () => {
                  if (
                    await confirmSettings(
                      '下线该设备？',
                      '下线后，该设备需要重新登录。此操作仅为演示。',
                      '下线设备',
                    )
                  ) {
                    setDevices((all) => all.filter((x) => x.id !== d.id));
                    Message.success('演示：设备已下线');
                  }
                }}
              >
                下线设备
              </Button>
            )}
          </SettingItem>
        ))}
      </SettingSection>
      <ModalForm
        visible={Boolean(modal)}
        settings={modal}
        onClose={() => setModal(undefined)}
        onSaved={(values) => {
          if (typeof values?.phone === 'string') setPhone(values.phone);
        }}
      />
    </>
  );
}
