import{j as e,b3 as i}from"./Story-BkPn2XHg.js";function m(){return e.jsxs(i,{children:[e.jsx(i.Item,{children:"提交申请"}),e.jsx(i.Item,{children:"审批通过"})]})}const n=`import { Timeline } from '@ds/react-arco';

export default function Example() {
  return (
    <Timeline>
      <Timeline.Item>提交申请</Timeline.Item>
      <Timeline.Item>审批通过</Timeline.Item>
    </Timeline>
  );
}
`,l={name:"Timeline",source:"import { Timeline } from '@ds/react-arco';",sample:"<Timeline><Timeline.Item>提交申请</Timeline.Item><Timeline.Item>审批通过</Timeline.Item></Timeline>",preview:e.jsx(m,{}),code:n,note:"按先后展示两次操作。",groups:[{prop:"mode",title:"排列",items:[["左侧",'<Timeline mode="left"><Timeline.Item>提交</Timeline.Item><Timeline.Item>通过</Timeline.Item></Timeline>',e.jsxs(i,{mode:"left",children:[e.jsx(i.Item,{children:"提交"}),e.jsx(i.Item,{children:"通过"})]})],["右侧",'<Timeline mode="right"><Timeline.Item>提交</Timeline.Item><Timeline.Item>通过</Timeline.Item></Timeline>',e.jsxs(i,{mode:"right",children:[e.jsx(i.Item,{children:"提交"}),e.jsx(i.Item,{children:"通过"})]})],["交错",'<Timeline mode="alternate" style={{width:160}}><Timeline.Item>提交</Timeline.Item><Timeline.Item>通过</Timeline.Item></Timeline>',e.jsxs(i,{mode:"alternate",style:{width:160},children:[e.jsx(i.Item,{children:"提交"}),e.jsx(i.Item,{children:"通过"})]})]]}]};export{l as default};
