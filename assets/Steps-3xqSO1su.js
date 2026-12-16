import{j as t,aL as e}from"./Story-D08SCmFM.js";function p(){return t.jsxs(e,{current:2,style:{width:"94%"},children:[t.jsx(e.Step,{title:"填写"}),t.jsx(e.Step,{title:"核对"}),t.jsx(e.Step,{title:"提交"})]})}const s=`import { Steps } from '@ds/react-arco';

export default function Example() {
  return (
    <Steps current={2} style={{ width: '94%' }}>
      <Steps.Step title="填写" />
      <Steps.Step title="核对" />
      <Steps.Step title="提交" />
    </Steps>
  );
}
`,i={name:"Steps",source:"import { Steps } from '@ds/react-arco';",sample:'<Steps current={2} style={{width:"94%"}}><Steps.Step title="填写" /><Steps.Step title="核对" /><Steps.Step title="提交" /></Steps>',preview:t.jsx(p,{}),code:s,note:"核对是当前步骤，提交仍未开始。",groups:[{prop:"type",title:"类型",items:[["默认",'<Steps type="default" style={{width:224}}><Steps.Step title="提交" /><Steps.Step title="审核" /></Steps>',t.jsxs(e,{type:"default",style:{width:224},children:[t.jsx(e.Step,{title:"提交"}),t.jsx(e.Step,{title:"审核"})]})],["点状",'<Steps type="dot" style={{width:224}}><Steps.Step title="提交" /><Steps.Step title="审核" /></Steps>',t.jsxs(e,{type:"dot",style:{width:224},children:[t.jsx(e.Step,{title:"提交"}),t.jsx(e.Step,{title:"审核"})]})],["箭头",'<Steps type="arrow" style={{width:260}}><Steps.Step title="提交" /><Steps.Step title="审核" /></Steps>',t.jsxs(e,{type:"arrow",style:{width:260},children:[t.jsx(e.Step,{title:"提交"}),t.jsx(e.Step,{title:"审核"})]})]]}]};export{i as default};
