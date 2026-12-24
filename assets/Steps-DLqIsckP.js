import{j as t,au as e,r as i}from"./Story-DSuaXLQp.js";import{A as o}from"./AdaptiveSteps-xyKZ0AA1.js";function n(){return t.jsxs(e,{current:2,style:{width:"94%"},children:[t.jsx(e.Step,{title:"填写"}),t.jsx(e.Step,{title:"核对"}),t.jsx(e.Step,{title:"提交"})]})}const S=`import { Steps } from '@ds/react-arco';

export default function Example() {
  return (
    <Steps current={2} style={{ width: '94%' }}>
      <Steps.Step title="填写" />
      <Steps.Step title="核对" />
      <Steps.Step title="提交" />
    </Steps>
  );
}
`;function a({type:r}){const[s,p]=i.useState(2);return t.jsxs("div",{children:[t.jsxs(o,{type:r,current:s,onChange:p,children:[t.jsx(e.Step,{title:"提交"}),t.jsx(e.Step,{title:"审核"}),t.jsx(e.Step,{title:"完成"})]}),t.jsx("div",{"aria-live":"polite",style:{marginTop:16,padding:12,background:"var(--ds-color-background-secondary)",color:"var(--ds-color-text-medium)"},children:["林宁已提交报销申请。","报销申请已转交部门负责人审核。","审批已通过，款项已到账。"][s-1]})]})}const d={name:"Steps",source:"import { Steps } from '@ds/react-arco';",sample:'<Steps current={2} style={{width:"94%"}}><Steps.Step title="填写" /><Steps.Step title="核对" /><Steps.Step title="提交" /></Steps>',preview:t.jsx(n,{}),code:S,note:"核对是当前步骤，提交仍未开始。",groups:[{minWidth:496,interactive:!0,prop:"type",title:"类型",items:["default","dot","arrow"].map((r,s)=>[["默认","点状","箭头"][s],`<Steps type="${r}" current={current} onChange={setCurrent}><Steps.Step title="提交"/><Steps.Step title="审核"/><Steps.Step title="完成"/></Steps>`,t.jsx(a,{type:r})])}]};export{d as default};
