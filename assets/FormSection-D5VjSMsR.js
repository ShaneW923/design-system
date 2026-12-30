import{j as t,I as m,r as n}from"./Story-0KeztqQK.js";import{ScenePage as s}from"./ScenePage-OSU9KGrB.js";import{S as l,L as a}from"./FormExamples-DFLACqzJ.js";import{F as d}from"./DetailDrawer-B7iWr0zi.js";import{F as c}from"./FieldLabel-CW8-KcLu.js";import{F as i}from"./index-CC0Nj8Ey.js";import{A as u}from"./AnchorLayout-JPmCHd_4.js";import"./props-BjgCgTxl.js";import"./Article-CIubhS2l.js";import"./DocSite-DVMOpB3F.js";import"./document-D87Poor3.js";import"./Copy-5lj3hepG.js";/* empty css               */import"./Probe-COY9AnFl.js";import"./DocPage-DJNgJnzv.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Fold-D4VMGyAy.js";import"./Guide-Duz-LDQy.js";/* empty css               */import"./Properties-BoZXd1sJ.js";import"./StickyFooter-D8T8IJ82.js";import"./FormList-2M2advMY.js";import"./IconAction-DaeDoSEz.js";import"./index-DMRlLcfl.js";import"./index-Czb5chkv.js";import"./shell-CdoqLhqD.js";import"./ModalForm-D2tg2wKJ.js";import"./confirm-BBOQE3fL.js";import"./modal-230hj-fW.js";import"./Combination-BKglUx6I.js";import"./useOverflowHidden-DZWNeFmJ.js";import"./index-Br80g08Q.js";import"./index-C_DzScwV.js";import"./index-iUZr0R9i.js";import"./ListTemplate-BK2bPbmm.js";import"./PageContainer-DVdW0D3i.js";import"./index-CJ2pMJS1.js";import"./index-CCe2diJm.js";import"./index-Ch7ETiQG.js";import"./Person-CdNs1e9P.js";import"./index-D70stGDM.js";import"./time-picker-DF3V4kIp.js";import"./pad-Ce9AuOHC.js";import"./index-CPlSl-UA.js";import"./index-DazcWdWK.js";import"./index-CkL-HP5y.js";import"./index-DeQGuVZJ.js";import"./index-6EioWVG1.js";import"./index-BigMI-x9.js";import"./tabs-DRuN4_Ot.js";import"./isEqualWith-Do_JQrVS.js";import"./index-edF17HQ5.js";import"./QuickFilterBar-CAB6R3_v.js";import"./TableCard-C7HWHODC.js";import"./index-CzhI0Dw3.js";import"./StatusDot-CJ-mmpLF.js";import"./index-CCsKSGAq.js";import"./RepeatGroup-CUcRi-Ki.js";/* empty css               */import"./ActionBar-B7vWSet1.js";import"./index-BWSxdH3f.js";import"./index-Bup1azeT.js";import"./QuickViews-B0J4MiZm.js";import"./timeline-BsY5LpOX.js";import"./InfoGrid-BNagkzy9.js";import"./EmptyValue-B5uukTwd.js";import"./index-CuMZxxsQ.js";import"./index-CK35PzkS.js";import"./index-DAg5fBB5.js";import"./index-harkFgqA.js";import"./row-zexRycOa.js";import"./anchor-D6bFT_YS.js";import"./index-BL3T9JNa.js";function h(){return t.jsx(i,{layout:"vertical",children:t.jsxs(d,{title:"基础信息",description:"填写后用于项目检索",children:[t.jsx(i.Item,{label:"项目名称",field:"project",children:t.jsx(m,{placeholder:"请输入名称"})}),t.jsx(i.Item,{label:t.jsx(c,{help:"仅团队成员可见",children:"内部备注"}),field:"note",children:t.jsx(m.TextArea,{placeholder:"补充说明"})})]})})}const x=`import { FormSection, FieldLabel } from '@ds/business';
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
`;function f(){const r="section"+n.useId().replace(/:/g,""),e=["基本信息","协作成员","权限","附件"].map((o,p)=>({title:o,id:r+p}));return t.jsx("div",{id:r,style:{height:240,overflow:"auto"},children:t.jsx(u,{scrollContainer:"#"+r,items:e,children:t.jsx("div",{children:e.map(o=>t.jsx("div",{id:o.id,style:{height:240},children:o.title},o.id))})})})}function j(r){r.target.closest(".ds-form-anchor a")&&r.preventDefault()}const F={title:"表单分组 FormSection",parts:["FormSection","AnchorLayout","FieldLabel"],scenes:[{name:"分组表单",note:"把连续字段按主题拆开，左侧目录可以直接定位到对应分组。",id:"业务组件-表单录入-分组表单--anchor",find:".arco-form .arco-card",link:"/pattern/grouped-form",width:1360}],hero:t.jsx("div",{className:"site-business-demo",children:t.jsx(h,{})}),code:x,anatomy:[{find:".arco-card-header",name:"分组标题",need:"必有",note:"界定当前填写范围"},{find:".arco-input",name:"输入框",need:"可选",note:"展示组内需要填写的内容"}],states:[{title:"带说明和提示",note:"分组说明补充填写要求。",wide:!0,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(l,{})})},{title:"左侧目录定位",note:"点击目录可定位到目标区块。",wide:!0,children:t.jsx("div",{className:"site-business-demo",onClick:j,children:t.jsx(f,{})})},{title:"字段说明",note:"补充说明收进问号，指上去再看。",wide:!0,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(a,{})})}],fit:["长表单按主题组织","字段多到需要目录定位"],unfit:["逐步推进，用分步表单","同构条目反复填写，用重复分组"],rules:[["相近字段放在一起","减少上下查找"],["目录文字与组标题一致","定位后能确认位置"],["字段提示紧靠标签","填写前就能读到限制"]]};function Bt(){return t.jsx(s,{guide:F})}export{Bt as Page};
