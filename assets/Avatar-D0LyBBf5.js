import{r as p,j as e,S as d,aK as r,B as i}from"./Story-DSuaXLQp.js";const o=[["林宁","blue"],["陈晨","cyan"],["周晴","purple"],["王宇","orange"],["赵云","blue"],["孙悦","cyan"]];function u(){const[a,n]=p.useState(!1);return e.jsxs(d,{direction:"vertical",align:"center",size:16,children:[e.jsx(r.Group,{size:48,maxCount:a?o.length:4,maxStyle:{backgroundColor:"var(--ds-color-fill-person-group)",color:"var(--ds-color-text-selected)"},children:o.map(([t,c])=>e.jsx(r,{style:{backgroundColor:`var(--ds-color-fill-avatar-${c})`},children:e.jsx("span",{title:t,children:t[0]})},t))}),e.jsx(i,{size:"small",onClick:()=>n(!a),"aria-expanded":a,children:a?"收起成员":`查看全部 ${o.length} 人`})]})}const m=`import { useState } from 'react';
import { Avatar, Button, Space } from '@ds/react-arco';

const members = [
  ['林宁', 'blue'],
  ['陈晨', 'cyan'],
  ['周晴', 'purple'],
  ['王宇', 'orange'],
  ['赵云', 'blue'],
  ['孙悦', 'cyan'],
];

export default function Example() {
  const [expanded, setExpanded] = useState(false);
  return (
    <Space direction="vertical" align="center" size={16}>
      <Avatar.Group
        size={48}
        maxCount={expanded ? members.length : 4}
        maxStyle={{
          backgroundColor: 'var(--ds-color-fill-person-group)',
          color: 'var(--ds-color-text-selected)',
        }}
      >
        {members.map(([name, color]) => (
          <Avatar key={name} style={{ backgroundColor: \`var(--ds-color-fill-avatar-\${color})\` }}>
            <span title={name}>{name[0]}</span>
          </Avatar>
        ))}
      </Avatar.Group>
      <Button size="small" onClick={() => setExpanded(!expanded)} aria-expanded={expanded}>
        {expanded ? '收起成员' : \`查看全部 \${members.length} 人\`}
      </Button>
    </Space>
  );
}
`,l="var(--ds-color-fill-avatar-blue)",s="var(--ds-color-fill-avatar-cyan)",v=[["蓝色",l],["青色",s],["紫色","var(--ds-color-fill-avatar-purple)"],["橙色","var(--ds-color-fill-avatar-orange)"]],g={name:"Avatar",source:"import { Avatar, Button, Space } from '@ds/react-arco';",sample:"<Avatar.Group size={48} maxCount={4}>{avatars}</Avatar.Group>",preview:e.jsx(u,{}),code:m,note:"用不同底色区分成员。悬停「+2」查看其余头像，也可以展开全部成员。",groups:[{prop:"size",title:"尺寸",items:[20,24,32,40,48,64].map(a=>[String(a),`<Avatar size={${a}} style={{ backgroundColor: '${l}' }}>林</Avatar>`,e.jsx(r,{size:a,style:{backgroundColor:l},children:"林"})])},{prop:"shape",title:"形状",items:["circle","square"].map(a=>[a==="circle"?"圆形":"方形",`<Avatar shape="${a}" style={{ backgroundColor: '${s}' }}>陈</Avatar>`,e.jsx(r,{shape:a,style:{backgroundColor:s},children:"陈"})])},{prop:"style",title:"实色底",items:v.map(([a,n])=>[a,`<Avatar style={{ backgroundColor: '${n}' }}>周</Avatar>`,e.jsx(r,{style:{backgroundColor:n},children:"周"})])}]};export{g as default};
