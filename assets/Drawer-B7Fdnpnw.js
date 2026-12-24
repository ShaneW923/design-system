import{r as n,j as e,B as c,aR as p,I as s}from"./Story-DSuaXLQp.js";function a({placement:r="right"}){const[l,o]=n.useState(null),[i,t]=n.useState(!0);return e.jsxs("div",{ref:o,style:{width:"100%",height:320,position:"relative",contain:"paint",display:"grid",placeItems:"center"},children:[e.jsx(c,{onClick:()=>t(!0),children:"编辑项目"}),l&&e.jsx(p,{placement:r,title:"编辑项目",visible:i,getPopupContainer:()=>l,focusLock:!1,autoFocus:!1,width:"90%",okText:"保存",onOk:()=>t(!1),onCancel:()=>t(!1),children:e.jsxs("div",{style:{display:"grid",gap:12},children:[e.jsxs("label",{children:["项目名称",e.jsx(s,{defaultValue:"客户管理"})]}),e.jsxs("label",{children:["负责人",e.jsx(s,{defaultValue:"林宁"})]})]})})]})}const u=`import { Button, Drawer, Input } from '@ds/react-arco';
import { useState } from 'react';
export default function Example({ placement = 'right' }: { placement?: 'left' | 'right' }) {
  const [host, setHost] = useState<HTMLDivElement | null>(null);
  const [open, setOpen] = useState(true);
  return (
    <div
      ref={setHost}
      style={{
        width: '100%',
        height: 320,
        position: 'relative',
        contain: 'paint',
        display: 'grid',
        placeItems: 'center',
      }}
    >
      <Button onClick={() => setOpen(true)}>编辑项目</Button>
      {host && (
        <Drawer
          placement={placement}
          title="编辑项目"
          visible={open}
          getPopupContainer={() => host}
          focusLock={false}
          autoFocus={false}
          width="90%"
          okText="保存"
          onOk={() => setOpen(false)}
          onCancel={() => setOpen(false)}
        >
          <div style={{ display: 'grid', gap: 12 }}>
            <label>
              项目名称
              <Input defaultValue="客户管理" />
            </label>
            <label>
              负责人
              <Input defaultValue="林宁" />
            </label>
          </div>
        </Drawer>
      )}
    </div>
  );
}
`,m={name:"Drawer",source:"import { Button, Drawer, Input } from '@ds/react-arco';",sample:'<Drawer title="编辑项目" visible={open} onCancel={close} onOk={save}>{form}</Drawer>',preview:e.jsx(a,{}),code:u,note:"从侧边编辑项目，关闭后保留列表位置。",groups:[{minWidth:320,interactive:!0,prop:"placement",title:"方向",items:[["右侧",'<Drawer visible placement="right" title="编辑项目" onCancel={close} onOk={save}>{form}</Drawer>',e.jsx("div",{style:{width:"100%",maxWidth:320,margin:"auto"},children:e.jsx(a,{placement:"right"})})],["左侧",'<Drawer visible placement="left" title="编辑项目" onCancel={close} onOk={save}>{form}</Drawer>',e.jsx("div",{style:{width:"100%",maxWidth:320,margin:"auto"},children:e.jsx(a,{placement:"left"})})]]}]};export{m as default};
