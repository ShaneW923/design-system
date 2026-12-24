import{r,j as e,I as l,B as n,M as u}from"./Story-DSuaXLQp.js";import{ScenePage as m}from"./ScenePage-Bv4fkPV4.js";import{S as p}from"./StickyFooter-B6lwKsvF.js";import"./props-DeTBMa4e.js";import"./Article-DO25C58e.js";import"./document-6KUBFwtr.js";import"./button-BgHMn4KV.js";import"./Probe-DsXWbGBu.js";import"./DocPage-C6xtFjEE.js";import"./follow-CnpPpc0A.js";import"./button-BrBf1PjM.js";import"./Properties-t2Qs4ATb.js";function i({short:a=!1,requireChange:d=!1}){const[t,c]=r.useState("协作平台"),[s,o]=r.useState(t);return e.jsxs("div",{style:{maxHeight:220,overflow:"auto"},children:[e.jsxs("div",{style:{minHeight:a?64:340},children:["项目名称",e.jsx(l,{value:s,onChange:o})]}),e.jsxs(p,{children:[e.jsx(n,{onClick:()=>o(t),children:"取消"}),e.jsx(n,{type:"primary",disabled:d&&s===t,onClick:()=>{c(s),u.success("已保存")},children:"保存"})]})]})}const f=`import { StickyFooter } from '@ds/business';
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
`,h={title:"吸底操作栏 StickyFooter",parts:["StickyFooter"],scenes:[{name:"基础表单",note:"在表单末尾固定保存入口，滚动核对前面的字段时仍能提交。",id:"业务组件-表单录入-基础表单--default",find:".ds-form-page>div:last-child",link:"/pattern/basic-form",width:1360}],hero:e.jsx("div",{className:"site-business-demo",children:e.jsx(i,{})}),code:f,anatomy:[{find:"button:first-child",name:"取消",need:"可选",note:"恢复上次保存内容"},{find:"button:last-child",name:"保存",need:"可选",note:"保留当前输入"}],states:[{title:"短表单",note:"短内容下按钮跟在字段后。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(i,{short:!0})})},{title:"按修改启用",note:"没有修改时保存不可用，输入后恢复。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(i,{requireChange:!0})})}],fit:["长页面持续需要保存","多个分组统一提交"],unfit:["详情动作，用操作栏","短弹窗，用弹窗表单自带底栏"],rules:[["操作靠右排列","便于按顺序完成"],["底栏贴住滚动容器","长表单不用滚到底"],["抽屉内用原有底栏","避免两层分隔"]]};function E(){return e.jsx(m,{guide:h})}export{E as Page};
