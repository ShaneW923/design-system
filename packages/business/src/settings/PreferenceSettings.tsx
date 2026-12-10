import { useSettingsState } from './SettingsSession';
import { useState } from 'react';
import { Message, Radio, Select } from '@ds/react-arco';
import type { ShellThemePreference } from '../shell/blocks/UserMenu';
import { SettingSection } from './blocks/SettingSection';
import { SettingItem } from './blocks/SettingItem';
export function PreferenceSettings({
  theme,
  onThemeChange,
}: {
  theme: ShellThemePreference;
  onThemeChange: (theme: ShellThemePreference) => void;
}) {
  const [language, setLanguage] = useSettingsState('language', '简体中文'),
    [zone, setZone] = useSettingsState('timezone', 'Asia/Shanghai');
  const [date, setDate] = useSettingsState('date-format', '2026-12-10');
  return (
    <SettingSection
      title="显示与地区"
      description="修改后立即生效。"
    >
      <SettingItem name="主题" description="也可以在右上角个人菜单中切换。">
        <Radio.Group
          aria-label="主题"
          value={theme}
          onChange={onThemeChange}
          options={[
            { label: '跟随系统', value: 'system' },
            { label: '亮色', value: 'light' },
            { label: '暗色', value: 'dark' },
          ]}
        />
      </SettingItem>
      <SettingItem name="语言" description="示例界面保持简体中文。">
        <Select
          aria-label="语言"
          value={language}
          options={['简体中文', 'English']}
          onChange={(v) => {
            setLanguage(v);
            Message.info('演示：语言偏好已保存');
          }}
        />
      </SettingItem>
      <SettingItem name="时区">
        <Select
          aria-label="时区"
          value={zone}
          options={[
            { value: 'Asia/Shanghai', label: '(UTC+08:00) 北京、上海' },
            { value: 'Asia/Tokyo', label: '(UTC+09:00) 东京' },
            { value: 'UTC', label: '(UTC+00:00) 协调世界时' },
          ]}
          style={{ width: 200 }}
          onChange={(v) => {
            setZone(v);
            Message.success('已保存');
          }}
        />
      </SettingItem>
      <SettingItem name="日期格式">
        <Select
          aria-label="日期格式"
          value={date}
          options={['2026-12-10', '2026/12/10', '12月10日']}
          onChange={(v) => {
            setDate(v);
            Message.success('已保存');
          }}
        />
      </SettingItem>
    </SettingSection>
  );
}
