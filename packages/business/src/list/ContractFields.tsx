import { DatePicker, Form, Input, InputNumber, Select } from '@ds/react-arco';
import { contractTypes, listPeople } from './data';
export interface ContractValues {
  partyA: string;
  partyB: string;
  signedAt: string;
  note: string;
}
export function ContractFields() {
  return (
    <>
      <Form.Item
        field="name"
        label="合同名称"
        rules={[{ required: true, message: '请输入合同名称' }]}
      >
        <Input placeholder="请输入合同名称" maxLength={80} />
      </Form.Item>
      <Form.Item
        field="type"
        label="合同类型"
        rules={[{ required: true, message: '请选择合同类型' }]}
      >
        <Select placeholder="请选择合同类型" options={contractTypes} />
      </Form.Item>
      <Form.Item field="partyA" label="甲方" rules={[{ required: true, message: '请输入甲方' }]}>
        <Input placeholder="请输入甲方" maxLength={80} />
      </Form.Item>
      <Form.Item field="partyB" label="乙方" rules={[{ required: true, message: '请输入乙方' }]}>
        <Input placeholder="请输入乙方" maxLength={80} />
      </Form.Item>
      <Form.Item
        field="amount"
        label="合同金额"
        rules={[{ required: true, message: '请输入合同金额' }]}
      >
        <InputNumber placeholder="请输入合同金额" min={0} precision={2} style={{ width: '100%' }} />
      </Form.Item>
      <Form.Item
        field="signedAt"
        label="签订日期"
        rules={[{ required: true, message: '请选择签订日期' }]}
      >
        <DatePicker format="YYYY-MM-DD" style={{ width: '100%' }} />
      </Form.Item>
      <Form.Item field="owner" label="负责人" rules={[{ required: true, message: '请选择负责人' }]}>
        <Select placeholder="请选择负责人" options={listPeople} />
      </Form.Item>
      <Form.Item field="note" label="备注">
        <Input.TextArea placeholder="请输入备注" maxLength={500} showWordLimit />
      </Form.Item>
    </>
  );
}
