import { useEffect, useState } from 'react';
import { Button, Form, Input, Message, Select } from '@ds/react-arco';
import { makeSettingsMembers, settingsDepartments } from './model';
import { useSettingsState } from './SettingsSession';
export type SettingsModalKind =
  'phone' | 'password' | 'invite' | 'member' | 'role' | 'transfer';
export const settingsModalTitles: Record<SettingsModalKind, string> = {
  phone: '修改手机号（演示）',
  password: '修改密码（演示）',
  invite: '邀请成员（演示）',
  member: '编辑成员',
  role: '新建角色',
  transfer: '转让团队（演示）',
};
// 新所有者只能从已加入、且不是当前所有者的成员里选。
function TransferFields() {
  const [members] = useSettingsState('members', makeSettingsMembers);
  const options = members
    .filter((m) => m.status === '已加入' && m.role !== '所有者')
    .map((m) => m.name);
  return (
    <>
      <p>转让后你将变为管理员，新所有者拥有全部权限。此操作仅为演示。</p>
      <Form.Item
        field="owner"
        label="新所有者"
        rules={[{ required: true, message: '请选择新所有者' }]}
      >
        <Select showSearch placeholder="请选择成员" options={options} />
      </Form.Item>
    </>
  );
}
function PhoneFields() {
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    if (!seconds) return;
    const timer = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [seconds]);
  return (
    <>
      <p>仅使用虚构号码。验证码固定为 123456，不发送短信。</p>
      <Form.Item
        field="phone"
        label="新手机号"
        rules={[
          { required: true, message: '请输入新手机号' },
          { match: /^1\d{10}$/, message: '请输入 11 位手机号' },
        ]}
      >
        <Input placeholder="请输入演示手机号" maxLength={11} />
      </Form.Item>
      <Form.Item
        field="code"
        label="验证码"
        rules={[
          { required: true, message: '请输入验证码' },
          {
            validator: (v, cb) =>
              cb(v === '123456' ? undefined : '演示验证码为 123456'),
          },
        ]}
      >
        <Input
          placeholder="请输入 123456"
          suffix={
            <Button
              size="small"
              type="text"
              disabled={seconds > 0}
              onClick={() => {
                setSeconds(60);
                Message.info('演示：验证码为 123456');
              }}
            >
              {seconds ? `${seconds} 秒后重发` : '获取验证码'}
            </Button>
          }
        />
      </Form.Item>
    </>
  );
}
export function SettingsModalFields({
  kind,
  form,
  roles,
}: {
  kind: SettingsModalKind;
  roles?: string[];
  form: ReturnType<typeof Form.useForm>[0];
}) {
  if (kind === 'phone') return <PhoneFields />;
  if (kind === 'password')
    return (
      <>
        <p>
          仅输入虚构示例密码，不发送、不保存。新密码至少 8 位，包含字母与数字。
        </p>
        <Form.Item
          field="currentPassword"
          label="当前密码"
          rules={[{ required: true, message: '请输入当前示例密码' }]}
        >
          <Input.Password autoComplete="off" />
        </Form.Item>
        <Form.Item
          field="newPassword"
          label="新密码"
          extra="强度要求：至少 8 位，包含字母与数字。"
          rules={[
            { required: true, message: '请输入新示例密码' },
            {
              match: /^(?=.*[A-Za-z])(?=.*\d).{8,}$/,
              message: '至少 8 位，包含字母与数字',
            },
          ]}
        >
          <Input.Password autoComplete="new-password" />
        </Form.Item>
        <Form.Item
          field="confirmPassword"
          label="确认新密码"
          rules={[
            { required: true, message: '请再次输入新示例密码' },
            {
              validator: (v, cb) =>
                cb(
                  v === form.getFieldValue('newPassword')
                    ? undefined
                    : '两次密码不一致',
                ),
            },
          ]}
        >
          <Input.Password autoComplete="new-password" />
        </Form.Item>
      </>
    );
  if (kind === 'role')
    return (
      <Form.Item
        field="name"
        label="角色名称"
        rules={[
          { required: true, message: '请输入角色名称' },
          {
            validator: (value, cb) => {
              const name = String(value ?? '').trim();
              cb(
                !name
                  ? '请输入角色名称'
                  : roles?.includes(name)
                    ? '角色名称已存在'
                    : undefined,
              );
            },
          },
        ]}
      >
        <Input maxLength={30} />
      </Form.Item>
    );
  if (kind === 'transfer') return <TransferFields />;
  return (
    <>
      {kind === 'invite' && (
        <>
          <p>仅填写虚构手机号或邮箱，支持逗号分隔多个，不实际发送邀请。</p>
          <Form.Item
            field="accounts"
            label="手机号或邮箱"
            rules={[
              { required: true, message: '请输入手机号或邮箱' },
              {
                validator: (v: string[] | undefined, cb) =>
                  cb(
                    v?.every(
                      (a) =>
                        /^1\d{10}$/.test(a) ||
                        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(a),
                    )
                      ? undefined
                      : '请输入有效的手机号或邮箱',
                  ),
              },
            ]}
          >
            <Select
              mode="multiple"
              allowCreate
              tokenSeparators={[',', ';', ' ']}
              placeholder="输入后按 Enter 添加"
              options={[]}
            />
          </Form.Item>
        </>
      )}
      <Form.Item
        field="role"
        label="角色"
        rules={[{ required: true, message: '请选择角色' }]}
      >
        <Select options={roles ?? ['管理员', '成员', '访客']} />
      </Form.Item>
      <Form.Item
        field="department"
        label="部门"
        rules={[{ required: true, message: '请选择部门' }]}
      >
        <Select options={settingsDepartments} />
      </Form.Item>
    </>
  );
}
