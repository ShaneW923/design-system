import{r,j as e,B as a,T as t}from"./Story-BExv71Oe.js";function o(){const[i,s]=r.useState(!0);return i?e.jsx(t,{color:"green",closable:!0,onClose:()=>s(!1),children:"已完成"}):e.jsx(a,{type:"text",size:"small",onClick:()=>s(!0),children:"恢复标签"})}const l=`import { useState } from 'react';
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
`,u={name:"Tag",source:"import { Tag } from '@ds/react-arco';",preview:e.jsx(o,{}),code:l,note:"关闭标签即移除已选状态，点击「恢复标签」可还原。",skip:["基本用法","尺寸"],groups:[{prop:"size",title:"尺寸",items:[["小号",'<Tag size="small">已发布</Tag>',e.jsx(t,{size:"small",children:"已发布"})],["默认",'<Tag size="default">已发布</Tag>',e.jsx(t,{size:"default",children:"已发布"})],["中号",'<Tag size="medium">已发布</Tag>',e.jsx(t,{size:"medium",children:"已发布"})],["大号",'<Tag size="large">已发布</Tag>',e.jsx(t,{size:"large",children:"已发布"})]]}]};export{u as default};
