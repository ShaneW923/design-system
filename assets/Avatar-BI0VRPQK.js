import{r as p,j as a,S as d,aK as r,B as i}from"./Story-BExv71Oe.js";const o=[["林宁","blue"],["陈晨","cyan"],["周晴","purple"],["王宇","orange"],["赵云","blue"],["孙悦","cyan"]];function u(){const[e,n]=p.useState(!1);return a.jsxs(d,{direction:"vertical",align:"center",size:16,children:[a.jsx(r.Group,{size:48,maxCount:e?o.length:4,maxStyle:{backgroundColor:"var(--ds-color-fill-person-group)",color:"var(--ds-color-text-selected)"},children:o.map(([t,c])=>a.jsx(r,{style:{backgroundColor:`var(--ds-color-fill-avatar-${c})`},children:a.jsx("span",{title:t,children:t[0]})},t))}),a.jsx(i,{size:"small",onClick:()=>n(!e),"aria-expanded":e,children:e?"收起成员":`查看全部 ${o.length} 人`})]})}const m=`import { useState } from 'react';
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
`,l="var(--ds-color-fill-avatar-blue)",s="var(--ds-color-fill-avatar-cyan)",v=[["蓝色",l],["青色",s],["紫色","var(--ds-color-fill-avatar-purple)"],["橙色","var(--ds-color-fill-avatar-orange)"]],g={name:"Avatar",source:"import { Avatar, Button, Space } from '@ds/react-arco';",preview:a.jsx(u,{}),code:m,note:"用不同底色区分成员。悬停「+2」查看其余头像，也可以展开全部成员。",skip:["尺寸与形状"],groups:[{prop:"size",title:"尺寸",items:[20,24,32,40,48,64].map(e=>[String(e),`<Avatar size={${e}} style={{ backgroundColor: '${l}' }}>林</Avatar>`,a.jsx(r,{size:e,style:{backgroundColor:l},children:"林"})])},{prop:"shape",title:"形状",items:["circle","square"].map(e=>[e==="circle"?"圆形":"方形",`<Avatar shape="${e}" style={{ backgroundColor: '${s}' }}>陈</Avatar>`,a.jsx(r,{shape:e,style:{backgroundColor:s},children:"陈"})])},{prop:"style",title:"实色底",items:v.map(([e,n])=>[e,`<Avatar style={{ backgroundColor: '${n}' }}>周</Avatar>`,a.jsx(r,{style:{backgroundColor:n},children:"周"})])}]};export{g as default};
