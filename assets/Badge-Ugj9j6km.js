import{r as s,j as e,S as l,cl as a,B as d}from"./Story-DSuaXLQp.js";import{b as m}from"./BadgeExamples-BaTEvL4-.js";import{I as c}from"./index-D8W3f9g6.js";import{I as p}from"./index-CwEBmiEV.js";function u(){const[o,t]=s.useState(3);return e.jsxs(l,{direction:"vertical",align:"center",size:12,children:[e.jsx(a,{count:o,children:e.jsx(c,{style:{fontSize:40,color:"var(--ds-color-icon-brand)"}})}),e.jsxs("span",{"aria-live":"polite",children:["审批消息 · ",o?`${o} 条未读`:"全部已读"]}),e.jsx(d,{size:"small",onClick:()=>t(o?0:3),children:o?"全部标为已读":"模拟新消息"})]})}const f=`import { useState } from 'react';
import { Badge, Button, Space } from '@ds/react-arco';
import { IconEmail } from '@ds/react-arco/icon';

export default function Example() {
  const [unread, setUnread] = useState(3);
  return (
    <Space direction="vertical" align="center" size={12}>
      <Badge count={unread}>
        <IconEmail style={{ fontSize: 40, color: 'var(--ds-color-icon-brand)' }} />
      </Badge>
      <span aria-live="polite">审批消息 · {unread ? \`\${unread} 条未读\` : '全部已读'}</span>
      <Button size="small" onClick={() => setUnread(unread ? 0 : 3)}>
        {unread ? '全部标为已读' : '模拟新消息'}
      </Button>
    </Space>
  );
}
`,r={fontSize:32,color:"var(--ds-color-icon-brand)"},i=`style={{ fontSize: 32, color: '${r.color}' }}`,j={name:"Badge",source:`import { Badge, Button, Space } from '@ds/react-arco';
import { IconEmail, IconNotification } from '@ds/react-arco/icon';`,sample:`<Badge count={3}><IconEmail style={{ fontSize: 40, color: '${r.color}' }} /></Badge>`,preview:e.jsx(u,{}),code:f,note:"审批消息显示未读数量。全部标为已读后隐藏数字，收到新消息时重新显示。",groups:[{prop:"count",title:"数字徽标 · 有多少条未读消息",items:[0,8,120].map(o=>[`${o} 条未读`,`<Badge count={${o}} maxCount={99}><IconEmail ${i} /></Badge>`,e.jsx(a,{count:o,maxCount:99,children:e.jsx(c,{style:r})})])},{prop:"dot",title:"红点 · 有没有新通知",items:[0,1].map(o=>[o?"有新通知":"全部已读",`<Badge dot count={${o}}><IconNotification ${i} /></Badge>`,e.jsx(a,{dot:!0,count:o,children:e.jsx(p,{style:r})})])},{prop:"status",title:"状态点 · 申请单的审批状态",items:m.map(({label:o,status:t,text:n})=>[o,`<Badge status="${t}" text="${n}" />`,e.jsx(a,{status:t,text:n})])}]};export{j as default};
