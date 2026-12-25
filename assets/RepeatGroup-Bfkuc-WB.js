import{r as m,j as e,F as t,I as i}from"./Story-BymA7jlQ.js";import{ScenePage as s}from"./ScenePage-DuDLJHcD.js";import{R as n,a}from"./FormExamples-BnZ8LAkW.js";import{R as p}from"./RepeatGroup-Bg-C7CVy.js";import"./props-DeTBMa4e.js";import"./Article-CwMEcFAh.js";import"./document-xXZT4U1X.js";import"./button-BITHnOEL.js";import"./Probe-_bh6GtAM.js";import"./DocPage-_tAZtUkF.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Guide-Bn2ZVd09.js";import"./ModalForm-2xcu2mHR.js";import"./scrollFormError-DKvwp6M_.js";import"./EditableTable-B81dGRix.js";import"./FormList-BRI2rQ-n.js";import"./index-b7AlAV5_.js";import"./index-DfnE3de2.js";import"./AnchorLayout-MWBetIuu.js";import"./anchor-B-qoaCjk.js";import"./index-CxMuuk24.js";import"./StickyFooter-BF5jVMe6.js";import"./FieldLabel-Bt-UzYfj.js";function d(){const o=m.useId().replace(/:/g,"");return e.jsx(t,{id:o,layout:"vertical",children:e.jsx(p,{field:"teams",name:"团队",children:r=>e.jsxs(e.Fragment,{children:[e.jsx(t.Item,{field:r+".name",label:"团队名称",children:e.jsx(i,{})}),e.jsx(t.Item,{field:r+".lead",label:"负责人",children:e.jsx(i,{})})]})})})}const l=`import { useId } from 'react';
import { RepeatGroup } from '@ds/business';
import { Input, Form } from '@ds/react-arco';
export default function Example() {
  const id = useId().replace(/:/g, '');
  return (
    <Form id={id} layout="vertical">
      <RepeatGroup field="teams" name="团队">
        {(field) => (
          <>
            <Form.Item field={field + '.name'} label="团队名称">
              <Input />
            </Form.Item>
            <Form.Item field={field + '.lead'} label="负责人">
              <Input />
            </Form.Item>
          </>
        )}
      </RepeatGroup>
    </Form>
  );
}
`,u={title:"重复分组 RepeatGroup",parts:["RepeatGroup","FormList"],scenes:[{name:"嵌套表单",note:"在团队表单内部按组追加信息，每组包含独立字段，避免成员归属混淆。",id:"业务组件-表单录入-嵌套表单--default",find:"div:has(>section>div>h3):has(>button.arco-btn-dashed)",link:"/pattern/nested-form",width:1360}],hero:e.jsx("div",{className:"site-business-demo",children:e.jsx(d,{})}),code:l,anatomy:[{find:"h3",name:"分组编号",need:"自动",note:"根据位置连续编号"},{find:"input",name:"组内字段",need:"可选",note:"每一组单独录入"},{find:"button.arco-btn-dashed",name:"追加入口",need:"必有",note:"到上限后显示限制"}],states:[{title:"删除已填的组",note:"填写后尝试移除，先核对删除提示。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(n,{})})},{title:"每组只有一行",note:"一组只有一两个字段时排成一行，操作放在行尾。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(a,{})})}],fit:["一份表单填写多个团队","各组内还需添加不同数量的子项"],unfit:["单个固定区块，用表单分组","短字段批量比较，用可编辑表格"],rules:[["保留最少组数","防止删空必要信息"],["达到上限后说明数量","用户知道为何不能继续"],["删除已填组先确认","避免整组内容丢失"]]};function B(){return e.jsx(s,{guide:u})}export{B as Page};
