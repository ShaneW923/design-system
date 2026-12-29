import{j as t,cZ as e}from"./Story-qSltfjsK.js";import{ScenePage as i}from"./ScenePage-DhLaKE0P.js";import{A as n,C as s}from"./DetailExamples-DHVjBTb-.js";import{C as o}from"./CommentList-C9rvB7M5.js";import"./props-PI5dLeEb.js";import"./Article-DcA0LUAq.js";import"./document-B5AMh8lQ.js";import"./button-C8aN2o_-.js";import"./Probe-BlgRnanE.js";import"./DocPage-CM7g6hoX.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Fold-BRqWB6PB.js";import"./Guide-BSCFpfbu.js";import"./Properties-CVDrCsNt.js";import"./PersonGroup-kNHIA_MO.js";function m(){return t.jsx(e,{items:[{id:"1",time:"2026-12-09 10:00",person:"林一",content:"更新了交付日期"},{id:"2",time:"2026-12-09 09:00",person:"陈晨",content:"提交了项目计划"}]})}const r=`import { ActivityLog } from '@ds/business';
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
`,d={title:"动态记录 ActivityLog",parts:["ActivityLog","ActivityDiscussion","CommentList","CommentInput"],scenes:[{name:"详情页",note:"放在详情正文之后，将讨论与变更放在同一处，方便追溯来由。",id:"业务组件-详情查看--page",find:".ds-activity-discussion",link:"/pattern/details",width:1360}],hero:t.jsx("div",{className:"site-business-demo",children:t.jsx(m,{})}),code:r,anatomy:[{find:".ds-activity-date",name:"日期",need:"可选",note:"相同日期共用分组"},{find:".ds-activity-entry",name:"事件",need:"必有",note:"展示人员与发生时间"},{find:".ds-activity-content",name:"变更内容",need:"必有",note:"解释具体操作"}],states:[{title:"评论和变更混排",note:"按时间排在一起，用「显示」切换只看评论或只看变更。",wide:!0,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(n,{})})},{title:"无记录",note:"无记录时显示空提示。",wide:!0,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(e,{items:[]})})},{title:"发表评论",note:"写完点发布，新评论立即出现在列表里。",wide:!0,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(s,{})})},{title:"暂无评论",note:"当前没有评论时保留空提示。",wide:!0,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(o,{items:[]})})}],fit:["追踪项目变更","记录旁需要补充评论"],unfit:["有固定审批节点，用审批流","仅阅读通知，用公告"],rules:[["同日事件共用日期","减少重复"],["保留操作时间和人员","便于核实来源"],["评论区与日志区分开","分清讨论和实际变更"]]};function w(){return t.jsx(i,{guide:d})}export{w as Page};
