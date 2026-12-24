import{j as o,b3 as r,B as i}from"./Story-DSuaXLQp.js";import{Stage as t}from"./Stage-B-rznIWq.js";function p(){return o.jsx(r,{defaultPopupVisible:!0,popupAlign:{bottom:8},trigger:"click",popup:()=>o.jsx("div",{style:{padding:"8px 12px",borderRadius:8,background:"var(--ds-color-background-elevated)",boxShadow:"var(--ds-shadow-2)"},children:"本月新增 12 项"}),children:o.jsx(i,{children:"查看摘要"})})}const n=`import { Trigger, Button } from '@ds/react-arco';

export default function Example() {
  return (
    <Trigger
      defaultPopupVisible
      popupAlign={{ bottom: 8 }}
      trigger="click"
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
`,e=o.jsx("div",{style:{padding:"8px 12px",borderRadius:8,background:"var(--ds-color-background-elevated)",boxShadow:"var(--ds-shadow-2)"},children:"本月新增 12 项"}),g={name:"Trigger",source:"import { Trigger, Button } from '@ds/react-arco';",sample:'<Trigger trigger="click" popup={()=>panel}><Button>查看摘要</Button></Trigger>',preview:o.jsx(t,{at:"top",height:120,children:o.jsx(p,{})}),code:n,note:"点击按钮切换自定义内容的显示。",groups:[{interactive:!0,prop:"position",title:"位置",items:[["上方",'<Trigger trigger="click" position="top" popup={()=>panel}><Button>摘要</Button></Trigger>',o.jsx(t,{at:"bottom",height:108,width:200,children:o.jsx(r,{position:"top",popupAlign:{top:8},popup:()=>e,trigger:"click",defaultPopupVisible:!0,autoFitPosition:!1,children:o.jsx(i,{children:"摘要"})})})],["下方",'<Trigger trigger="click" position="bottom" popup={()=>panel}><Button>摘要</Button></Trigger>',o.jsx(t,{at:"top",height:108,width:200,children:o.jsx(r,{position:"bottom",popupAlign:{bottom:8},popup:()=>e,trigger:"click",defaultPopupVisible:!0,autoFitPosition:!1,children:o.jsx(i,{children:"摘要"})})})]]}]};export{g as default};
