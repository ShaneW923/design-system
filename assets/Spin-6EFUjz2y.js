import{j as i,aj as t}from"./Story-qSltfjsK.js";function n(){return i.jsx(t,{block:!0,style:{width:"100%",maxWidth:440},loading:!0,tip:"正在更新",delay:300,children:i.jsxs("div",{style:{height:160,padding:"var(--ds-space-16)"},children:[i.jsx("strong",{children:"本月订单"}),i.jsx("p",{children:"已发货 124 笔"}),i.jsx("p",{children:"待发货 12 笔"})]})})}const r=`import { Spin } from '@ds/react-arco';

export default function Example() {
  return (
    <Spin block style={{ width: '100%', maxWidth: 440 }} loading tip="正在更新" delay={300}>
      <div style={{ height: 160, padding: 'var(--ds-space-16)' }}>
        <strong>本月订单</strong>
        <p>已发货 124 笔</p>
        <p>待发货 12 笔</p>
      </div>
    </Spin>
  );
}
`,p={name:"Spin",source:"import { Spin } from '@ds/react-arco';",preview:i.jsx(n,{}),code:r,note:"仅覆盖正在更新的区域。",skip:["区域加载","独立加载"],groups:[{minWidth:194,prop:"size",title:"尺寸",items:[16,24,32].map(e=>[e+"px",`<Spin block loading size={${e}} tip="正在更新">{orders}</Spin>`,i.jsx(t,{block:!0,loading:!0,size:e,tip:"正在更新",children:i.jsxs("div",{style:{height:128,display:"flex",flexDirection:"column",justifyContent:"space-between"},children:[i.jsx("strong",{children:"本月订单"}),i.jsx("span",{children:"已发货 124 笔"})]})})])}]};export{p as default};
