import{j as i,b2 as r}from"./Story-DSuaXLQp.js";const o={padding:12,height:"100%",boxSizing:"border-box",overflow:"auto",lineHeight:"24px"};function t({direction:e="horizontal"}){return i.jsx(r.Split,{direction:e,min:.3,max:.7,style:{height:248,width:"100%",boxSizing:"border-box",border:"1px solid var(--ds-color-border-medium)"},panes:[i.jsxs("div",{style:o,children:[i.jsx("strong",{children:"客户列表"}),i.jsx("div",{children:"星河科技"}),i.jsx("div",{children:"辰光物流"}),i.jsx("div",{children:"云海贸易"})]},"list"),i.jsxs("div",{style:o,children:[i.jsx("strong",{children:"星河科技"}),i.jsx("div",{children:"负责人　林宁"}),i.jsx("div",{children:"已签约"})]},"detail")]})}const d=`import { ResizeBox } from '@ds/react-arco';

const pane = {
  padding: 12,
  height: '100%',
  boxSizing: 'border-box',
  overflow: 'auto',
  lineHeight: '24px',
} as const;

export default function Example({
  direction = 'horizontal',
}: {
  direction?: 'horizontal' | 'vertical';
}) {
  return (
    <ResizeBox.Split
      direction={direction}
      min={0.3}
      max={0.7}
      style={{
        height: 248,
        width: '100%',
        boxSizing: 'border-box',
        border: '1px solid var(--ds-color-border-medium)',
      }}
      panes={[
        <div key="list" style={pane}>
          <strong>客户列表</strong>
          <div>星河科技</div>
          <div>辰光物流</div>
          <div>云海贸易</div>
        </div>,
        <div key="detail" style={pane}>
          <strong>星河科技</strong>
          <div>负责人　林宁</div>
          <div>已签约</div>
        </div>,
      ]}
    />
  );
}
`,n={name:"ResizeBox",source:"import { ResizeBox } from '@ds/react-arco';",sample:'<ResizeBox.Split style={{height:200,width:"100%"}} panes={[<div key="list">客户列表</div>,<div key="detail">客户详情</div>]} />',preview:i.jsx(t,{}),code:d,note:"拖动分隔条调整列表与详情的宽度。",groups:[{minWidth:260,interactive:!0,prop:"direction",title:"分栏方向",items:["horizontal","vertical"].map(e=>[e==="horizontal"?"左右":"上下",`<ResizeBox.Split direction="${e}" style={{height:248}} min={0.3} max={0.7} panes={[customerList,customerDetail]} />`,i.jsx(t,{direction:e})])}]};export{n as default};
