import{r as s,j as e,B as r,ag as d,I as c}from"./Story-D08SCmFM.js";function o({loading:l=!1}){const[n,a]=s.useState(null),[i,t]=s.useState(!0);return e.jsxs("div",{ref:a,style:{width:"100%",height:272,position:"relative",contain:"paint",display:"grid",placeItems:"center"},children:[e.jsx(r,{onClick:()=>t(!0),children:"新建项目"}),n&&e.jsx(d,{confirmLoading:l,title:"新建项目",visible:i,getPopupContainer:()=>n,focusLock:!1,autoFocus:!1,style:{width:"92%",maxWidth:420},okText:"保存",onOk:()=>t(!1),onCancel:()=>t(!1),children:e.jsx(c,{placeholder:"请输入项目名称"})})]})}const p=`import { Button, Modal, Input } from '@ds/react-arco';
import { useState } from 'react';
export default function Example({ loading = false }: { loading?: boolean }) {
  const [host, setHost] = useState<HTMLDivElement | null>(null);
  const [open, setOpen] = useState(true);
  return (
    <div
      ref={setHost}
      style={{
        width: '100%',
        height: 272,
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
          <Input placeholder="请输入项目名称" />
        </Modal>
      )}
    </div>
  );
}
`,f={name:"Modal",source:"import { Button, Modal, Input } from '@ds/react-arco';",sample:'<Modal title="新建项目" visible={open} onOk={save} onCancel={close}>{form}</Modal>',preview:e.jsx(o,{}),code:p,note:"把短表单放进对话框，保存或取消后回到原页面。",groups:[{prop:"confirmLoading",title:"提交状态",items:[["可提交",'<Modal visible title="新建项目" okText="保存" />',e.jsx("div",{style:{width:324},children:e.jsx(o,{})})],["提交中",'<Modal visible title="新建项目" okText="保存" confirmLoading />',e.jsx("div",{style:{width:324},children:e.jsx(o,{loading:!0})})]]}]};export{f as default};
