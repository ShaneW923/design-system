import{r as a,j as e,B as r,a6 as c,I as n}from"./Story-DSuaXLQp.js";function o({loading:s=!1}){const[l,i]=a.useState(null),[d,t]=a.useState(!0);return e.jsxs("div",{ref:i,style:{width:"100%",height:334,position:"relative",contain:"paint",display:"grid",placeItems:"center"},children:[e.jsx(r,{onClick:()=>t(!0),children:"新建项目"}),l&&e.jsx(c,{confirmLoading:s,title:"新建项目",visible:d,getPopupContainer:()=>l,focusLock:!1,autoFocus:!1,style:{width:"92%",maxWidth:420},okText:"保存",onOk:()=>t(!1),onCancel:()=>t(!1),children:e.jsxs("div",{style:{display:"grid",gap:12},children:[e.jsxs("label",{children:["项目名称",e.jsx(n,{placeholder:"请输入项目名称",defaultValue:"订单中心"})]}),e.jsxs("label",{children:["负责人",e.jsx(n,{defaultValue:"林宁"})]})]})})]})}const u=`import { Button, Modal, Input } from '@ds/react-arco';
import { useState } from 'react';
export default function Example({ loading = false }: { loading?: boolean }) {
  const [host, setHost] = useState<HTMLDivElement | null>(null);
  const [open, setOpen] = useState(true);
  return (
    <div
      ref={setHost}
      style={{
        width: '100%',
        height: 334,
        position: 'relative',
        contain: 'paint',
        display: 'grid',
        placeItems: 'center',
      }}
    >
      <Button onClick={() => setOpen(true)}>新建项目</Button>
      {host && (
        <Modal
          confirmLoading={loading}
          title="新建项目"
          visible={open}
          getPopupContainer={() => host}
          focusLock={false}
          autoFocus={false}
          style={{ width: '92%', maxWidth: 420 }}
          okText="保存"
          onOk={() => setOpen(false)}
          onCancel={() => setOpen(false)}
        >
          <div style={{ display: 'grid', gap: 12 }}>
            <label>
              项目名称
              <Input placeholder="请输入项目名称" defaultValue="订单中心" />
            </label>
            <label>
              负责人
              <Input defaultValue="林宁" />
            </label>
          </div>
        </Modal>
      )}
    </div>
  );
}
`,m={name:"Modal",source:"import { Button, Modal, Input } from '@ds/react-arco';",sample:'<Modal title="新建项目" visible={open} onOk={save} onCancel={close}>{form}</Modal>',preview:e.jsx(o,{}),code:u,note:"把短表单放进对话框，保存或取消后回到原页面。",groups:[{minWidth:320,interactive:!0,prop:"confirmLoading",title:"提交状态",items:[["可提交",'<Modal visible title="新建项目" okText="保存" onOk={save} onCancel={close}>{form}</Modal>',e.jsx("div",{style:{width:"100%",maxWidth:324,margin:"auto"},children:e.jsx(o,{})})],["提交中",'<Modal visible title="新建项目" okText="保存" confirmLoading onOk={save} onCancel={close}>{form}</Modal>',e.jsx("div",{style:{width:"100%",maxWidth:324,margin:"auto"},children:e.jsx(o,{loading:!0})})]]}]};export{m as default};
