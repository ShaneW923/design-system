import type { CSSProperties, ReactNode } from 'react';
import { Button, Form, Input, Select } from '@ds/react-arco';
import { PageContainer } from '../blocks/PageContainer';
import { FormSection } from './blocks/FormSection';
import { RepeatGroup } from './blocks/RepeatGroup';
import { FormList } from './blocks/FormList';
import { StickyFooter } from './blocks/StickyFooter';
import { useFormActions } from './useFormActions';

export interface NestedFormPageProps {
  className?: string;
  style?: CSSProperties;
  extra?: ReactNode;
}

export function NestedFormPage({ className, style, extra }: NestedFormPageProps = {}) {
  const { form, saving, changed, cancel, submit } = useFormActions();
  return (
    <div className={`ds-form-page ${className ?? ''}`} style={style}>
      <PageContainer title="项目成员" onBack={cancel}>
        <Form form={form} layout="vertical" onValuesChange={changed} style={{ maxWidth: 960 }}>
          <FormSection
            title="成员信息"
            notice="每位成员可以负责多个模块，删除已填写分组前需要确认。"
          >
            <RepeatGroup field="members" name="成员" max={3}>
              {(field) => (
                <>
                  <div
                    className="ds-form-grid ds-form-grid-2"
                    style={{ display: 'grid', gap: '0 24px' }}
                  >
                    <Form.Item
                      label="姓名"
                      field={`${field}.name`}
                      rules={[{ required: true, message: '请输入姓名' }]}
                    >
                      <Input placeholder="请输入姓名" />
                    </Form.Item>
                    <Form.Item
                      label="角色"
                      field={`${field}.role`}
                      rules={[{ required: true, message: '请选择角色' }]}
                    >
                      <Select placeholder="请选择角色" options={['设计', '开发', '测试']} />
                    </Form.Item>
                    <Form.Item label="联系方式" field={`${field}.phone`}>
                      <Input placeholder="请输入联系方式" />
                    </Form.Item>
                  </div>
                  <FormList field={`${field}.modules`} name="负责模块" max={3}>
                    {(module, index, actions) => (
                      <div className="ds-form-list-row">
                        <Form.Item
                          label="负责模块"
                          field={`${module}.name`}
                          rules={[{ required: true, message: '请输入负责模块' }]}
                        >
                          <Input placeholder="请输入负责模块" />
                        </Form.Item>
                        <div style={{ paddingTop: 30 }}>{actions}</div>
                      </div>
                    )}
                  </FormList>
                </>
              )}
            </RepeatGroup>
          </FormSection>
          {extra}
        </Form>
      </PageContainer>
      <StickyFooter>
        <Button onClick={cancel}>取消</Button>
        <Button type="primary" loading={saving} onClick={submit}>
          创建
        </Button>
      </StickyFooter>
    </div>
  );
}
