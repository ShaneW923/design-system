import{j as e,aP as i}from"./Story-DSuaXLQp.js";function t(){return e.jsxs(i,{style:{width:"100%",maxWidth:300},children:[e.jsx(i.Item,{label:"09:10",children:"林宁提交申请"}),e.jsx(i.Item,{label:"10:35",children:"部门负责人审核通过"}),e.jsx(i.Item,{label:"14:00",children:"财务确认付款"})]})}const n=`import { Timeline } from '@ds/react-arco';

export default function Example() {
  return (
    <Timeline style={{ width: '100%', maxWidth: 300 }}>
      <Timeline.Item label="09:10">林宁提交申请</Timeline.Item>
      <Timeline.Item label="10:35">部门负责人审核通过</Timeline.Item>
      <Timeline.Item label="14:00">财务确认付款</Timeline.Item>
    </Timeline>
  );
}
`,r={name:"Timeline",source:"import { Timeline } from '@ds/react-arco';",sample:'<Timeline><Timeline.Item label="09:10">提交申请</Timeline.Item><Timeline.Item label="10:35">审核通过</Timeline.Item></Timeline>',preview:e.jsx(t,{}),code:n,note:"沿时间轴依次展示申请、审核和付款记录。",groups:[{minWidth:198,prop:"mode",title:"排列",items:["left","right","alternate"].map((l,m)=>[["左侧","右侧","交错"][m],`<Timeline mode="${l}"><Timeline.Item label="09:10">提交申请</Timeline.Item><Timeline.Item label="10:35">审核通过</Timeline.Item><Timeline.Item label="14:00">确认付款</Timeline.Item></Timeline>`,e.jsxs(i,{mode:l,children:[e.jsx(i.Item,{label:"09:10",children:"提交申请"}),e.jsx(i.Item,{label:"10:35",children:"审核通过"}),e.jsx(i.Item,{label:"14:00",children:"确认付款"})]})])}]};export{r as default};
