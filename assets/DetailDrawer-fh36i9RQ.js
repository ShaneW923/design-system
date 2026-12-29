import{j as e}from"./Story-qSltfjsK.js";import{ScenePage as n}from"./ScenePage-DhLaKE0P.js";import{a as t}from"./DetailExamples-DHVjBTb-.js";import{O as s}from"./OpenExample-BkfkVpSh.js";import i from"./DetailDrawer-BY3AkuX0.js";import"./props-PI5dLeEb.js";import"./Article-DcA0LUAq.js";import"./document-B5AMh8lQ.js";import"./button-C8aN2o_-.js";import"./Probe-BlgRnanE.js";import"./DocPage-CM7g6hoX.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Fold-BRqWB6PB.js";import"./Guide-BSCFpfbu.js";import"./Properties-CVDrCsNt.js";import"./CommentList-C9rvB7M5.js";import"./PersonGroup-kNHIA_MO.js";import"./Stage-CFMHNntL.js";const r=`import { DetailDrawer } from '@ds/business';
import { useState } from 'react';
import { Button } from '@ds/react-arco';
export default function Example({
  initial = 'ready',
}: {
  initial?: 'ready' | 'loading' | 'empty' | 'error';
}) {
  const [state, setState] = useState(initial);
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>查看详情</Button>
      <DetailDrawer
        visible={open}
        state={state}
        onRetry={() => setState('ready')}
        record={{
          id: '1',
          title: '采购审批',
          fields: [{ label: '申请人', value: '林一' }],
        }}
        onClose={() => setOpen(false)}
      />
    </>
  );
}
`,a={title:"详情抽屉 DetailDrawer",parts:["DetailDrawer"],scenes:[{name:"详情抽屉",note:"从列表打开记录，信息和操作同处右侧，关闭后可以继续检查下一条。",id:"业务组件-详情查看--drawer-actions",find:".arco-drawer",link:"/pattern/details",width:1360,fill:!0}],hero:e.jsx("div",{className:"site-business-demo",children:e.jsx(s,{name:"DetailDrawer"})}),code:r,anatomy:[{find:".ds-detail-header",name:"记录标题",need:"必有",note:"标识当前查看对象"},{find:".ds-drawer-primary",name:"详情内容",need:"必有",note:"集中展示本条记录的信息"}],states:[{title:"单栏",note:"少量字段按阅读顺序纵向排列。",wide:!1,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(t,{inDoc:!0})})},{title:"双栏：信息与动态",note:"详情和动态并排，便于追溯修改。",wide:!1,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(t,{layout:"split",inDoc:!0})})},{title:"主区与属性栏",note:"主内容旁保留常用属性。",wide:!1,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(t,{layout:"aside",inDoc:!0})})},{title:"加载中",note:"打开后内容以骨架占位。",wide:!1,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(i,{initial:"loading"})})},{title:"暂无数据",note:"打开时说明当前没有可展示的详情。",wide:!1,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(i,{initial:"empty"})})},{title:"加载失败",note:"打开后点重试，恢复当前记录。",wide:!1,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(i,{initial:"error"})})}],fit:["从列表连续核对记录","需要并排查看信息和动态"],unfit:["可分享的长内容，用详情页","直接录入，用弹窗表单"],rules:[["三组以内优先用 560 像素宽的单栏","减少对原页面的遮挡"],["并排阅读信息和动态时用 960 像素宽的双栏","避免反复切换"],["操作放在抽屉底部","长内容滚动后仍能找到"]]};function O(){return e.jsx(n,{guide:a})}export{O as Page};
