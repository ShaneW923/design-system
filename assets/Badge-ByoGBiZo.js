import{r as c,j as e,S as d,B as l}from"./Story-0KeztqQK.js";import{b as p}from"./BadgeExamples-RcGf6zEY.js";import{B as a}from"./index-CCsKSGAq.js";import{I as s}from"./index-Cq-pcErs.js";import{I as m}from"./index-BVBxOEi3.js";function u(){const[o,t]=c.useState(3);return e.jsxs(d,{direction:"vertical",align:"center",size:12,children:[e.jsx(a,{count:o,children:e.jsx(s,{style:{fontSize:40,color:"var(--ds-color-icon-brand)"}})}),e.jsxs("span",{"aria-live":"polite",children:["审批消息 · ",o?`${o} 条未读`:"全部已读"]}),e.jsx(l,{size:"small",onClick:()=>t(o?0:3),children:o?"全部标为已读":"模拟新消息"})]})}const f=`import { useState } from 'react';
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
`,r={fontSize:32,color:"var(--ds-color-icon-brand)"},i=`style={{ fontSize: 32, color: '${r.color}' }}`,I={name:"Badge",source:`import { Badge, Button, Space } from '@ds/react-arco';
import { IconEmail, IconNotification } from '@ds/react-arco/icon';`,preview:e.jsx(u,{}),code:f,note:"审批消息显示未读数量。全部标为已读后隐藏数字，收到新消息时重新显示。",skip:["数字 · 未读数量","红点 · 新通知","状态点 · 审批进度"],groups:[{prop:"count",title:"未读数量",desc:"0 条时隐藏徽标，超过上限时显示 99+。",items:[0,8,120].map(o=>[`${o} 条未读`,`<Badge count={${o}} maxCount={99}><IconEmail ${i} /></Badge>`,e.jsx(a,{count:o,maxCount:99,children:e.jsx(s,{style:r})})])},{prop:"dot",title:"新通知",desc:"只需提醒有新内容、不必说明数量时使用红点。",items:[0,1].map(o=>[o?"有新通知":"全部已读",`<Badge dot count={${o}}><IconNotification ${i} /></Badge>`,e.jsx(a,{dot:!0,count:o,children:e.jsx(m,{style:r})})])},{prop:"status",title:"审批状态",desc:"状态点必须配合文字，颜色只做辅助。",items:p.map(({label:o,status:t,text:n})=>[o,`<Badge status="${t}" text="${n}" />`,e.jsx(a,{status:t,text:n})])}]};export{I as default};
