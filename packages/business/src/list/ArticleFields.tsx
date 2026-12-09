import { Form, Input, Select } from '@ds/react-arco';
import { articleTypes } from './data';
export function ArticleFields() {
  return (
    <>
      <Form.Item field="name" label="标题" rules={[{ required: true, message: '请输入标题' }]}>
        <Input placeholder="请输入标题" maxLength={80} />
      </Form.Item>
      <Form.Item
        field="category"
        label="分类"
        initialValue="公告"
        rules={[{ required: true, message: '请选择分类' }]}
      >
        <Select options={articleTypes} />
      </Form.Item>
      <Form.Item field="body" label="正文" rules={[{ required: true, message: '请输入正文' }]}>
        <Input.TextArea
          placeholder="请输入正文"
          maxLength={5000}
          showWordLimit
          autoSize={{ minRows: 6, maxRows: 12 }}
        />
      </Form.Item>
    </>
  );
}
