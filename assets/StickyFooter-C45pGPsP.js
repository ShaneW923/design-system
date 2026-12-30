import{r,j as e,I as c,B as n,M as l}from"./Story-0KeztqQK.js";import{ScenePage as u}from"./ScenePage-OSU9KGrB.js";import{S as p}from"./StickyFooter-D8T8IJ82.js";import"./props-BjgCgTxl.js";import"./Article-CIubhS2l.js";import"./DocSite-DVMOpB3F.js";import"./document-D87Poor3.js";import"./Copy-5lj3hepG.js";/* empty css               */import"./Probe-COY9AnFl.js";import"./DocPage-DJNgJnzv.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Fold-D4VMGyAy.js";import"./Guide-Duz-LDQy.js";/* empty css               */import"./Properties-BoZXd1sJ.js";function i({short:a=!1,requireChange:d=!1}){const[t,m]=r.useState("协作平台"),[s,o]=r.useState(t);return e.jsxs("div",{style:{maxHeight:220,overflow:"auto"},children:[e.jsxs("div",{style:{minHeight:a?64:340},children:["项目名称",e.jsx(c,{value:s,onChange:o})]}),e.jsxs(p,{children:[e.jsx(n,{onClick:()=>o(t),children:"取消"}),e.jsx(n,{type:"primary",disabled:d&&s===t,onClick:()=>{m(s),l.success("已保存")},children:"保存"})]})]})}const f=`import { StickyFooter } from '@ds/business';
import { Button, Input, Message } from '@ds/react-arco';
import { useState } from 'react';
export default function Example({
  short = false,
  requireChange = false,
}) {
  const [saved, save] = useState('协作平台');
  const [draft, edit] = useState(saved);
  return (
    <div style={{ maxHeight: 220, overflow: 'auto' }}>
      <div style={{ minHeight: short ? 64 : 340 }}>
        项目名称
        <Input value={draft} onChange={edit} />
      </div>
      <StickyFooter>
        <Button onClick={() => edit(saved)}>取消</Button>
        <Button
          type="primary"
          disabled={requireChange && draft === saved}
          onClick={() => {
            save(draft);
            Message.success('已保存');
          }}
        >
          保存
        </Button>
      </StickyFooter>
    </div>
  );
}
`,h={title:"吸底操作栏 StickyFooter",parts:["StickyFooter"],scenes:[{name:"基础表单",note:"在表单末尾固定保存入口，滚动核对前面的字段时仍能提交。",id:"业务组件-表单录入-基础表单--default",find:".ds-form-page>div:last-child",link:"/pattern/basic-form",width:1360}],hero:e.jsx("div",{className:"site-business-demo",children:e.jsx(i,{})}),code:f,anatomy:[{find:"button:first-child",name:"取消",need:"可选",note:"恢复上次保存内容"},{find:"button:last-child",name:"保存",need:"可选",note:"保留当前输入"}],states:[{title:"短表单",note:"短内容下按钮跟在字段后。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(i,{short:!0})})},{title:"按修改启用",note:"没有修改时保存不可用，输入后恢复。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(i,{requireChange:!0})})}],fit:["长页面持续需要保存","多个分组统一提交"],unfit:["详情动作，用操作栏","短弹窗，用弹窗表单自带底栏"],rules:[["操作靠右排列","便于按顺序完成"],["底栏贴住滚动容器","长表单不用滚到底"],["抽屉内用原有底栏","避免两层分隔"]]};function N(){return e.jsx(u,{guide:h})}export{N as Page};
