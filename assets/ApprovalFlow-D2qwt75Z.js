import{j as e}from"./Story-qSltfjsK.js";import{ScenePage as t}from"./ScenePage-DhLaKE0P.js";import{c as i}from"./DetailExamples-DHVjBTb-.js";import{A as r}from"./CommentList-C9rvB7M5.js";import"./props-PI5dLeEb.js";import"./Article-DcA0LUAq.js";import"./document-B5AMh8lQ.js";import"./button-C8aN2o_-.js";import"./Probe-BlgRnanE.js";import"./DocPage-CM7g6hoX.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Fold-BRqWB6PB.js";import"./Guide-BSCFpfbu.js";import"./Properties-CVDrCsNt.js";import"./PersonGroup-kNHIA_MO.js";function n({rejected:s=!1,empty:o=!1}){return e.jsx(r,{cc:o?[]:["陈晨","赵琳"],nodes:o?[]:[{id:"1",person:"林一",status:"已提交"},{id:"2",person:"陈二",status:s?"已驳回":"审批中",opinion:s?"请补充采购报价单":void 0}]})}const p=`import { ApprovalFlow } from '@ds/business';
export default function Example({
  rejected = false,
  empty = false,
}) {
  return (
    <ApprovalFlow
      cc={empty ? [] : ['陈晨', '赵琳']}
      nodes={
        empty
          ? []
          : [
              { id: '1', person: '林一', status: '已提交' },
              {
                id: '2',
                person: '陈二',
                status: rejected ? '已驳回' : '审批中',
                opinion: rejected
                  ? '请补充采购报价单'
                  : undefined,
              },
            ]
      }
    />
  );
}
`,a={title:"审批流 ApprovalFlow",parts:["ApprovalFlow"],scenes:[{name:"审批详情",note:"放在申请信息下方，处理前先核对上一位审批人的结果和意见。",id:"业务组件-详情查看--approval",find:".ds-approval-flow",link:"/pattern/approval",width:1360}],hero:e.jsx("div",{className:"site-business-demo",children:e.jsx(n,{})}),code:p,anatomy:[{find:".ds-approval-node",name:"审批节点",need:"必有",note:"按流程顺序排列"},{find:".arco-badge",name:"处理结果",need:"必有",note:"用文字说明当前状态"},{find:".ds-approval-cc",name:"抄送",need:"可选",note:"单独显示知会人员"}],states:[{title:"多个审批人",note:"逐步核对审批状态、意见和时间。",wide:!1,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(i,{})})},{title:"驳回意见",note:"驳回意见写在对应审批人下方。",wide:!1,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(n,{rejected:!0})})},{title:"尚无申请",note:"没有审批节点时显示空提示。",wide:!1,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(n,{empty:!0})})}],fit:["多人依次处理一笔申请","需要区分审批人和抄送人"],unfit:["自由讨论，用评论列表","记录任意变更，用动态记录"],rules:[["按流程顺序排列","明确下一位处理人"],["驳回时保留意见","申请人知道需要改什么"],["抄送人单独列出","避免误认作审批节点"]]};function E(){return e.jsx(t,{guide:a})}export{E as Page};
