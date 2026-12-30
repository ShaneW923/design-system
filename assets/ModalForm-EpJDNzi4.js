import{j as o}from"./Story-0KeztqQK.js";import{ScenePage as r}from"./ScenePage-OSU9KGrB.js";import{M as t}from"./FormExamples-DFLACqzJ.js";import{O as e}from"./OpenExample-Dg3uUkxz.js";import"./props-BjgCgTxl.js";import"./Article-CIubhS2l.js";import"./DocSite-DVMOpB3F.js";import"./document-D87Poor3.js";import"./Copy-5lj3hepG.js";/* empty css               */import"./Probe-COY9AnFl.js";import"./DocPage-DJNgJnzv.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Fold-D4VMGyAy.js";import"./Guide-Duz-LDQy.js";/* empty css               */import"./Properties-BoZXd1sJ.js";import"./DetailDrawer-B7iWr0zi.js";import"./IconAction-DaeDoSEz.js";import"./ActionBar-B7vWSet1.js";import"./modal-230hj-fW.js";import"./Combination-BKglUx6I.js";import"./useOverflowHidden-DZWNeFmJ.js";import"./index-CJ2pMJS1.js";import"./index-CCe2diJm.js";import"./index-Ch7ETiQG.js";import"./index-BWSxdH3f.js";import"./index-Bup1azeT.js";import"./QuickViews-B0J4MiZm.js";import"./tabs-DRuN4_Ot.js";import"./index-iUZr0R9i.js";import"./isEqualWith-Do_JQrVS.js";import"./Person-CdNs1e9P.js";import"./timeline-BsY5LpOX.js";import"./InfoGrid-BNagkzy9.js";import"./EmptyValue-B5uukTwd.js";import"./index-CuMZxxsQ.js";import"./index-BigMI-x9.js";import"./index-CK35PzkS.js";import"./index-Br80g08Q.js";import"./AnchorLayout-JPmCHd_4.js";import"./anchor-D6bFT_YS.js";import"./index-BL3T9JNa.js";import"./StickyFooter-D8T8IJ82.js";import"./FormList-2M2advMY.js";import"./index-CC0Nj8Ey.js";import"./index-harkFgqA.js";import"./row-zexRycOa.js";import"./index-DAg5fBB5.js";import"./index-DMRlLcfl.js";import"./index-Czb5chkv.js";import"./FieldLabel-CW8-KcLu.js";import"./shell-CdoqLhqD.js";import"./ModalForm-D2tg2wKJ.js";import"./confirm-BBOQE3fL.js";import"./index-C_DzScwV.js";import"./ListTemplate-BK2bPbmm.js";import"./PageContainer-DVdW0D3i.js";import"./index-D70stGDM.js";import"./time-picker-DF3V4kIp.js";import"./pad-Ce9AuOHC.js";import"./index-CPlSl-UA.js";import"./index-DazcWdWK.js";import"./index-CkL-HP5y.js";import"./index-DeQGuVZJ.js";import"./index-6EioWVG1.js";import"./index-edF17HQ5.js";import"./QuickFilterBar-CAB6R3_v.js";import"./TableCard-C7HWHODC.js";import"./index-CzhI0Dw3.js";import"./StatusDot-CJ-mmpLF.js";import"./index-CCsKSGAq.js";import"./RepeatGroup-CUcRi-Ki.js";/* empty css               */import"./Stage-CDRhNugd.js";const i=`import { ModalForm } from '@ds/business';
import { useState } from 'react';
import { Button, Form, Input, Select } from '@ds/react-arco';

interface Customer {
  name: string;
  owner?: string;
}

// 换成你的接口：失败时抛出错误，弹窗会保留已填内容
async function save(values: Customer) {
  await new Promise((resolve) => setTimeout(resolve, 600));
  console.log(values);
}

export default function Example() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button type="primary" onClick={() => setOpen(true)}>
        新建客户
      </Button>
      <ModalForm<Customer>
        title="新建客户"
        visible={open}
        onClose={() => setOpen(false)}
        onSubmit={save}
      >
        <Form.Item
          label="客户名称"
          field="name"
          rules={[{ required: true, message: '请输入客户名称' }]}
        >
          <Input placeholder="请输入客户名称" />
        </Form.Item>
        <Form.Item label="负责人" field="owner">
          <Select
            placeholder="请选择负责人"
            options={['林一', '陈二']}
            allowClear
          />
        </Form.Item>
      </ModalForm>
    </>
  );
}
`,m={title:"弹窗表单 ModalForm",parts:["ModalForm"],scenes:[{name:"新建客户",note:"从新建入口打开，短表单居中显示，取消后回到原位置。",id:"业务组件-表单录入-弹窗与抽屉--modal",find:".arco-modal",link:"/pattern/basic-form",width:1360,fill:!0,open:"button.arco-btn-primary"}],hero:o.jsx("div",{className:"site-business-demo",children:o.jsx(e,{name:"ModalForm"})}),code:i,anatomy:[{find:".arco-modal-header",name:"标题",need:"必有",note:"指明新建的对象"},{find:".arco-form",name:"字段区",need:"必有",note:"标签在输入框上方"},{find:".arco-modal-footer",name:"操作区",need:"必有",note:"提交和取消集中在底部"}],states:[{title:"编辑时带回原值",note:"编辑时带回客户原值，修改后关闭会先确认。",wide:!1,children:o.jsx("div",{className:"site-business-demo",children:o.jsx(t,{})})},{title:"抽屉 480",note:"从右侧打开单列录入区，保留左侧列表位置。",wide:!1,children:o.jsx("div",{className:"site-business-demo",children:o.jsx(t,{drawer:!0})})},{title:"宽抽屉 720",note:"复杂项目用宽抽屉，给表格留足横向空间。",wide:!1,children:o.jsx("div",{className:"site-business-demo",children:o.jsx(t,{drawer:!0,wide:!0})})}],fit:["从列表快速新建客户","在原有内容上编辑少量字段"],unfit:["只阅读，用详情抽屉","多组连续录入，用分组表单"],rules:[["少量字段用单列","视线沿一个方向移动"],["需对照原页面时用 480 像素宽的抽屉","保留列表上下文"],["关闭前确认未保存的修改","避免丢失已填内容"]]};function No(){return o.jsx(r,{guide:m})}export{No as Page};
