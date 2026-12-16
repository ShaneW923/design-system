import{j as t,b0 as e}from"./Story-BkPn2XHg.js";import{C as a}from"./index-CFeBr3gY.js";function o(){return t.jsx(a,{avatar:t.jsx(e,{children:"林"}),author:"林宁",content:"已核对本月订单。",datetime:"昨天 16:20"})}const r=`import { Comment, Avatar } from '@ds/react-arco';

export default function Example() {
  return (
    <Comment
      avatar={<Avatar>林</Avatar>}
      author="林宁"
      content="已核对本月订单。"
      datetime="昨天 16:20"
    />
  );
}
`,i={name:"Comment",source:"import { Comment, Avatar } from '@ds/react-arco';",sample:'<Comment avatar={<Avatar>林</Avatar>} author="林宁" content="已核对本月订单。" datetime="昨天 16:20" />',preview:t.jsx(o,{}),code:r,note:"把作者、正文与时间放在同一条评论中。",groups:[{prop:"align",title:"时间位置",items:[["左侧",'<Comment author="林宁" align="left" datetime="昨天" content="已核对" />',t.jsx(a,{author:"林宁",align:"left",datetime:"昨天",content:"已核对"})],["右侧",'<Comment author="林宁" align="right" datetime="昨天" content="已核对" />',t.jsx(a,{author:"林宁",align:"right",datetime:"昨天",content:"已核对"})]]}]};export{i as default};
