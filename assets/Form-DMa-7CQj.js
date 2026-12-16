import{j as t,F as e,I as r,B as o}from"./Story-D08SCmFM.js";function l(){return t.jsxs(e,{layout:"vertical",style:{width:240},children:[t.jsx(e.Item,{field:"project",label:"项目名称",rules:[{required:!0,message:"请输入项目名称"}],children:t.jsx(r,{})}),t.jsx(o,{htmlType:"submit",type:"primary",children:"保存"})]})}const m=`import { Form, Input, Button } from '@ds/react-arco';

export default function Example() {
  return (
    <Form layout="vertical" style={{ width: 240 }}>
      <Form.Item
        field="project"
        label="项目名称"
        rules={[{ required: true, message: '请输入项目名称' }]}
      >
        <Input />
      </Form.Item>
      <Button htmlType="submit" type="primary">
        保存
      </Button>
    </Form>
  );
}
`,s={name:"Form",source:"import { Form, Input, Button } from '@ds/react-arco';",sample:'<Form layout="vertical"><Form.Item field="project" label="项目名称"><Input /></Form.Item></Form>',preview:t.jsx(l,{}),code:m,note:"直接提交空表单可以查看字段提示。",groups:[{prop:"layout",title:"标签位置",items:[["上方",'<Form layout="vertical" style={{width:230}}><Form.Item label="名称"><Input /></Form.Item></Form>',t.jsx(e,{layout:"vertical",style:{width:230},children:t.jsx(e.Item,{label:"名称",children:t.jsx(r,{})})})],["左侧",'<Form layout="horizontal" style={{width:230}}><Form.Item label="名称"><Input /></Form.Item></Form>',t.jsx(e,{layout:"horizontal",style:{width:230},children:t.jsx(e.Item,{label:"名称",children:t.jsx(r,{})})})]]}]};export{s as default};
