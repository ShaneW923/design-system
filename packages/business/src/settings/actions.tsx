import type { ReactNode } from 'react';
import { Modal } from '@ds/react-arco';
import { IconExclamationCircleFill } from '@ds/react-arco/icon';
export function confirmSettings(
  title: string,
  content: ReactNode,
  action: string,
  danger = false,
) {
  return new Promise<boolean>((resolve) =>
    Modal.confirm({
      title,
      content,
      okText: action,
      cancelText: action === '放弃修改' ? '继续编辑' : '取消',
      autoFocus: false,
      className: 'ds-settings-confirm',
      style: { maxWidth: 'calc(100vw - 32px)' },
      icon: (
        <IconExclamationCircleFill
          style={{ color: 'var(--ds-color-text-warning)' }}
        />
      ),
      okButtonProps: danger ? { status: 'danger' } : undefined,
      afterOpen: () =>
        document
          .querySelector<HTMLButtonElement>(
            '.ds-settings-confirm .arco-btn-secondary',
          )
          ?.focus(),
      onOk: () => resolve(true),
      onCancel: () => resolve(false),
    }),
  );
}
export const discardSettings = (dirty: boolean) =>
  dirty
    ? confirmSettings(
        '放弃未保存的修改？',
        '离开后，已填写的内容不会保存。',
        '放弃修改',
      )
    : Promise.resolve(true);
