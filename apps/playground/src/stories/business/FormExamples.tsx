import { useState } from 'react';
import {
  AnchorLayout,
  EditableTable,
  editableRowsError,
  FieldLabel,
  FormList,
  FormSection,
  ModalForm,
  RepeatGroup,
  StickyFooter,
  makeCustomers,
} from '@ds/business';
import { Button, Form, Input, Space } from '@ds/react-arco';

export function ModalFormTry({ drawer, wide }: { drawer?: boolean; wide?: boolean }) {
  const [state, setState] = useState({ visible: false, edit: false });
  return (
    <Space>
      <Button type="primary" onClick={() => setState({ visible: true, edit: false })}>
        {wide ? '新建项目' : '新建客户'}
      </Button>
      {!wide && <Button onClick={() => setState({ visible: true, edit: true })}>编辑客户</Button>}
      <ModalForm
        drawer={drawer}
        wide={wide}
        visible={state.visible}
        initial={state.edit ? makeCustomers(1)[0] : undefined}
        onClose={() => setState({ visible: false, edit: false })}
      />
    </Space>
  );
}

export function EditableExample({ mode = 'all' }: { mode?: 'all' | 'row' }) {
  const [form] = Form.useForm();
  return (
    <Form
      form={form}
      layout="vertical"
      initialValues={{
        members: [
          { id: '1', name: '林一', role: '设计' },
          { id: '2', name: '陈二', role: '开发' },
        ],
      }}
    >
      <Form.Item
        field="members"
        rules={[{ validator: (rows, callback) => callback(editableRowsError(rows)) }]}
      >
        <EditableTable mode={mode} max={3} />
      </Form.Item>
      <Button onClick={() => form.validate().catch(() => undefined)}>校验成员</Button>
    </Form>
  );
}

export function ListExample() {
  return (
    <Form layout="vertical">
      <FormList field="contacts" name="联系人" max={3}>
        {(field, index, actions) => (
          <div className="ds-form-list-row">
            <Form.Item label="姓名" field={`${field}.name`}>
              <Input placeholder="请输入姓名" />
            </Form.Item>
            <div style={{ paddingTop: 30 }}>{actions}</div>
          </div>
        )}
      </FormList>
    </Form>
  );
}

export function RepeatExample() {
  return (
    <Form layout="vertical">
      <RepeatGroup field="members" name="成员" max={3}>
        {(field) => (
          <Form.Item label="姓名" field={`${field}.name`}>
            <Input placeholder="请输入姓名" />
          </Form.Item>
        )}
      </RepeatGroup>
    </Form>
  );
}

export function SectionExample() {
  return (
    <Form layout="vertical">
      <FormSection
        title="项目信息"
        description="填写基础资料"
        notice="请先确认项目范围。"
        columns={2}
      >
        <Form.Item label="项目名称">
          <Input placeholder="请输入项目名称" />
        </Form.Item>
        <Form.Item label="负责人">
          <Input placeholder="请输入负责人" />
        </Form.Item>
      </FormSection>
    </Form>
  );
}

export function AnchorExample() {
  return (
    <AnchorLayout items={[{ id: 'anchor-sample', title: '项目信息' }]}>
      <div id="anchor-sample" style={{ flex: 1 }}>
        <SectionExample />
      </div>
    </AnchorLayout>
  );
}

export function FooterExample() {
  return (
    <StickyFooter>
      <Button>取消</Button>
      <Button type="primary">保存</Button>
    </StickyFooter>
  );
}

export function LabelExample() {
  return <FieldLabel help="最多 50 个字，用于识别项目。">项目名称</FieldLabel>;
}
