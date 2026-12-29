import{r as i,j as e}from"./Story-DT2heVNY.js";import{ScenePage as p}from"./ScenePage-D8Dro72y.js";import{E as r}from"./FormExamples-BefaQTHB.js";import{E as u}from"./EditableTable-KNOPa-ms.js";import"./props-DeTBMa4e.js";import"./Article-B1eM-J3y.js";import"./document-BTUGcspV.js";import"./button-MdeLGieb.js";import"./Probe-DAjOaphx.js";import"./DocPage-jXiPm0Qr.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Guide-BsdaB4do.js";import"./ModalForm-RYDo_0aI.js";import"./scrollFormError-DKvwp6M_.js";import"./FormList-DhFwxdb5.js";import"./index-DfWswfSE.js";import"./index-C2qDrQ3S.js";import"./AnchorLayout-ERD-eLkx.js";import"./anchor-BobVl8pm.js";import"./index-CzyijAdz.js";import"./StickyFooter-B1D8EwE4.js";import"./FieldLabel-Di_OPcVQ.js";import"./RepeatGroup-D_83zz-Q.js";function t({empty:o,error:n}){const[s,a]=i.useState(n),[d,m]=i.useState(o?[]:n?[{id:"1"}]:[{id:"1",name:"陈二",role:"设计"}]);return e.jsx(u,{error:s,value:d,onChange:l=>{m(l),a(!1)},max:3})}const c=`import { EditableTable, type EditableRow } from '@ds/business';
import { useState } from 'react';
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
`,b={title:"可编辑表格 EditableTable",parts:["EditableTable"],scenes:[{name:"分组表单",note:"放在成员分组里，对齐每个人的姓名和角色，不必为每行重复打开弹窗。",id:"业务组件-表单录入-分组表单--anchor",find:".ds-editable-table",link:"/pattern/grouped-form",width:1360}],hero:e.jsx("div",{className:"site-business-demo",children:e.jsx(t,{})}),code:c,anatomy:[{find:"thead",name:"字段名",need:"必有",note:"说明每一列要填的内容"},{find:"tbody",name:"输入区",need:"自动",note:"按成员逐行显示"},{find:".ds-editable-table>button",name:"添加入口",need:"必有",note:"表尾追加成员"}],states:[{title:"整表编辑",note:"多个成员可以连续填写，最后统一校验。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(r,{})})},{title:"整行编辑",note:"编辑一行后可保存或取消，取消还原原值。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(r,{mode:"row"})})},{title:"暂无成员",note:"从空表添加首位成员。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(t,{empty:!0})})},{title:"校验未通过",note:"空白成员行提示必填字段，补齐后继续。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(t,{error:!0})})}],fit:["同组成员共用短字段","需要逐行对照和修订数据"],unfit:["一个字段反复录入，用增减列表","每项下还有子项，用重复分组"],rules:[["逐行编辑时一次只开一行","明确保存范围"],["取消时还原原值","误改不用重新录入"],["已保存行删除前确认","避免误删已有成员"]]};function H(){return e.jsx(p,{guide:b})}export{H as Page};
