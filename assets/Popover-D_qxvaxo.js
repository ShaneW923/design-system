import{j as t,an as e,B as i}from"./Story-DSuaXLQp.js";import{Stage as o,fixed as r}from"./Stage-B-rznIWq.js";function n(){return t.jsx(e,{defaultPopupVisible:!0,title:"访问范围",content:"项目成员均可查看任务和附件。",children:t.jsx(i,{children:"权限说明"})})}const p=`import { Popover, Button } from '@ds/react-arco';

export default function Example() {
  return (
    <Popover defaultPopupVisible title="访问范围" content="项目成员均可查看任务和附件。">
      <Button>权限说明</Button>
    </Popover>
  );
}
`,l={name:"Popover",source:"import { Popover, Button } from '@ds/react-arco';",sample:'<Popover title="访问范围" content="项目成员均可查看任务和附件。"><Button>权限说明</Button></Popover>',preview:t.jsx(o,{at:"bottom",height:150,children:t.jsx(n,{})}),code:p,note:"悬停查看权限说明。",groups:[{interactive:!0,minWidth:280,prop:"position",title:"位置",items:[["上方",'<Popover trigger="click" position="top" title="访问范围" content="项目成员可查看任务和附件。"><Button>权限说明</Button></Popover>',t.jsx(o,{at:"bottom",height:164,width:242,children:t.jsx(e,{position:"top",title:"访问范围",content:"项目成员可查看任务和附件。",trigger:"click",defaultPopupVisible:!0,triggerProps:r,children:t.jsx(i,{children:"权限说明"})})})],["下方",'<Popover trigger="click" position="bottom" title="访问范围" content="项目成员可查看任务和附件。"><Button>权限说明</Button></Popover>',t.jsx(o,{at:"top",height:164,width:242,children:t.jsx(e,{position:"bottom",title:"访问范围",content:"项目成员可查看任务和附件。",trigger:"click",defaultPopupVisible:!0,triggerProps:r,children:t.jsx(i,{children:"权限说明"})})})]]}]};export{l as default};
