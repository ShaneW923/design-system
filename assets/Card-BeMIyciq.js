import{r as n,j as e,S as t,T as p,B as i}from"./Story-0KeztqQK.js";import{C as r}from"./index-BigMI-x9.js";function o(){const[a,d]=n.useState(!1);return e.jsx(r,{title:"订单中心",style:{width:"100%",maxWidth:362,boxSizing:"border-box"},extra:e.jsx(i,{type:"text",size:"small","aria-expanded":a,onClick:()=>d(!a),children:a?"收起明细":"查看明细"}),children:e.jsxs(t,{direction:"vertical",size:12,style:{width:"100%"},children:[e.jsxs(t,{wrap:!0,children:[e.jsx(p,{color:"arcoblue",children:"待发货 12 笔"}),e.jsx("span",{children:"今日共收到 128 笔订单"})]}),e.jsx("div",{children:"请在 17:00 前完成剩余订单的打包和出库，方便快递员集中揽收。"}),a&&e.jsx("div",{children:"上海仓待发货 8 笔，杭州仓待发货 4 笔。"}),e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:"var(--ds-space-8)"},children:[e.jsx("span",{children:"负责人　林宁"}),e.jsx("span",{children:"14:30 更新"})]})]})})}const l=`import { useState } from 'react';
import { Button, Card, Space, Tag } from '@ds/react-arco';

export default function Example() {
  const [expanded, setExpanded] = useState(false);
  return (
    <Card
      title="订单中心"
      style={{ width: '100%', maxWidth: 362, boxSizing: 'border-box' }}
      extra={
        <Button type="text" size="small" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
          {expanded ? '收起明细' : '查看明细'}
        </Button>
      }
    >
      <Space direction="vertical" size={12} style={{ width: '100%' }}>
        <Space wrap>
          <Tag color="arcoblue">待发货 12 笔</Tag>
          <span>今日共收到 128 笔订单</span>
        </Space>
        <div>请在 17:00 前完成剩余订单的打包和出库，方便快递员集中揽收。</div>
        {expanded && <div>上海仓待发货 8 笔，杭州仓待发货 4 笔。</div>}
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 'var(--ds-space-8)' }}>
          <span>负责人　林宁</span>
          <span>14:30 更新</span>
        </div>
      </Space>
    </Card>
  );
}
`,s="今日收到 128 笔订单，12 笔待发货。",m={name:"Card",source:"import { Button, Card, Space, Tag } from '@ds/react-arco';",preview:e.jsx(o,{}),code:l,note:"卡片先展示订单摘要，点击「查看明细」可以展开各仓库的待发货数量。",skip:["基础卡片"],groups:[{prop:"size",title:"尺寸",items:["default","small"].map(a=>[a==="default"?"默认 · 标题栏 46px":"小号 · 标题栏 40px",`<Card size="${a}" title="订单中心">${s}<br />负责人　林宁</Card>`,e.jsxs(r,{size:a,title:"订单中心",children:[s,e.jsx("br",{}),"负责人　林宁"]})])}]};export{m as default};
