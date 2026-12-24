import{j as e,F as i,D as l,I as n,r as m}from"./Story-DSuaXLQp.js";import{ScenePage as a}from"./ScenePage-Bv4fkPV4.js";import{S as d,L as c}from"./FormExamples-Xb0wmo-e.js";import{F as p}from"./FieldLabel-CMq17M2e.js";import{A as u}from"./AnchorLayout-DBZXDTqe.js";import"./props-DeTBMa4e.js";import"./Article-DO25C58e.js";import"./document-6KUBFwtr.js";import"./button-BgHMn4KV.js";import"./Probe-DsXWbGBu.js";import"./DocPage-C6xtFjEE.js";import"./follow-CnpPpc0A.js";import"./button-BrBf1PjM.js";import"./Properties-t2Qs4ATb.js";import"./ModalForm-DBIJSU6U.js";import"./scrollFormError-DKvwp6M_.js";import"./EditableTable-D_M3JU5U.js";import"./FormList-BXnxog3s.js";import"./index-BIIIwKqz.js";import"./index-CQPbH4yF.js";import"./StickyFooter-B6lwKsvF.js";import"./RepeatGroup-ZrNDBAXW.js";import"./anchor-DNCdvZTZ.js";import"./index-CdnVtSz0.js";function h(){return e.jsx(i,{layout:"vertical",children:e.jsxs(l,{title:"基础信息",description:"填写后用于项目检索",children:[e.jsx(i.Item,{label:"项目名称",field:"project",children:e.jsx(n,{placeholder:"请输入名称"})}),e.jsx(i.Item,{label:e.jsx(p,{help:"仅团队成员可见",children:"内部备注"}),field:"note",children:e.jsx(n.TextArea,{placeholder:"补充说明"})})]})})}const x=`import { FormSection, FieldLabel } from '@ds/business';
import { Input, Form } from '@ds/react-arco';
export default function Example() {
  return (
    <Form layout="vertical">
      <FormSection
        title="基础信息"
        description="填写后用于项目检索"
      >
        <Form.Item label="项目名称" field="project">
          <Input placeholder="请输入名称" />
        </Form.Item>
        <Form.Item
          label={
            <FieldLabel help="仅团队成员可见">
              内部备注
            </FieldLabel>
          }
          field="note"
        >
          <Input.TextArea placeholder="补充说明" />
        </Form.Item>
      </FormSection>
    </Form>
  );
}
`;function f(){const t="section"+m.useId().replace(/:/g,""),o=["基本信息","协作成员","权限","附件"].map((r,s)=>({title:r,id:t+s}));return e.jsx("div",{id:t,style:{height:240,overflow:"auto"},children:e.jsx(u,{scrollContainer:"#"+t,items:o,children:e.jsx("div",{children:o.map(r=>e.jsx("div",{id:r.id,style:{height:240},children:r.title},r.id))})})})}function j(t){t.target.closest(".ds-form-anchor a")&&t.preventDefault()}const F={title:"表单分组 FormSection",parts:["FormSection","AnchorLayout","FieldLabel"],scenes:[{name:"分组表单",note:"把连续字段按主题拆开，左侧目录可以直接定位到对应分组。",id:"业务组件-表单录入-分组表单--anchor",find:".arco-form .arco-card",link:"/pattern/grouped-form",width:1360}],hero:e.jsx("div",{className:"site-business-demo",children:e.jsx(h,{})}),code:x,anatomy:[{find:".arco-card-header",name:"分组标题",need:"必有",note:"界定当前填写范围"},{find:".arco-input",name:"输入框",need:"可选",note:"展示组内需要填写的内容"}],states:[{title:"带说明和提示",note:"分组说明补充填写要求。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(d,{})})},{title:"左侧目录定位",note:"点击目录可定位到目标区块。",wide:!0,children:e.jsx("div",{className:"site-business-demo",onClick:j,children:e.jsx(f,{})})},{title:"字段说明",note:"补充说明收进问号，指上去再看。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(c,{})})}],fit:["长表单按主题组织","字段多到需要目录定位"],unfit:["逐步推进，用分步表单","同构条目反复填写，用重复分组"],rules:[["相近字段放在一起","减少上下查找"],["目录文字与组标题一致","定位后能确认位置"],["字段提示紧靠标签","填写前就能读到限制"]]};function K(){return e.jsx(a,{guide:F})}export{K as Page};
