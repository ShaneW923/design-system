import{j as o,b5 as r,B as i}from"./Story-BExv71Oe.js";import{Stage as t}from"./Stage-CxTRMNMo.js";function p(){return o.jsx(r,{defaultPopupVisible:!0,popupAlign:{bottom:8},trigger:"click",popup:()=>o.jsx("div",{style:{padding:"8px 12px",borderRadius:8,background:"var(--ds-color-background-elevated)",boxShadow:"var(--ds-shadow-2)"},children:"本月新增 12 项"}),children:o.jsx(i,{children:"查看摘要"})})}const d=`import { Button, Trigger } from '@ds/react-arco';

export default function Example() {
  return (
    <Trigger
      trigger="click"
      popupAlign={{ bottom: 8 }}
      popup={() => (
        <div
          style={{
            padding: '8px 12px',
            borderRadius: 8,
            background: 'var(--ds-color-background-elevated)',
            boxShadow: 'var(--ds-shadow-2)',
          }}
        >
          本月新增 12 项
        </div>
      )}
    >
      <Button>查看摘要</Button>
    </Trigger>
  );
}
`,e=o.jsx("div",{style:{padding:"8px 12px",borderRadius:8,background:"var(--ds-color-background-elevated)",boxShadow:"var(--ds-shadow-2)"},children:"本月新增 12 项"}),s={name:"Trigger",source:"import { Trigger, Button } from '@ds/react-arco';",preview:o.jsx(t,{at:"top",height:120,children:o.jsx(p,{})}),code:d,note:"点击按钮切换自定义内容的显示。",skip:["点击触发"],groups:[{interactive:!0,prop:"position",title:"位置",items:[["上方",'<Trigger trigger="click" position="top" popup={()=>panel}><Button>摘要</Button></Trigger>',o.jsx(t,{at:"bottom",height:108,width:200,children:o.jsx(r,{position:"top",popupAlign:{top:8},popup:()=>e,trigger:"click",defaultPopupVisible:!0,autoFitPosition:!1,children:o.jsx(i,{children:"摘要"})})})],["下方",'<Trigger trigger="click" position="bottom" popup={()=>panel}><Button>摘要</Button></Trigger>',o.jsx(t,{at:"top",height:108,width:200,children:o.jsx(r,{position:"bottom",popupAlign:{bottom:8},popup:()=>e,trigger:"click",defaultPopupVisible:!0,autoFitPosition:!1,children:o.jsx(i,{children:"摘要"})})})]]}]};export{s as default};
