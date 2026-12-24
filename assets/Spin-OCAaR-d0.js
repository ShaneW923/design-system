import{j as i,ao as t}from"./Story-DSuaXLQp.js";function n(){return i.jsx(t,{block:!0,style:{width:"100%",maxWidth:440},loading:!0,tip:"正在更新",delay:300,children:i.jsxs("div",{style:{height:160,padding:16},children:[i.jsx("strong",{children:"本月订单"}),i.jsx("p",{children:"已发货 124 笔"}),i.jsx("p",{children:"待发货 12 笔"})]})})}const p=`import { Spin } from '@ds/react-arco';

export default function Example() {
  return (
    <Spin block style={{ width: '100%', maxWidth: 440 }} loading tip="正在更新" delay={300}>
      <div style={{ height: 160, padding: 16 }}>
        <strong>本月订单</strong>
        <p>已发货 124 笔</p>
        <p>待发货 12 笔</p>
      </div>
    </Spin>
  );
}
`,r={name:"Spin",source:"import { Spin } from '@ds/react-arco';",sample:'<Spin block loading tip="正在更新" delay={300}><div style={{height:160}}>本月订单 136 笔</div></Spin>',preview:i.jsx(n,{}),code:p,note:"仅覆盖正在更新的区域。",groups:[{minWidth:194,prop:"size",title:"尺寸",items:[16,24,32].map(e=>[e+"px",`<Spin block loading size={${e}} tip="正在更新">{orders}</Spin>`,i.jsx(t,{block:!0,loading:!0,size:e,tip:"正在更新",children:i.jsxs("div",{style:{height:128,display:"flex",flexDirection:"column",justifyContent:"space-between"},children:[i.jsx("strong",{children:"本月订单"}),i.jsx("span",{children:"已发货 124 笔"})]})})])}]};export{r as default};
