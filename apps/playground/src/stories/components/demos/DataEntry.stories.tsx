import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  AutoComplete, Button, Cascader, ColorPicker, Form, Input, InputTag, Mentions, Message, Radio, Rate, Select, Slider, Space, TimePicker, Transfer, TreeSelect, Upload, VerificationCode, DatePicker,
} from '@ds/react-arco';
import { DemoPage, Example } from '../../../components/DemoPage';
import { FieldDoc } from '../Field.stories';
import { CheckboxDoc, SwitchDoc } from '../Choice.stories';

const meta: Meta = { title: '基础组件/数据输入' };
export default meta;

export const FieldPage: StoryObj = { name: '输入框 · 选择器 · 数字 · 日期', render: () => <FieldDoc /> };
export const CheckboxPage: StoryObj = { name: '复选框 · 单选框 Checkbox · Radio', render: () => <CheckboxDoc /> };
export const SwitchPage: StoryObj = { name: '开关 Switch', render: () => <SwitchDoc /> };

const tree = [{ key: '0', title: '总部', children: [{ key: '0-0', title: '产品部' }, { key: '0-1', title: '销售部' }] }];

export const FormDemo: StoryObj = {
  name: '表单 Form',
  render: () => (
    <DemoPage
      title="表单 Form"
      desc="输入时校验、改对即消失；点「提交」校验全部并滚到第一个错误；必填 * 在标签前；校验提示由套件统一成通顺中文（behaviors · 表单校验）。"
      follow="form"
    >
      <Example title="水平表单（点「提交」试试校验）">
        <Form layout="horizontal" labelCol={{ span: 5 }} wrapperCol={{ span: 19 }} style={{ maxWidth: 600 }} onSubmit={() => Message.success('已保存')}>
          <Form.Item label="名称" field="name" rules={[{ required: true, message: '请输入名称' }, { maxLength: 20 }]} extra="不超过 20 个字">
            <Input placeholder="请输入名称" />
          </Form.Item>
          <Form.Item label="类型" field="type" rules={[{ required: true, message: '请选择类型' }]}>
            <Select placeholder="请选择类型" options={['企业', '个人']} />
          </Form.Item>
          <Form.Item label="邮箱" field="email" rules={[{ type: 'email' }]} tooltip="用于接收通知">
            <Input placeholder="请输入邮箱" />
          </Form.Item>
          <Form.Item label="日期" field="date">
            <DatePicker style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item label="级别" field="level" initialValue="a">
            <Radio.Group options={[{ label: '普通', value: 'a' }, { label: '重要', value: 'b' }]} />
          </Form.Item>
          <Form.Item wrapperCol={{ offset: 5 }}>
            <Space>
              <Button type="primary" htmlType="submit">提交</Button>
              <Button htmlType="reset">重置</Button>
            </Space>
          </Form.Item>
        </Form>
      </Example>
      <Example title="垂直表单">
        <Form layout="vertical" style={{ maxWidth: 360 }}>
          <Form.Item label="名称" required><Input placeholder="请输入名称" /></Form.Item>
          <Form.Item label="备注"><Input.TextArea placeholder="请输入备注" maxLength={200} showWordLimit /></Form.Item>
        </Form>
      </Example>
    </DemoPage>
  ),
};

export const AutoCompleteDemo: StoryObj = {
  name: '自动补全 AutoComplete',
  render: () => (
    <DemoPage title="自动补全 AutoComplete" follow="">
      <Example title="输入时给出建议"><AutoComplete style={{ width: 280 }} placeholder="请输入" data={['北京', '上海', '广州', '深圳']} /></Example>
    </DemoPage>
  ),
};

export const CascaderDemo: StoryObj = {
  name: '级联选择 Cascader',
  render: () => (
    <DemoPage title="级联选择 Cascader" follow="">
      <Example title="省市区">
        <Cascader
          style={{ width: 280 }}
          placeholder="请选择地区"
          options={[{ value: 'gd', label: '广东', children: [{ value: 'sz', label: '深圳', children: [{ value: 'ns', label: '南山区' }] }] }, { value: 'zj', label: '浙江', children: [{ value: 'hz', label: '杭州' }] }]}
        />
      </Example>
    </DemoPage>
  ),
};

export const ColorPickerDemo: StoryObj = {
  name: '颜色选择器 ColorPicker',
  render: () => (
    <DemoPage title="颜色选择器 ColorPicker" follow="">
      <Example title="基本用法"><ColorPicker defaultValue="#1B66D1" showText /></Example>
    </DemoPage>
  ),
};

export const InputTagDemo: StoryObj = {
  name: '标签输入框 InputTag',
  render: () => (
    <DemoPage title="标签输入框 InputTag" follow="">
      <Example title="回车生成标签"><InputTag style={{ width: 400 }} defaultValue={['标签一', '标签二']} allowClear placeholder="请输入后回车" /></Example>
    </DemoPage>
  ),
};

export const VerificationCodeDemo: StoryObj = {
  name: '验证码输入框 VerificationCode',
  render: () => (
    <DemoPage title="验证码输入框 VerificationCode" follow="">
      <Example title="6 位验证码"><VerificationCode length={6} style={{ width: 320 }} /></Example>
    </DemoPage>
  ),
};

export const MentionsDemo: StoryObj = {
  name: '提及 Mentions',
  render: () => (
    <DemoPage title="提及 Mentions" follow="">
      <Example title="输入 @ 选择成员"><Mentions style={{ width: 400 }} options={['张三', '李四', '王五']} placeholder="输入 @ 提及成员" /></Example>
    </DemoPage>
  ),
};

export const RateDemo: StoryObj = {
  name: '评分 Rate',
  render: () => (
    <DemoPage title="评分 Rate" follow="">
      <Example title="基本 / 半星 / 只读">
        <Space direction="vertical">
          <Rate defaultValue={3} />
          <Rate allowHalf defaultValue={3.5} />
          <Rate readonly defaultValue={4} />
        </Space>
      </Example>
    </DemoPage>
  ),
};

export const SliderDemo: StoryObj = {
  name: '滑动输入条 Slider',
  render: () => (
    <DemoPage title="滑动输入条 Slider" follow="">
      <Example title="单值 / 范围">
        <Space direction="vertical" size={24} style={{ width: 360 }}>
          <Slider defaultValue={40} />
          <Slider range defaultValue={[20, 60]} />
        </Space>
      </Example>
    </DemoPage>
  ),
};

export const TimePickerDemo: StoryObj = {
  name: '时间选择器 TimePicker',
  render: () => (
    <DemoPage title="时间选择器 TimePicker" follow="">
      <Example title="时间 / 时间范围">
        <Space>
          <TimePicker style={{ width: 200 }} />
          <TimePicker.RangePicker style={{ width: 280 }} />
        </Space>
      </Example>
    </DemoPage>
  ),
};

export const TransferDemo: StoryObj = {
  name: '数据穿梭框 Transfer',
  render: () => (
    <DemoPage title="数据穿梭框 Transfer" follow="">
      <Example title="可搜索">
        <Transfer showSearch dataSource={['一', '二', '三', '四', '五'].map((x, i) => ({ key: String(i), value: `选项${x}` }))} defaultTargetKeys={['1']} titleTexts={['待选', '已选']} />
      </Example>
    </DemoPage>
  ),
};

export const TreeSelectDemo: StoryObj = {
  name: '树选择 TreeSelect',
  render: () => (
    <DemoPage title="树选择 TreeSelect" follow="">
      <Example title="单选 / 多选">
        <Space>
          <TreeSelect style={{ width: 240 }} placeholder="请选择部门" treeData={tree} />
          <TreeSelect style={{ width: 300 }} placeholder="请选择部门" treeData={tree} treeCheckable />
        </Space>
      </Example>
    </DemoPage>
  ),
};

export const UploadDemo: StoryObj = {
  name: '上传 Upload',
  render: () => (
    <DemoPage title="上传 Upload" follow="upload">
      <Example title="按钮上传（附件）">
        <Upload action="/" tip="支持 pdf、png，单个不超过 10MB" defaultFileList={[{ uid: '1', name: '合同.pdf', status: 'done' }, { uid: '2', name: '上传失败.png', status: 'error' }]} />
      </Example>
      <Example title="拖拽上传（批量导入）"><Upload drag action="/" tip="支持 xlsx，单次最多 5000 行" /></Example>
      <Example title="图片卡片"><Upload listType="picture-card" action="/" /></Example>
    </DemoPage>
  ),
};
