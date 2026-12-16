import{r as a,j as e,B as i,au as p,I as c}from"./Story-D08SCmFM.js";function n({placement:o="right"}){const[s,r]=a.useState(null),[l,t]=a.useState(!0);return e.jsxs("div",{ref:r,style:{width:"100%",height:264,position:"relative",contain:"paint",display:"grid",placeItems:"center"},children:[e.jsx(i,{onClick:()=>t(!0),children:"编辑项目"}),s&&e.jsx(p,{placement:o,title:"编辑项目",visible:l,getPopupContainer:()=>s,focusLock:!1,autoFocus:!1,width:"90%",okText:"保存",onOk:()=>t(!1),onCancel:()=>t(!1),children:e.jsx(c,{defaultValue:"客户管理"})})]})}const u=`import { Button, Drawer, Input } from '@ds/react-arco';
import { useState } from 'react';
export default function Example({ placement = 'right' }: { placement?: 'left' | 'right' }) {
  const [host, setHost] = useState<HTMLDivElement | null>(null);
  const [open, setOpen] = useState(true);
  return (
    <div
      ref={setHost}
      style={{
        width: '100%',
        height: 264,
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
          <Input defaultValue="客户管理" />
        </Drawer>
      )}
    </div>
  );
}
`,d={name:"Drawer",source:"import { Button, Drawer, Input } from '@ds/react-arco';",sample:`<Drawer title="编辑项目" visible={open} onCancel={close} onOk={save}>
  <Input defaultValue="客户管理" />
</Drawer>`,preview:e.jsx(n,{}),code:u,note:"从侧边编辑项目，关闭后保留列表位置。",groups:[{prop:"placement",title:"方向",items:[["右侧",'<Drawer visible placement="right" title="编辑项目" />',e.jsx("div",{style:{width:320},children:e.jsx(n,{placement:"right"})})],["左侧",'<Drawer visible placement="left" title="编辑项目" />',e.jsx("div",{style:{width:320},children:e.jsx(n,{placement:"left"})})]]}]};export{d as default};
