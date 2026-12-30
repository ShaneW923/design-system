import{r as l,j as e,B as d,I as n}from"./Story-0KeztqQK.js";import{E as p}from"./modal-230hj-fW.js";import"./Combination-BKglUx6I.js";import"./useOverflowHidden-DZWNeFmJ.js";function o({loading:s=!1}){const[a,i]=l.useState(null),[r,t]=l.useState(!0);return e.jsxs("div",{ref:i,style:{width:"100%",height:334,position:"relative",contain:"paint",display:"grid",placeItems:"center"},children:[e.jsx(d,{onClick:()=>t(!0),children:"新建项目"}),a&&e.jsx(p,{confirmLoading:s,title:"新建项目",visible:r,getPopupContainer:()=>a,focusLock:!1,autoFocus:!1,style:{width:"92%",maxWidth:420},okText:"保存",onOk:()=>t(!1),onCancel:()=>t(!1),children:e.jsxs("div",{style:{display:"grid",gap:"var(--ds-space-12)"},children:[e.jsxs("label",{children:["项目名称",e.jsx(n,{placeholder:"请输入项目名称",defaultValue:"订单中心"})]}),e.jsxs("label",{children:["负责人",e.jsx(n,{defaultValue:"林宁"})]})]})})]})}const c=`import { useState } from 'react';
import { Button, Modal, Form, Input } from '@ds/react-arco';

export default function Example() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>新建项目</Button>
      <Modal
        title="新建项目"
        visible={open}
        okText="保存"
        onOk={() => setOpen(false)}
        onCancel={() => setOpen(false)}
      >
        <Form layout="vertical">
          <Form.Item label="项目名称" field="name">
            <Input placeholder="请输入项目名称" />
          </Form.Item>
          <Form.Item label="负责人" field="owner">
            <Input placeholder="请输入负责人" />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
}
`,h={name:"Modal",source:"import { Button, Modal, Input } from '@ds/react-arco';",preview:e.jsx(o,{}),code:c,note:"把短表单放进对话框，保存或取消后回到原页面。",skip:["弹窗表单"],groups:[{minWidth:320,interactive:!0,prop:"confirmLoading",title:"提交状态",items:[["可提交",'<Modal visible={open} title="新建项目" okText="保存" onOk={save} onCancel={close}>{form}</Modal>',e.jsx("div",{style:{width:"100%",maxWidth:324,margin:"auto"},children:e.jsx(o,{})})],["提交中",'<Modal visible={open} title="新建项目" okText="保存" confirmLoading onOk={save} onCancel={close}>{form}</Modal>',e.jsx("div",{style:{width:"100%",maxWidth:324,margin:"auto"},children:e.jsx(o,{loading:!0})})]]}]};export{h as default};
