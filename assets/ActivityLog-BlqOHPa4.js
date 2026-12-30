import{j as t}from"./Story-0KeztqQK.js";import{ScenePage as e}from"./ScenePage-OSU9KGrB.js";import{A as o,C as n}from"./DetailExamples-nfiim6UW.js";import{d as i}from"./DetailDrawer-B7iWr0zi.js";import{C as m}from"./projectData-BNfXOFtl.js";import"./props-BjgCgTxl.js";import"./Article-CIubhS2l.js";import"./DocSite-DVMOpB3F.js";import"./document-D87Poor3.js";import"./Copy-5lj3hepG.js";/* empty css               */import"./Probe-COY9AnFl.js";import"./DocPage-DJNgJnzv.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Fold-D4VMGyAy.js";import"./Guide-Duz-LDQy.js";/* empty css               */import"./Properties-BoZXd1sJ.js";import"./Person-CdNs1e9P.js";import"./InfoGrid-BNagkzy9.js";import"./EmptyValue-B5uukTwd.js";import"./index-CuMZxxsQ.js";import"./ActionBar-B7vWSet1.js";import"./modal-230hj-fW.js";import"./Combination-BKglUx6I.js";import"./useOverflowHidden-DZWNeFmJ.js";import"./IconAction-DaeDoSEz.js";import"./index-CJ2pMJS1.js";import"./index-CCe2diJm.js";import"./index-Ch7ETiQG.js";import"./index-BWSxdH3f.js";import"./index-Bup1azeT.js";import"./QuickViews-B0J4MiZm.js";import"./tabs-DRuN4_Ot.js";import"./index-iUZr0R9i.js";import"./isEqualWith-Do_JQrVS.js";import"./timeline-BsY5LpOX.js";import"./index-BigMI-x9.js";import"./index-CK35PzkS.js";import"./index-Br80g08Q.js";import"./PersonGroup-BoeC6_AG.js";import"./StatusDot-CJ-mmpLF.js";import"./index-CCsKSGAq.js";/* empty css               */function r(){return t.jsx(i,{items:[{id:"1",time:"2026-12-09 10:00",person:"林一",content:"更新了交付日期"},{id:"2",time:"2026-12-09 09:00",person:"陈晨",content:"提交了项目计划"}]})}const s=`import { ActivityLog } from '@ds/business';
export default function Example() {
  return (
    <ActivityLog
      items={[
        {
          id: '1',
          time: '2026-12-09 10:00',
          person: '林一',
          content: '更新了交付日期',
        },
        {
          id: '2',
          time: '2026-12-09 09:00',
          person: '陈晨',
          content: '提交了项目计划',
        },
      ]}
    />
  );
}
`,p={title:"动态记录 ActivityLog",parts:["ActivityLog","ActivityDiscussion","CommentList","CommentInput"],scenes:[{name:"详情页",note:"放在详情正文之后，将讨论与变更放在同一处，方便追溯来由。",id:"业务组件-详情查看--page",find:".ds-activity-discussion",link:"/pattern/details",width:1360}],hero:t.jsx("div",{className:"site-business-demo",children:t.jsx(r,{})}),code:s,anatomy:[{find:".ds-activity-date",name:"日期",need:"可选",note:"相同日期共用分组"},{find:".ds-activity-entry",name:"事件",need:"必有",note:"展示人员与发生时间"},{find:".ds-activity-content",name:"变更内容",need:"必有",note:"解释具体操作"}],states:[{title:"评论和变更混排",note:"按时间排在一起，用「显示」切换只看评论或只看变更。",wide:!0,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(o,{})})},{title:"无记录",note:"无记录时显示空提示。",wide:!0,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(i,{items:[]})})},{title:"发表评论",note:"写完点发布，新评论立即出现在列表里。",wide:!0,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(n,{})})},{title:"暂无评论",note:"当前没有评论时保留空提示。",wide:!0,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(m,{items:[]})})}],fit:["追踪项目变更","记录旁需要补充评论"],unfit:["有固定审批节点，用审批流","仅阅读通知，用公告"],rules:[["同日事件共用日期","减少重复"],["保留操作时间和人员","便于核实来源"],["评论区与日志区分开","分清讨论和实际变更"]]};function tt(){return t.jsx(e,{guide:p})}export{tt as Page};
