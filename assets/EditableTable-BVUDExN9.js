import{r as o,j as t}from"./Story-0KeztqQK.js";import{ScenePage as d}from"./ScenePage-OSU9KGrB.js";import{E as r}from"./FormExamples-DFLACqzJ.js";import{E as u}from"./shell-CdoqLhqD.js";import"./props-BjgCgTxl.js";import"./Article-CIubhS2l.js";import"./DocSite-DVMOpB3F.js";import"./document-D87Poor3.js";import"./Copy-5lj3hepG.js";/* empty css               */import"./Probe-COY9AnFl.js";import"./DocPage-DJNgJnzv.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Fold-D4VMGyAy.js";import"./Guide-Duz-LDQy.js";/* empty css               */import"./Properties-BoZXd1sJ.js";import"./DetailDrawer-B7iWr0zi.js";import"./IconAction-DaeDoSEz.js";import"./ActionBar-B7vWSet1.js";import"./modal-230hj-fW.js";import"./Combination-BKglUx6I.js";import"./useOverflowHidden-DZWNeFmJ.js";import"./index-CJ2pMJS1.js";import"./index-CCe2diJm.js";import"./index-Ch7ETiQG.js";import"./index-BWSxdH3f.js";import"./index-Bup1azeT.js";import"./QuickViews-B0J4MiZm.js";import"./tabs-DRuN4_Ot.js";import"./index-iUZr0R9i.js";import"./isEqualWith-Do_JQrVS.js";import"./Person-CdNs1e9P.js";import"./timeline-BsY5LpOX.js";import"./InfoGrid-BNagkzy9.js";import"./EmptyValue-B5uukTwd.js";import"./index-CuMZxxsQ.js";import"./index-BigMI-x9.js";import"./index-CK35PzkS.js";import"./index-Br80g08Q.js";import"./AnchorLayout-JPmCHd_4.js";import"./anchor-D6bFT_YS.js";import"./index-BL3T9JNa.js";import"./StickyFooter-D8T8IJ82.js";import"./FormList-2M2advMY.js";import"./index-CC0Nj8Ey.js";import"./index-harkFgqA.js";import"./row-zexRycOa.js";import"./index-DAg5fBB5.js";import"./index-DMRlLcfl.js";import"./index-Czb5chkv.js";import"./FieldLabel-CW8-KcLu.js";import"./RepeatGroup-CUcRi-Ki.js";/* empty css               */import"./ModalForm-D2tg2wKJ.js";import"./confirm-BBOQE3fL.js";import"./index-C_DzScwV.js";import"./ListTemplate-BK2bPbmm.js";import"./PageContainer-DVdW0D3i.js";import"./index-D70stGDM.js";import"./time-picker-DF3V4kIp.js";import"./pad-Ce9AuOHC.js";import"./index-CPlSl-UA.js";import"./index-DazcWdWK.js";import"./index-CkL-HP5y.js";import"./index-DeQGuVZJ.js";import"./index-6EioWVG1.js";import"./index-edF17HQ5.js";import"./QuickFilterBar-CAB6R3_v.js";import"./TableCard-C7HWHODC.js";import"./index-CzhI0Dw3.js";import"./StatusDot-CJ-mmpLF.js";import"./index-CCsKSGAq.js";const c=[{key:"name",title:"姓名"},{key:"role",title:"角色"}];function e({empty:m,error:i}){const[p,s]=o.useState(i),[n,a]=o.useState(m?[]:i?[{id:"1"}]:[{id:"1",name:"陈二",role:"设计"}]);return t.jsx(u,{name:"成员",columns:c,error:p,value:n,onChange:l=>{a(l),s(!1)},max:3})}const b=`import {
  EditableTable,
  type EditableColumn,
  type EditableRow,
} from '@ds/business';
import { useState } from 'react';

const columns: EditableColumn[] = [
  { key: 'name', title: '姓名' },
  { key: 'role', title: '角色' },
];

export default function Example({
  empty,
  error,
}: {
  empty?: boolean;
  error?: boolean;
}) {
  const [invalid, setInvalid] = useState(error);
  const [rows, setRows] = useState<EditableRow[]>(
    empty
      ? []
      : error
        ? [{ id: '1' }]
        : [{ id: '1', name: '陈二', role: '设计' }],
  );
  return (
    <EditableTable
      name="成员"
      columns={columns}
      error={invalid}
      value={rows}
      onChange={(next) => {
        setRows(next);
        setInvalid(false);
      }}
      max={3}
    />
  );
}
`,x={title:"可编辑表格 EditableTable",parts:["EditableTable"],scenes:[{name:"分组表单",note:"放在成员分组里，对齐每个人的姓名和角色，不必为每行重复打开弹窗。",id:"业务组件-表单录入-分组表单--anchor",find:".ds-editable-table",link:"/pattern/grouped-form",width:1360}],hero:t.jsx("div",{className:"site-business-demo",children:t.jsx(e,{})}),code:b,anatomy:[{find:"thead",name:"字段名",need:"必有",note:"说明每一列要填的内容"},{find:"tbody",name:"输入区",need:"自动",note:"按成员逐行显示"},{find:".ds-editable-table>button",name:"添加入口",need:"必有",note:"表尾追加成员"}],states:[{title:"整表编辑",note:"多个成员可以连续填写，最后统一校验。",wide:!0,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(r,{})})},{title:"整行编辑",note:"编辑一行后可保存或取消，取消还原原值。",wide:!0,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(r,{mode:"row"})})},{title:"暂无成员",note:"从空表添加首位成员。",wide:!0,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(e,{empty:!0})})},{title:"校验未通过",note:"空白成员行提示必填字段，补齐后继续。",wide:!0,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(e,{error:!0})})}],fit:["同组成员共用短字段","需要逐行对照和修订数据"],unfit:["一个字段反复录入，用增减列表","每项下还有子项，用重复分组"],rules:[["逐行编辑时一次只开一行","明确保存范围"],["取消时还原原值","误改不用重新录入"],["已保存行删除前确认","避免误删已有成员"]]};function Dt(){return t.jsx(d,{guide:x})}export{Dt as Page};
