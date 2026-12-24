import{j as t,B as n}from"./Story-DSuaXLQp.js";import{P as p}from"./index-Fb4zTNCo.js";function o({position:i="top"}){return t.jsx("div",{style:{position:"relative",width:"100%",height:236,contain:"paint",display:"grid",placeItems:i==="top"?"end center":"start center",paddingBlock:28},children:t.jsx(p,{position:i,triggerProps:{autoFitPosition:!1},defaultPopupVisible:!0,getPopupContainer:e=>e.parentElement,title:"将项目移到回收站？",okText:"移到回收站",children:t.jsx(n,{children:"移到回收站"})})})}const r=`import { Popconfirm, Button } from '@ds/react-arco';

export default function Example({ position = 'top' }: { position?: 'top' | 'bottom' }) {
  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: 236,
        contain: 'paint',
        display: 'grid',
        placeItems: position === 'top' ? 'end center' : 'start center',
        paddingBlock: 28,
      }}
    >
      <Popconfirm
        position={position}
        triggerProps={{ autoFitPosition: false }}
        defaultPopupVisible
        getPopupContainer={(node) => node.parentElement!}
        title="将项目移到回收站？"
        okText="移到回收站"
      >
        <Button>移到回收站</Button>
      </Popconfirm>
    </div>
  );
}
`,c={name:"Popconfirm",source:"import { Popconfirm, Button } from '@ds/react-arco';",sample:'<Popconfirm title="将项目移到回收站？" okText="移到回收站"><Button>移到回收站</Button></Popconfirm>',preview:t.jsx(o,{}),code:r,note:"在移除入口旁确认，取消后仍可重新触发。",groups:[{interactive:!0,prop:"position",title:"位置",items:[["上方",'<Popconfirm position="top" title="移到回收站？"><Button>移除</Button></Popconfirm>',t.jsx("div",{style:{width:260},children:t.jsx(o,{position:"top"})})],["下方",'<Popconfirm position="bottom" title="移到回收站？"><Button>移除</Button></Popconfirm>',t.jsx("div",{style:{width:260},children:t.jsx(o,{position:"bottom"})})]]}]};export{c as default};
