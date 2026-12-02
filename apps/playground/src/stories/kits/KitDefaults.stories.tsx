import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button, Card, Form, Input, InputNumber, Select, Table } from '@ds/react-arco';

const meta: Meta = {
  title: 'Kits/React Arco',
};
export default meta;

/**
 * 套件在 ThemeProvider 里统一设置的交互默认值（DESIGN.md · behaviors / content）：
 *   - 提交时滚到第一个错误；
 *   - 校验提示换成通顺的中文；
 *   - Spin 延迟 300ms。
 * 这个表单的规则都没写 message，看到的就是套件的默认提示。
 */
export const Defaults: StoryObj = {
  name: '交互默认值',
  render: () => (
    <>
      <h1 className="pg-h1">Arco 套件 · 交互默认值</h1>
      <p className="pg-lead">
        下面的表单规则都没写 message，显示的是套件统一替换后的校验提示。直接点「提交」，应滚到第一个错误并显示提示。
      </p>
      <Card style={{ maxWidth: 560 }}>
        <Form layout="vertical" onSubmit={() => undefined}>
          <Form.Item label="名称" field="name" rules={[{ required: true }, { maxLength: 10 }]}>
            <Input placeholder="请输入名称" />
          </Form.Item>
          <Form.Item label="类型" field="type" rules={[{ required: true }]}>
            <Select placeholder="请选择类型" options={['甲', '乙']} />
          </Form.Item>
          <Form.Item label="数量" field="count" rules={[{ type: 'number', min: 1, max: 99 }]}>
            <InputNumber placeholder="请输入数量" />
          </Form.Item>
          <Form.Item label="邮箱" field="email" rules={[{ type: 'email' }]}>
            <Input placeholder="请输入邮箱" />
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit">
              提交
            </Button>
          </Form.Item>
        </Form>
      </Card>
      <h2 className="pg-h2" style={{ marginTop: 32 }}>表格空单元格</h2>
      <p className="pg-lead">「负责人」为空的单元格应显示「-」。</p>
      <Table
        style={{ maxWidth: 560 }}
        rowKey="id"
        pagination={false}
        columns={[
          { title: '名称', dataIndex: 'name' },
          { title: '负责人', dataIndex: 'owner' },
        ]}
        data={[
          { id: 1, name: '甲', owner: '张三' },
          { id: 2, name: '乙', owner: '' },
          { id: 3, name: '丙' },
        ]}
      />
    </>
  ),
};
