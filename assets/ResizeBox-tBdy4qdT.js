import{j as e,aa as t}from"./Story-0KeztqQK.js";const o={padding:"var(--ds-space-12)",height:"100%",boxSizing:"border-box",overflow:"auto",lineHeight:"24px"};function r({direction:i="horizontal"}){return e.jsx(t.Split,{direction:i,min:.3,max:.7,style:{height:248,width:"100%",boxSizing:"border-box",border:"1px solid var(--ds-color-border-medium)"},panes:[e.jsxs("div",{style:o,children:[e.jsx("strong",{children:"客户列表"}),e.jsx("div",{children:"星河科技"}),e.jsx("div",{children:"辰光物流"}),e.jsx("div",{children:"云海贸易"})]},"list"),e.jsxs("div",{style:o,children:[e.jsx("strong",{children:"星河科技"}),e.jsx("div",{children:"负责人　林宁"}),e.jsx("div",{children:"已签约"})]},"detail")]})}const s=`import { ResizeBox } from '@ds/react-arco';

export default function Example() {
  return (
    <ResizeBox.Split
      direction="horizontal"
      min={0.3}
      max={0.7}
      style={{ height: 248, border: '1px solid var(--ds-color-border-medium)' }}
      panes={[<div key="list">客户列表</div>, <div key="detail">客户详情</div>]}
    />
  );
}
`,n={name:"ResizeBox",source:"import { ResizeBox } from '@ds/react-arco';",preview:e.jsx(r,{}),code:s,note:"拖动分隔条调整列表与详情的宽度。",skip:["左右分栏","上下分栏"],groups:[{minWidth:260,interactive:!0,prop:"direction",title:"分栏方向",items:["horizontal","vertical"].map(i=>[i==="horizontal"?"左右":"上下",`<ResizeBox.Split direction="${i}" style={{height:248}} min={0.3} max={0.7} panes={[customerList,customerDetail]} />`,e.jsx(r,{direction:i})])}]};export{n as default};
