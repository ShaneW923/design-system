import{j as e}from"./Story-0KeztqQK.js";import{ScenePage as r}from"./ScenePage-OSU9KGrB.js";import{a as t}from"./DetailExamples-nfiim6UW.js";import{O as o}from"./OpenExample-Dg3uUkxz.js";import i from"./DetailDrawer-D2kZ37bE.js";import"./props-BjgCgTxl.js";import"./Article-CIubhS2l.js";import"./DocSite-DVMOpB3F.js";import"./document-D87Poor3.js";import"./Copy-5lj3hepG.js";/* empty css               */import"./Probe-COY9AnFl.js";import"./DocPage-DJNgJnzv.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Fold-D4VMGyAy.js";import"./Guide-Duz-LDQy.js";/* empty css               */import"./Properties-BoZXd1sJ.js";import"./Person-CdNs1e9P.js";import"./DetailDrawer-B7iWr0zi.js";import"./IconAction-DaeDoSEz.js";import"./ActionBar-B7vWSet1.js";import"./modal-230hj-fW.js";import"./Combination-BKglUx6I.js";import"./useOverflowHidden-DZWNeFmJ.js";import"./index-CJ2pMJS1.js";import"./index-CCe2diJm.js";import"./index-Ch7ETiQG.js";import"./index-BWSxdH3f.js";import"./index-Bup1azeT.js";import"./QuickViews-B0J4MiZm.js";import"./tabs-DRuN4_Ot.js";import"./index-iUZr0R9i.js";import"./isEqualWith-Do_JQrVS.js";import"./timeline-BsY5LpOX.js";import"./InfoGrid-BNagkzy9.js";import"./EmptyValue-B5uukTwd.js";import"./index-CuMZxxsQ.js";import"./index-BigMI-x9.js";import"./index-CK35PzkS.js";import"./index-Br80g08Q.js";import"./projectData-BNfXOFtl.js";import"./PersonGroup-BoeC6_AG.js";import"./StatusDot-CJ-mmpLF.js";import"./index-CCsKSGAq.js";/* empty css               */import"./Stage-CDRhNugd.js";const n=`import { DetailDrawer } from '@ds/business';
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
`,s={title:"详情抽屉 DetailDrawer",parts:["DetailDrawer"],scenes:[{name:"详情抽屉",note:"从列表打开记录，信息和操作同处右侧，关闭后可以继续检查下一条。",id:"业务组件-详情查看--drawer-actions",find:".arco-drawer",link:"/pattern/details",width:1360,fill:!0}],hero:e.jsx("div",{className:"site-business-demo",children:e.jsx(o,{name:"DetailDrawer"})}),code:n,anatomy:[{find:".ds-detail-header",name:"记录标题",need:"必有",note:"标识当前查看对象"},{find:".ds-drawer-primary",name:"详情内容",need:"必有",note:"集中展示本条记录的信息"}],states:[{title:"单栏",note:"少量字段按阅读顺序纵向排列。",wide:!1,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(t,{inDoc:!0})})},{title:"双栏：信息与动态",note:"详情和动态并排，便于追溯修改。",wide:!1,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(t,{layout:"split",inDoc:!0})})},{title:"主区与属性栏",note:"主内容旁保留常用属性。",wide:!1,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(t,{layout:"aside",inDoc:!0})})},{title:"加载中",note:"打开后内容以骨架占位。",wide:!1,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(i,{initial:"loading"})})},{title:"暂无数据",note:"打开时说明当前没有可展示的详情。",wide:!1,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(i,{initial:"empty"})})},{title:"加载失败",note:"打开后点重试，恢复当前记录。",wide:!1,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(i,{initial:"error"})})}],fit:["从列表连续核对记录","需要并排查看信息和动态"],unfit:["可分享的长内容，用详情页","直接录入，用弹窗表单"],rules:[["三组以内优先用 560 像素宽的单栏","减少对原页面的遮挡"],["并排阅读信息和动态时用 960 像素宽的双栏","避免反复切换"],["操作放在抽屉底部","长内容滚动后仍能找到"]]};function te(){return e.jsx(r,{guide:s})}export{te as Page};
