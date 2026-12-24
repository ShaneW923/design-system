import{r as t,j as e,B as l,T as r}from"./Story-DSuaXLQp.js";function a(){const[s,o]=t.useState(!0);return s?e.jsx(r,{color:"green",closable:!0,onClose:()=>o(!1),children:"已完成"}):e.jsx(l,{type:"text",size:"small",onClick:()=>o(!0),children:"恢复标签"})}const i=`import { useState } from 'react';
import { Button, Tag } from '@ds/react-arco';

export default function Example() {
  const [visible, setVisible] = useState(true);
  if (!visible) {
    return (
      <Button type="text" size="small" onClick={() => setVisible(true)}>
        恢复标签
      </Button>
    );
  }
  return (
    <Tag color="green" closable onClose={() => setVisible(false)}>
      已完成
    </Tag>
  );
}
`,c={name:"Tag",source:"import { Tag } from '@ds/react-arco';",sample:'<Tag color="green" closable>已完成</Tag>',preview:e.jsx(a,{}),code:i,note:"关闭标签可移除已选状态，点击「恢复标签」可再次体验。",groups:[{prop:"size",title:"尺寸",items:[["小号",'<Tag size="small">已发布</Tag>',e.jsx(r,{size:"small",children:"已发布"})],["默认",'<Tag size="default">已发布</Tag>',e.jsx(r,{size:"default",children:"已发布"})],["中号",'<Tag size="medium">已发布</Tag>',e.jsx(r,{size:"medium",children:"已发布"})],["大号",'<Tag size="large">已发布</Tag>',e.jsx(r,{size:"large",children:"已发布"})]]},{prop:"color",title:"状态",items:[["进行中",'<Tag color="arcoblue">进行中</Tag>',e.jsx(r,{color:"arcoblue",children:"进行中"})],["已完成",'<Tag color="green">已完成</Tag>',e.jsx(r,{color:"green",children:"已完成"})],["异常",'<Tag color="red">异常</Tag>',e.jsx(r,{color:"red",children:"异常"})]]}]};export{c as default};
