import{j as r,b5 as t,B as i}from"./Story-DT2heVNY.js";import{Stage as o}from"./Stage-ihiO_qQg.js";function a(){return r.jsx(t,{defaultPopupVisible:!0,popupAlign:{bottom:8},trigger:"click",popup:()=>r.jsx("div",{style:{padding:"var(--ds-space-8) var(--ds-space-12)",borderRadius:"var(--ds-radius-8)",background:"var(--ds-color-background-elevated)",boxShadow:"var(--ds-shadow-2)"},children:"本月新增 12 项"}),children:r.jsx(i,{children:"查看摘要"})})}const p=`import { Button, Trigger } from '@ds/react-arco';

export default function Example() {
  return (
    <Trigger
      trigger="click"
      popupAlign={{ bottom: 8 }}
      popup={() => (
        <div
          style={{
            padding: 'var(--ds-space-8) var(--ds-space-12)',
            borderRadius: 'var(--ds-radius-8)',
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
`,e=r.jsx("div",{style:{padding:"var(--ds-space-8) var(--ds-space-12)",borderRadius:"var(--ds-radius-8)",background:"var(--ds-color-background-elevated)",boxShadow:"var(--ds-shadow-2)"},children:"本月新增 12 项"}),n={name:"Trigger",source:"import { Trigger, Button } from '@ds/react-arco';",preview:r.jsx(o,{at:"top",height:120,children:r.jsx(a,{})}),code:p,note:"点击按钮切换自定义内容的显示。",skip:["点击触发"],groups:[{interactive:!0,prop:"position",title:"位置",items:[["上方",'<Trigger trigger="click" position="top" popup={()=>panel}><Button>摘要</Button></Trigger>',r.jsx(o,{at:"bottom",height:108,width:200,children:r.jsx(t,{position:"top",popupAlign:{top:8},popup:()=>e,trigger:"click",defaultPopupVisible:!0,autoFitPosition:!1,children:r.jsx(i,{children:"摘要"})})})],["下方",'<Trigger trigger="click" position="bottom" popup={()=>panel}><Button>摘要</Button></Trigger>',r.jsx(o,{at:"top",height:108,width:200,children:r.jsx(t,{position:"bottom",popupAlign:{bottom:8},popup:()=>e,trigger:"click",defaultPopupVisible:!0,autoFitPosition:!1,children:r.jsx(i,{children:"摘要"})})})]]}]};export{n as default};
