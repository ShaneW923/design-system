import{j as e,F as r,I as o,B as a,M as m}from"./Story-DSuaXLQp.js";function l({layout:t="vertical"}){return e.jsxs(r,{onSubmit:()=>m.success("项目已保存"),layout:t,labelCol:{span:8},wrapperCol:{span:16},style:{width:"100%",maxWidth:360},children:[e.jsx(r.Item,{field:"project",label:"项目名称",rules:[{required:!0,message:"请输入项目名称"}],children:e.jsx(o,{placeholder:"请输入项目名称"})}),e.jsx(r.Item,{label:"负责人",field:"owner",initialValue:"林宁",children:e.jsx(o,{})}),e.jsx(a,{style:{width:"fit-content",marginInlineStart:t==="horizontal"?"33.333%":0},htmlType:"submit",type:"primary",children:"保存"})]})}const i=`import { Form, Input, Button, Message } from '@ds/react-arco';

export default function Example({ layout = 'vertical' }: { layout?: 'vertical' | 'horizontal' }) {
  return (
    <Form
      onSubmit={() => Message.success('项目已保存')}
      layout={layout}
      labelCol={{ span: 8 }}
      wrapperCol={{ span: 16 }}
      style={{ width: '100%', maxWidth: 360 }}
    >
      <Form.Item
        field="project"
        label="项目名称"
        rules={[{ required: true, message: '请输入项目名称' }]}
      >
        <Input placeholder="请输入项目名称" />
      </Form.Item>
      <Form.Item label="负责人" field="owner" initialValue="林宁">
        <Input />
      </Form.Item>
      <Button
        style={{ width: 'fit-content', marginInlineStart: layout === 'horizontal' ? '33.333%' : 0 }}
        htmlType="submit"
        type="primary"
      >
        保存
      </Button>
    </Form>
  );
}
`,s={name:"Form",source:"import { Form, Input, Button, Message } from '@ds/react-arco';",sample:'<Form layout="vertical"><Form.Item field="project" label="项目名称"><Input /></Form.Item></Form>',preview:e.jsx(l,{}),code:i,note:"直接提交空表单可以查看字段提示。",groups:[{minWidth:275,interactive:!0,prop:"layout",title:"标签位置",items:["vertical","horizontal"].map(t=>[t==="vertical"?"上方":"左侧",`<Form layout="${t}" onSubmit={save}>
  <Form.Item label="项目名称" field="project" rules={[{required:true}]}><Input /></Form.Item>
  <Form.Item label="负责人" field="owner" initialValue="林宁"><Input /></Form.Item>
  <Button htmlType="submit" type="primary">保存</Button>
</Form>`,e.jsx(l,{layout:t})])}]};export{s as default};
