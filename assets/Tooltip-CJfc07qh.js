import{j as t,af as i,B as e}from"./Story-DSuaXLQp.js";import{Stage as o,fixed as n}from"./Stage-B-rznIWq.js";function p(){return t.jsx(i,{defaultPopupVisible:!0,content:"包含已归档的项目",children:t.jsx(e,{children:"项目总数"})})}const r=`import { Tooltip, Button } from '@ds/react-arco';

export default function Example() {
  return (
    <Tooltip defaultPopupVisible content="包含已归档的项目">
      <Button>项目总数</Button>
    </Tooltip>
  );
}
`,u={name:"Tooltip",source:"import { Tooltip, Button } from '@ds/react-arco';",sample:'<Tooltip content="包含已归档的项目"><Button>项目总数</Button></Tooltip>',preview:t.jsx(o,{at:"bottom",height:96,children:t.jsx(p,{})}),code:r,note:"悬停查看统计范围。",groups:[{interactive:!0,prop:"position",title:"位置",items:[["上方",'<Tooltip position="top" content="项目总数"><Button>项目</Button></Tooltip>',t.jsx(o,{at:"bottom",height:96,width:200,children:t.jsx(i,{position:"top",content:"项目总数",defaultPopupVisible:!0,triggerProps:n,children:t.jsx(e,{children:"项目"})})})],["下方",'<Tooltip position="bottom" content="项目总数"><Button>项目</Button></Tooltip>',t.jsx(o,{at:"top",height:96,width:200,children:t.jsx(i,{position:"bottom",content:"项目总数",defaultPopupVisible:!0,triggerProps:n,children:t.jsx(e,{children:"项目"})})})]]}]};export{u as default};
