import{j as e,I as o,B as i,M as l}from"./Story-0KeztqQK.js";import{F as r}from"./index-CC0Nj8Ey.js";import"./isEqualWith-Do_JQrVS.js";import"./index-harkFgqA.js";import"./row-zexRycOa.js";import"./index-DAg5fBB5.js";function m({layout:t="vertical"}){return e.jsxs(r,{onSubmit:()=>l.success("项目已保存"),layout:t,labelCol:{span:8},wrapperCol:{span:16},style:{width:"100%",maxWidth:360},children:[e.jsx(r.Item,{field:"project",label:"项目名称",rules:[{required:!0,message:"请输入项目名称"}],children:e.jsx(o,{placeholder:"请输入项目名称"})}),e.jsx(r.Item,{label:"负责人",field:"owner",initialValue:"林宁",children:e.jsx(o,{})}),e.jsx(i,{style:{width:"fit-content",marginInlineStart:t==="horizontal"?"33.333%":0},htmlType:"submit",type:"primary",children:"保存"})]})}const a=`import { Button, Form, Input, Message } from '@ds/react-arco';

export default function Example() {
  return (
    <Form layout="vertical" onSubmit={() => Message.success('项目已保存')}>
      <Form.Item
        field="project"
        label="项目名称"
        rules={[{ required: true, message: '请输入项目名称' }]}
      >
        <Input placeholder="请输入项目名称" />
      </Form.Item>
      <Form.Item field="owner" label="负责人" initialValue="林宁">
        <Input />
      </Form.Item>
      <Button type="primary" htmlType="submit">
        保存
      </Button>
    </Form>
  );
}
`,I={name:"Form",source:"import { Form, Input, Button, Message } from '@ds/react-arco';",preview:e.jsx(m,{}),code:a,note:"直接提交空表单可以查看字段提示。",skip:["水平表单","垂直表单"],groups:[{minWidth:275,interactive:!0,prop:"layout",title:"标签位置",items:["vertical","horizontal"].map(t=>[t==="vertical"?"上方":"左侧",`<Form layout="${t}" onSubmit={save}>
  <Form.Item label="项目名称" field="project" rules={[{required:true}]}><Input /></Form.Item>
  <Form.Item label="负责人" field="owner" initialValue="林宁"><Input /></Form.Item>
  <Button htmlType="submit" type="primary">保存</Button>
</Form>`,e.jsx(m,{layout:t})])}]};export{I as default};
