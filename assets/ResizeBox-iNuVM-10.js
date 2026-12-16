import{j as e,be as i}from"./Story-BkPn2XHg.js";const t={padding:12};function s(){return e.jsx(i.Split,{style:{height:160,width:"90%",border:"1px solid var(--ds-color-border-medium)"},panes:[e.jsx("div",{style:t,children:"客户列表"},"list"),e.jsx("div",{style:t,children:"客户详情"},"detail")]})}const d=`import { ResizeBox } from '@ds/react-arco';

const pane = { padding: 12 };

export default function Example() {
  return (
    <ResizeBox.Split
      style={{ height: 160, width: '90%', border: '1px solid var(--ds-color-border-medium)' }}
      panes={[
        <div key="list" style={pane}>
          客户列表
        </div>,
        <div key="detail" style={pane}>
          客户详情
        </div>,
      ]}
    />
  );
}
`,l={name:"ResizeBox",source:"import { ResizeBox } from '@ds/react-arco';",sample:'<ResizeBox.Split style={{height:160,width:"90%"}} panes={[<div key="list">客户列表</div>,<div key="detail">客户详情</div>]} />',preview:e.jsx(s,{}),code:d,note:"拖动分隔条调整列表与详情的宽度。",groups:[{prop:"direction",title:"分栏方向",items:[["左右",'<ResizeBox.Split direction="horizontal" style={{height:110,width:180}} panes={["列表","详情"]} />',e.jsx(i.Split,{direction:"horizontal",style:{height:110,width:180},panes:[e.jsx("div",{style:{padding:8},children:"列表"}),e.jsx("div",{style:{padding:8},children:"详情"})]})],["上下",'<ResizeBox.Split direction="vertical" style={{height:110,width:180}} panes={["列表","详情"]} />',e.jsx(i.Split,{direction:"vertical",style:{height:110,width:180},panes:[e.jsx("div",{style:{padding:8},children:"列表"}),e.jsx("div",{style:{padding:8},children:"详情"})]})]]}]};export{l as default};
