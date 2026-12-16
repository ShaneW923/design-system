import{j as o,bf as r,B as i}from"./Story-BkPn2XHg.js";import{Stage as t}from"./Stage-DdNzIyE0.js";function p(){return o.jsx(r,{defaultPopupVisible:!0,popupAlign:{bottom:8},trigger:"click",popup:()=>o.jsx("div",{style:{padding:"8px 12px",borderRadius:8,background:"var(--ds-color-background-elevated)",boxShadow:"var(--ds-shadow-2)"},children:"本月新增 12 项"}),children:o.jsx(i,{children:"查看摘要"})})}const n=`import { Trigger, Button } from '@ds/react-arco';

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
`,e=o.jsx("div",{style:{padding:"8px 12px",borderRadius:8,background:"var(--ds-color-background-elevated)",boxShadow:"var(--ds-shadow-2)"},children:"本月新增 12 项"}),s={name:"Trigger",source:"import { Trigger, Button } from '@ds/react-arco';",sample:'<Trigger trigger="click" popup={()=>panel}><Button>查看摘要</Button></Trigger>',preview:o.jsx(t,{at:"top",height:120,children:o.jsx(p,{})}),code:n,note:"点击按钮切换自定义内容的显示。",groups:[{prop:"position",title:"位置",items:[["上方",'<Trigger position="top" popup={()=>panel}><Button>摘要</Button></Trigger>',o.jsx(t,{at:"bottom",height:108,width:200,children:o.jsx(r,{position:"top",popupAlign:{top:8},popup:()=>e,popupVisible:!0,autoFitPosition:!1,children:o.jsx(i,{children:"摘要"})})})],["下方",'<Trigger position="bottom" popup={()=>panel}><Button>摘要</Button></Trigger>',o.jsx(t,{at:"top",height:108,width:200,children:o.jsx(r,{position:"bottom",popupAlign:{bottom:8},popup:()=>e,popupVisible:!0,autoFitPosition:!1,children:o.jsx(i,{children:"摘要"})})})]]}]};export{s as default};
