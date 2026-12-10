import { useSettingsState } from './SettingsSession';
import { useEffect, useRef, useState } from 'react';
import { Button, Empty, Form, Input, Message, Select } from '@ds/react-arco';
import { useFormActions } from '../form/useFormActions';
import { FormSection } from '../form/blocks/FormSection';
import { ModalForm } from '../form/ModalForm';
import { SettingItem } from './blocks/SettingItem';
import { SettingSection } from './blocks/SettingSection';
import { SettingsImageUpload } from './blocks/SettingsImageUpload';
import { DangerZone } from './blocks/DangerZone';
import { confirmSettings } from './actions';
import { makeSettingsMembers } from './model';
export function TeamSettings({
  editable,
  onDirtyChange,
  failFirstSave,
}: {
  editable: boolean;
  onDirtyChange: (dirty: boolean) => void;
  failFirstSave?: boolean;
}) {
  const [team, setTeam] = useSettingsState<Record<string, unknown>>('team', {
    name: '协作团队',
    industry: '企业服务',
    size: '21～50 人',
    contact: '林一',
    bio: '让团队协作更清晰。',
  });
  const [, setMembers] = useSettingsState('members', makeSettingsMembers);
  const [transfer, setTransfer] = useState(false),
    [deleted, setDeleted] = useState(false);
  const failed = useRef(false);
  const actions = useFormActions(
    team,
    () => {
      actions.form.setFieldsValue(team);
      actions.markSaved();
      onDirtyChange(false);
    },
    {
      stay: true,
      successMessage: '已保存',
      failureMessage: '保存失败，请重试',
      save: async (values) => {
        await new Promise((r) => setTimeout(r, 450));
        if (failFirstSave && !failed.current) {
          failed.current = true;
          throw new Error('demo save failure');
        }
        setTeam(values);
      },
    },
  );
  useEffect(() => {
    actions.form.setFieldsValue(team);
  }, [team]);
  useEffect(() => {
    onDirtyChange(actions.dirty);
  }, [actions.dirty]);
  if (deleted)
    return (
      <SettingSection title="团队已删除（演示）">
        <Empty description="当前为本地演示，未删除真实团队。" />
        <Button onClick={() => setDeleted(false)}>恢复演示团队</Button>
      </SettingSection>
    );
  if (!editable)
    return (
      <SettingSection title="团队资料" description="仅管理员可修改团队信息。">
        <SettingItem name="团队名称">{String(team.name)}</SettingItem>
        <SettingItem name="所属行业">{String(team.industry)}</SettingItem>
        <SettingItem name="团队规模">{String(team.size)}</SettingItem>
        <SettingItem name="联系人">{String(team.contact)}</SettingItem>
        <SettingItem name="简介">{String(team.bio)}</SettingItem>
      </SettingSection>
    );
  return (
    <>
      <Form
        form={actions.form}
        layout="vertical"
        onValuesChange={actions.changed}
      >
        <FormSection title="团队资料" columns={2}>
          <Form.Item field="logo" label="团队标识">
            <SettingsImageUpload logo />
          </Form.Item>
          <Form.Item
            field="name"
            label="团队名称"
            rules={[
              { required: true, message: '请输入团队名称' },
              {
                validator: (value, cb) =>
                  cb(String(value ?? '').trim() ? undefined : '请输入团队名称'),
              },
              {
                validateTrigger: 'onBlur',
                validator: async (value, cb) => {
                  await new Promise((r) => setTimeout(r, 300));
                  cb(
                    ['示例团队', '研发团队'].includes(value) &&
                      value !== team.name
                      ? '团队名称已存在'
                      : undefined,
                  );
                },
              },
            ]}
          >
            <Input maxLength={50} />
          </Form.Item>
          <Form.Item field="industry" label="所属行业">
            <Select options={['企业服务', '信息技术', '其他']} />
          </Form.Item>
          <Form.Item field="size" label="团队规模">
            <Select options={['1～20 人', '21～50 人', '51～200 人']} />
          </Form.Item>
          <Form.Item field="contact" label="联系人">
            <Select options={['林一', '周宁', '陈禾', '许川']} />
          </Form.Item>
          <Form.Item field="bio" label="简介">
            <Input.TextArea maxLength={200} showWordLimit />
          </Form.Item>
          {/* 只有一个分组：保存放卡片底部，不用吸底栏 */}
          <div className="ds-settings-actions" style={{ gridColumn: '1 / -1' }}>
            <Button onClick={actions.cancel}>取消</Button>
            <Button
              type="primary"
              disabled={!actions.dirty}
              loading={actions.saving}
              onClick={actions.submit}
            >
              保存
            </Button>
          </div>
        </FormSection>
      </Form>
      <DangerZone
        teamName={String(team.name)}
        onDelete={() => {
          onDirtyChange(false);
          setDeleted(true);
        }}
        onTransfer={() => setTransfer(true)}
      />
      <ModalForm
        visible={transfer}
        settings="transfer"
        onClose={() => setTransfer(false)}
        onSaved={async (values) => {
          if (
            await confirmSettings(
              '确认转让团队？',
              `将团队转让给${values?.owner}后，该成员拥有全部权限。`,
              '转让团队',
            )
          ) {
            // 转让改的是成员角色：原所有者变管理员，新所有者获得全部权限。
            setMembers((list) =>
              list.map((m) =>
                m.name === values?.owner
                  ? { ...m, role: '所有者' }
                  : m.role === '所有者'
                    ? { ...m, role: '管理员' }
                    : m,
              ),
            );
            Message.success(`演示：团队已转让给${values?.owner}`);
          }
        }}
      />
    </>
  );
}
