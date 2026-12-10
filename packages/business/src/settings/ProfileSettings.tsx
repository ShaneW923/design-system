import { useSettingsState } from './SettingsSession';
import { useRef, useState } from 'react';
import { Form, Input } from '@ds/react-arco';
import { FormSection } from '../form/blocks/FormSection';
import { SettingItem } from './blocks/SettingItem';
import { EditableSettingSection } from './blocks/EditableSettingSection';
import { SettingsImageUpload } from './blocks/SettingsImageUpload';
import { PersonAvatar } from '../blocks/cells/PersonAvatar';
import { discardSettings } from './actions';
export function ProfileSettings({
  onDirtyChange,
}: {
  onDirtyChange: (dirty: boolean) => void;
}) {
  const [editing, setEditing] = useState<string>(),
    dirty = useRef(false);
  const [profile, setProfile] = useSettingsState<Record<string, unknown>>(
    'profile',
    {
      name: '林一',
      title: '体验设计师',
      avatar: undefined,
    },
  );
  const [bio, setBio] = useSettingsState<Record<string, unknown>>('bio', {
    bio: '关注协作流程与数据产品体验。',
  });
  const changed = (next: boolean) => {
    dirty.current = next;
    onDirtyChange(next);
  };
  const edit = async (key: string) => {
    if (await discardSettings(dirty.current)) {
      changed(false);
      setEditing(key);
    }
  };
  const close = () => {
    changed(false);
    setEditing(undefined);
  };
  return (
    <>
      <EditableSettingSection
        title="基本资料"
        values={profile}
        editing={editing === 'profile'}
        onEdit={() => void edit('profile')}
        onClose={close}
        onSave={setProfile}
        onDirtyChange={changed}
        read={
          <>
            <SettingItem name="头像">
              <PersonAvatar
                name={String(profile.name)}
                src={profile.avatar as string | undefined}
                size={48}
              />
            </SettingItem>
            <SettingItem name="姓名">{String(profile.name)}</SettingItem>
            <SettingItem name="职位">{String(profile.title)}</SettingItem>
            <SettingItem name="部门" description="由管理员维护">
              设计
            </SettingItem>
          </>
        }
      >
        {() => (
          <>
            <Form.Item field="avatar" label="头像">
              <SettingsImageUpload />
            </Form.Item>
            <FormSection columns={2} card={false}>
              <Form.Item
                field="name"
                label="姓名"
                rules={[{ required: true, message: '请输入姓名' }]}
              >
                <Input maxLength={30} />
              </Form.Item>
              <Form.Item field="title" label="职位">
                <Input maxLength={50} />
              </Form.Item>
              <Form.Item label="部门" extra="由管理员维护">
                <Input value="设计" readOnly />
              </Form.Item>
            </FormSection>
          </>
        )}
      </EditableSettingSection>
      <EditableSettingSection
        title="个人简介"
        description="介绍你的职责与关注方向。"
        values={bio}
        editing={editing === 'bio'}
        onEdit={() => void edit('bio')}
        onClose={close}
        onSave={setBio}
        onDirtyChange={changed}
        read={<SettingItem name="简介">{String(bio.bio) || '—'}</SettingItem>}
      >
        {() => (
          <Form.Item field="bio" label="个人简介">
            <Input.TextArea maxLength={200} showWordLimit />
          </Form.Item>
        )}
      </EditableSettingSection>
    </>
  );
}
