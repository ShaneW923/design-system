import{r as a,j as e,B as p,I as n}from"./Story-0KeztqQK.js";import{D as c}from"./index-Br80g08Q.js";import"./Combination-BKglUx6I.js";import"./useOverflowHidden-DZWNeFmJ.js";function r({placement:l="right"}){const[o,s]=a.useState(null),[i,t]=a.useState(!0);return e.jsxs("div",{ref:s,style:{width:"100%",height:320,position:"relative",contain:"paint",display:"grid",placeItems:"center"},children:[e.jsx(p,{onClick:()=>t(!0),children:"编辑项目"}),o&&e.jsx(c,{placement:l,title:"编辑项目",visible:i,getPopupContainer:()=>o,focusLock:!1,autoFocus:!1,width:"90%",okText:"保存",onOk:()=>t(!1),onCancel:()=>t(!1),children:e.jsxs("div",{style:{display:"grid",gap:"var(--ds-space-12)"},children:[e.jsxs("label",{children:["项目名称",e.jsx(n,{defaultValue:"客户管理"})]}),e.jsxs("label",{children:["负责人",e.jsx(n,{defaultValue:"林宁"})]})]})})]})}const m=`import { useState } from 'react';
import { Button, Drawer, Form, Input } from '@ds/react-arco';

export default function Example() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>编辑项目</Button>
      <Drawer
        title="编辑项目"
        visible={open}
        width={480}
        okText="保存"
        onOk={() => setOpen(false)}
        onCancel={() => setOpen(false)}
      >
        <Form layout="vertical">
          <Form.Item label="项目名称" field="name" initialValue="客户管理">
            <Input placeholder="请输入项目名称" />
          </Form.Item>
          <Form.Item label="负责人" field="owner">
            <Input placeholder="请输入负责人" />
          </Form.Item>
        </Form>
      </Drawer>
    </>
  );
}
`,x={name:"Drawer",source:"import { Button, Drawer, Input } from '@ds/react-arco';",preview:e.jsx(r,{}),code:m,note:"从侧边编辑项目，关闭后保留列表位置。",skip:["编辑表单","左侧抽屉"],groups:[{minWidth:320,interactive:!0,prop:"placement",title:"方向",items:[["右侧",'<Drawer visible={open} placement="right" title="编辑项目" onCancel={close} onOk={save}>{form}</Drawer>',e.jsx("div",{style:{width:"100%",maxWidth:320,margin:"auto"},children:e.jsx(r,{placement:"right"})})],["左侧",'<Drawer visible={open} placement="left" title="编辑项目" onCancel={close} onOk={save}>{form}</Drawer>',e.jsx("div",{style:{width:"100%",maxWidth:320,margin:"auto"},children:e.jsx(r,{placement:"left"})})]]}]};export{x as default};
