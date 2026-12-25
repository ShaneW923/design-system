import{j as e}from"./Story-BymA7jlQ.js";import{ScenePage as t}from"./ScenePage-DuDLJHcD.js";import{M as o}from"./FormExamples-BnZ8LAkW.js";import{O as r}from"./OpenExample-DIOPeyQx.js";import"./props-DeTBMa4e.js";import"./Article-CwMEcFAh.js";import"./document-xXZT4U1X.js";import"./button-BITHnOEL.js";import"./Probe-_bh6GtAM.js";import"./DocPage-_tAZtUkF.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Guide-Bn2ZVd09.js";import"./ModalForm-2xcu2mHR.js";import"./scrollFormError-DKvwp6M_.js";import"./EditableTable-B81dGRix.js";import"./FormList-BRI2rQ-n.js";import"./index-b7AlAV5_.js";import"./index-DfnE3de2.js";import"./AnchorLayout-MWBetIuu.js";import"./anchor-B-qoaCjk.js";import"./index-CxMuuk24.js";import"./StickyFooter-BF5jVMe6.js";import"./FieldLabel-Bt-UzYfj.js";import"./RepeatGroup-Bg-C7CVy.js";import"./Stage-CGjdGEbN.js";const i=`import { ModalForm } from '@ds/business';
import { useState } from 'react';
import { Button } from '@ds/react-arco';

export default function Example() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <>
      <Button type="primary" onClick={() => setOpen(true)}>
        新建客户
      </Button>
      <ModalForm
        visible={open}
        onClose={close}
      />
    </>
  );
}
`,s={title:"弹窗表单 ModalForm",parts:["ModalForm"],scenes:[{name:"新建客户",note:"从新建入口打开，短表单居中显示，取消后回到原位置。",id:"业务组件-表单录入-弹窗与抽屉--modal",find:".arco-modal",link:"/pattern/basic-form",width:1360,fill:!0,open:"button.arco-btn-primary"}],hero:e.jsx("div",{className:"site-business-demo",children:e.jsx(r,{name:"ModalForm"})}),code:i,anatomy:[{find:".arco-modal-header",name:"标题",need:"必有",note:"指明新建的对象"},{find:".arco-form",name:"字段区",need:"必有",note:"标签在输入框上方"},{find:".arco-modal-footer",name:"操作区",need:"必有",note:"提交和取消集中在底部"}],states:[{title:"编辑时带回原值",note:"编辑时带回客户原值，修改后关闭会先确认。",wide:!1,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(o,{})})},{title:"抽屉 480",note:"从右侧打开单列录入区，保留左侧列表位置。",wide:!1,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(o,{drawer:!0})})},{title:"宽抽屉 720",note:"复杂项目用宽抽屉，给表格留足横向空间。",wide:!1,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(o,{drawer:!0,wide:!0})})}],fit:["从列表快速新建客户","在原有内容上编辑少量字段"],unfit:["只阅读，用详情抽屉","多组连续录入，用分组表单"],rules:[["少量字段用单列","视线沿一个方向移动"],["需对照原页面时用 480 像素宽的抽屉","保留列表上下文"],["关闭前确认未保存的修改","避免丢失已填内容"]]};function P(){return e.jsx(t,{guide:s})}export{P as Page};
