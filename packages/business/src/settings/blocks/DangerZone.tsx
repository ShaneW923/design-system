import { useState, type CSSProperties } from 'react';
import { Button, Input, Modal, Message } from '@ds/react-arco';
import { SettingSection } from './SettingSection';
import { SettingItem } from './SettingItem';
export function DangerZone({
  teamName,
  onDelete,
  onTransfer,
  className,
  style,
}: {
  teamName: string;
  onDelete?: () => void;
  onTransfer?: () => void;
  className?: string;
  style?: CSSProperties;
}) {
  const [visible, setVisible] = useState(false),
    [name, setName] = useState('');
  return (
    <SettingSection
      title="危险操作"
      className={`ds-settings-danger ${className ?? ''}`}
      style={style}
      description="请确认影响范围后操作。当前操作仅为本地演示。"
    >
      {onTransfer && (
        <SettingItem
          name="转让团队"
          description="转让后，新所有者将拥有团队全部管理权限。"
        >
          <Button type="outline" status="danger" onClick={onTransfer}>
            转让团队
          </Button>
        </SettingItem>
      )}
      <SettingItem
        name="删除团队"
        description="删除后团队资料不可恢复，成员将无法访问团队数据。"
      >
        <Button
          type="outline"
          status="danger"
          onClick={() => {
            setName('');
            setVisible(true);
          }}
        >
          删除团队
        </Button>
      </SettingItem>
      <Modal
        visible={visible}
        title="删除团队？"
        okText="删除团队"
        cancelText="取消"
        style={{ maxWidth: 'calc(100vw - 32px)' }}
        autoFocus={false}
        afterOpen={() =>
          document
            .querySelector<HTMLInputElement>('.ds-settings-team-name input')
            ?.focus()
        }
        okButtonProps={{ status: 'danger', disabled: name !== teamName }}
        onCancel={() => setVisible(false)}
        onOk={() => {
          onDelete?.();
          setVisible(false);
          Message.success('演示：团队已删除');
        }}
      >
        <p>删除后团队资料不可恢复。请输入团队名称「{teamName}」确认。</p>
        <Input
          className="ds-settings-team-name"
          aria-label="输入团队名称确认"
          value={name}
          onChange={setName}
        />
      </Modal>
    </SettingSection>
  );
}
