import{r as m,j as t,I as o}from"./Story-0KeztqQK.js";import{ScenePage as p}from"./ScenePage-OSU9KGrB.js";import{R as s,a as n}from"./FormExamples-DFLACqzJ.js";import{R as a}from"./RepeatGroup-CUcRi-Ki.js";import{F as r}from"./index-CC0Nj8Ey.js";import"./props-BjgCgTxl.js";import"./Article-CIubhS2l.js";import"./DocSite-DVMOpB3F.js";import"./document-D87Poor3.js";import"./Copy-5lj3hepG.js";/* empty css               */import"./Probe-COY9AnFl.js";import"./DocPage-DJNgJnzv.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Fold-D4VMGyAy.js";import"./Guide-Duz-LDQy.js";/* empty css               */import"./Properties-BoZXd1sJ.js";import"./DetailDrawer-B7iWr0zi.js";import"./IconAction-DaeDoSEz.js";import"./ActionBar-B7vWSet1.js";import"./modal-230hj-fW.js";import"./Combination-BKglUx6I.js";import"./useOverflowHidden-DZWNeFmJ.js";import"./index-CJ2pMJS1.js";import"./index-CCe2diJm.js";import"./index-Ch7ETiQG.js";import"./index-BWSxdH3f.js";import"./index-Bup1azeT.js";import"./QuickViews-B0J4MiZm.js";import"./tabs-DRuN4_Ot.js";import"./index-iUZr0R9i.js";import"./isEqualWith-Do_JQrVS.js";import"./Person-CdNs1e9P.js";import"./timeline-BsY5LpOX.js";import"./InfoGrid-BNagkzy9.js";import"./EmptyValue-B5uukTwd.js";import"./index-CuMZxxsQ.js";import"./index-BigMI-x9.js";import"./index-CK35PzkS.js";import"./index-Br80g08Q.js";import"./AnchorLayout-JPmCHd_4.js";import"./anchor-D6bFT_YS.js";import"./index-BL3T9JNa.js";import"./StickyFooter-D8T8IJ82.js";import"./FormList-2M2advMY.js";import"./index-DMRlLcfl.js";import"./index-Czb5chkv.js";import"./FieldLabel-CW8-KcLu.js";import"./index-DAg5fBB5.js";import"./shell-CdoqLhqD.js";import"./ModalForm-D2tg2wKJ.js";import"./confirm-BBOQE3fL.js";import"./index-C_DzScwV.js";import"./ListTemplate-BK2bPbmm.js";import"./PageContainer-DVdW0D3i.js";import"./index-D70stGDM.js";import"./time-picker-DF3V4kIp.js";import"./pad-Ce9AuOHC.js";import"./index-CPlSl-UA.js";import"./index-DazcWdWK.js";import"./index-CkL-HP5y.js";import"./index-DeQGuVZJ.js";import"./index-6EioWVG1.js";import"./index-edF17HQ5.js";import"./QuickFilterBar-CAB6R3_v.js";import"./TableCard-C7HWHODC.js";import"./index-CzhI0Dw3.js";import"./StatusDot-CJ-mmpLF.js";import"./index-CCsKSGAq.js";/* empty css               */import"./index-harkFgqA.js";import"./row-zexRycOa.js";function d(){const e=m.useId().replace(/:/g,"");return t.jsx(r,{id:e,layout:"vertical",children:t.jsx(a,{field:"teams",name:"团队",children:i=>t.jsxs(t.Fragment,{children:[t.jsx(r.Item,{field:i+".name",label:"团队名称",children:t.jsx(o,{})}),t.jsx(r.Item,{field:i+".lead",label:"负责人",children:t.jsx(o,{})})]})})})}const l=`import { useId } from 'react';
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
`,u={title:"重复分组 RepeatGroup",parts:["RepeatGroup","FormList"],scenes:[{name:"嵌套表单",note:"在团队表单内部按组追加信息，每组包含独立字段，避免成员归属混淆。",id:"业务组件-表单录入-嵌套表单--default",find:"div:has(>section>div>h3):has(>button.arco-btn-dashed)",link:"/pattern/nested-form",width:1360}],hero:t.jsx("div",{className:"site-business-demo",children:t.jsx(d,{})}),code:l,anatomy:[{find:"h3",name:"分组编号",need:"自动",note:"根据位置连续编号"},{find:"input",name:"组内字段",need:"可选",note:"每一组单独录入"},{find:"button.arco-btn-dashed",name:"追加入口",need:"必有",note:"到上限后显示限制"}],states:[{title:"删除已填的组",note:"填写后尝试移除，先核对删除提示。",wide:!0,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(s,{})})},{title:"每组只有一行",note:"一组只有一两个字段时排成一行，操作放在行尾。",wide:!0,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(n,{})})}],fit:["一份表单填写多个团队","各组内还需添加不同数量的子项"],unfit:["单个固定区块，用表单分组","短字段批量比较，用可编辑表格"],rules:[["保留最少组数","防止删空必要信息"],["达到上限后说明数量","用户知道为何不能继续"],["删除已填组先确认","避免整组内容丢失"]]};function St(){return t.jsx(p,{guide:u})}export{St as Page};
