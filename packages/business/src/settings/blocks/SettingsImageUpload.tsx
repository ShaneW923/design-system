import { useState, type CSSProperties } from 'react';
import { Message, Upload } from '@ds/react-arco';
import { PersonAvatar } from '../../blocks/cells/PersonAvatar';
import { ListMedia } from '../../list/blocks/MediaProvider';
export function SettingsImageUpload({
  name = '林一',
  logo,
  value,
  onChange,
  className,
  style,
}: {
  name?: string;
  logo?: boolean;
  value?: string;
  onChange?: (src: string) => void;
  className?: string;
  style?: CSSProperties;
}) {
  const [src, setSrc] = useState<string>();
  return (
    <div className={`ds-settings-upload ${className ?? ''}`} style={style}>
      <Upload
        listType="picture-card"
        showUploadList={false}
        beforeUpload={(file) => {
          if (!['image/jpeg', 'image/png'].includes(file.type)) {
            Message.error('请选择 JPG 或 PNG 图片');
            return false;
          }
          if (file.size > 2 * 1024 * 1024) {
            Message.error('图片不能超过 2MB');
            return false;
          }
          const reader = new FileReader();
          reader.onload = () => {
            const next = String(reader.result);
            setSrc(next);
            onChange?.(next);
          };
          reader.readAsDataURL(file);
          return false;
        }}
      >
        <button
          type="button"
          className="ds-settings-upload-button"
          aria-label={logo ? '上传团队标识' : '上传头像'}
        >
          {logo ? (
            <ListMedia
              media={{ key: 'team-logo', src: value ?? src, alt: '团队标识' }}
            />
          ) : (
            <PersonAvatar name={name} src={value ?? src} size={48} />
          )}
          <span>更换{logo ? '标识' : '头像'}</span>
        </button>
      </Upload>
      <p className="ds-text-body-small">JPG / PNG，不超过 2MB，仅本地预览</p>
    </div>
  );
}
