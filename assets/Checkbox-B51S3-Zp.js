import{j as e,S as n,ad as r,ac as t,r as l}from"./Story-DT2heVNY.js";function d(){return e.jsxs(n,{direction:"vertical",children:[e.jsx(r.Group,{options:["按日","按周"],defaultValue:"按周"}),e.jsx(t,{defaultChecked:!0,children:"同时发送邮件"})]})}const s=`import { Checkbox, Radio, Space } from '@ds/react-arco';

export default function Example() {
  return (
    <Space direction="vertical">
      <Radio.Group options={['按日', '按周']} defaultValue="按周" />
      <Checkbox defaultChecked>同时发送邮件</Checkbox>
    </Space>
  );
}
`;function p(){const[o,a]=l.useState(["邮件"]),c=["邮件","短信"];return e.jsxs("div",{style:{display:"grid",gap:"var(--ds-space-4)"},children:[e.jsx(t,{indeterminate:o.length>0&&o.length<c.length,checked:o.length===c.length,onChange:i=>a(i?c:[]),children:"全选"}),e.jsx(t.Group,{direction:"vertical",value:o,options:c,onChange:a})]})}const u={name:"Checkbox",source:"import { Checkbox, Radio, Space } from '@ds/react-arco';",preview:e.jsx(d,{}),code:s,note:"发送频率互斥，邮件通知独立勾选。",skip:["基本用法","全选与半选"],groups:[{interactive:!0,prop:"checked",title:"选中状态",items:[["默认未选","<Checkbox>邮件</Checkbox>",e.jsx(t,{children:"邮件"})],["默认选中","<Checkbox defaultChecked>邮件</Checkbox>",e.jsx(t,{defaultChecked:!0,children:"邮件"})],["默认部分选中","<Checkbox checked={all} indeterminate={partial} onChange={toggleAll}>全选</Checkbox>",e.jsx(p,{})],["单选",'<Radio.Group direction="vertical" options={["按日", "按周"]} defaultValue="按日" />',e.jsx(r.Group,{direction:"vertical",options:["按日","按周"],defaultValue:"按日"})]]}]};export{u as default};
