import{j as t,ap as e,B as n}from"./Story-BkPn2XHg.js";import{Stage as o,fixed as r}from"./Stage-DdNzIyE0.js";function i(){return t.jsx(e,{defaultPopupVisible:!0,title:"访问范围",content:"项目成员均可查看任务和附件。",children:t.jsx(n,{children:"权限说明"})})}const p=`import { Popover, Button } from '@ds/react-arco';

export default function Example() {
  return (
    <Popover defaultPopupVisible title="访问范围" content="项目成员均可查看任务和附件。">
      <Button>权限说明</Button>
    </Popover>
  );
}
`,l={name:"Popover",source:"import { Popover, Button } from '@ds/react-arco';",sample:'<Popover title="访问范围" content="项目成员均可查看任务和附件。"><Button>权限说明</Button></Popover>',preview:t.jsx(o,{at:"bottom",height:150,children:t.jsx(i,{})}),code:p,note:"悬停查看权限说明。",groups:[{prop:"position",title:"位置",items:[["上方",'<Popover position="top" title="权限" content="成员可查看"><Button>权限</Button></Popover>',t.jsx(o,{at:"bottom",height:132,width:200,children:t.jsx(e,{position:"top",title:"权限",content:"成员可查看",popupVisible:!0,triggerProps:r,children:t.jsx(n,{children:"权限"})})})],["下方",'<Popover position="bottom" title="权限" content="成员可查看"><Button>权限</Button></Popover>',t.jsx(o,{at:"top",height:132,width:200,children:t.jsx(e,{position:"bottom",title:"权限",content:"成员可查看",popupVisible:!0,triggerProps:r,children:t.jsx(n,{children:"权限"})})})]]}]};export{l as default};
