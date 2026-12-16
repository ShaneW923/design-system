import{j as t,an as a,b0 as e}from"./Story-D08SCmFM.js";function s(){return t.jsx(a,{count:3,children:t.jsx(e,{shape:"square",children:"信"})})}const r=`import { Badge, Avatar } from '@ds/react-arco';

export default function Example() {
  return (
    <Badge count={3}>
      <Avatar shape="square">信</Avatar>
    </Badge>
  );
}
`,n={name:"Badge",source:"import { Badge, Avatar } from '@ds/react-arco';",sample:'<Badge count={3}><Avatar shape="square">信</Avatar></Badge>',preview:t.jsx(s,{}),code:r,note:"在收件入口标出未读数量。",groups:[{prop:"status",title:"状态",items:[["成功",'<Badge status="success" text="已通过" />',t.jsx(a,{status:"success",text:"已通过"})],["警告",'<Badge status="warning" text="将到期" />',t.jsx(a,{status:"warning",text:"将到期"})],["错误",'<Badge status="error" text="未通过" />',t.jsx(a,{status:"error",text:"未通过"})]]}]};export{n as default};
