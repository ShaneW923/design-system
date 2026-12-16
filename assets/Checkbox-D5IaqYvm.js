import{j as e,S as t,aA as c,am as o}from"./Story-D08SCmFM.js";function a(){return e.jsxs(t,{direction:"vertical",children:[e.jsx(c.Group,{options:["按日","按周"],defaultValue:"按周"}),e.jsx(o,{defaultChecked:!0,children:"同时发送邮件"})]})}const r=`import { Checkbox, Radio, Space } from '@ds/react-arco';

export default function Example() {
  return (
    <Space direction="vertical">
      <Radio.Group options={['按日', '按周']} defaultValue="按周" />
      <Checkbox defaultChecked>同时发送邮件</Checkbox>
    </Space>
  );
}
`,i={name:"Checkbox",source:"import { Checkbox, Radio, Space } from '@ds/react-arco';",sample:'<Space direction="vertical"><Radio.Group options={["按日","按周"]} defaultValue="按周" /><Checkbox defaultChecked>同时发送邮件</Checkbox></Space>',preview:e.jsx(a,{}),code:r,note:"发送频率互斥，邮件通知独立勾选。",groups:[{prop:"checked",title:"选中状态",items:[["未选","<Checkbox>邮件</Checkbox>",e.jsx(o,{children:"邮件"})],["已选","<Checkbox defaultChecked>邮件</Checkbox>",e.jsx(o,{defaultChecked:!0,children:"邮件"})],["部分选中","<Checkbox indeterminate>全选</Checkbox>",e.jsx(o,{indeterminate:!0,children:"全选"})],["单选","<Radio defaultChecked>按日</Radio>",e.jsx(c,{defaultChecked:!0,children:"按日"})]]}]};export{i as default};
