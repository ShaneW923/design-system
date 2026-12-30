import{j as o}from"./Story-0KeztqQK.js";import{ScenePage as r}from"./ScenePage-OSU9KGrB.js";import{c as n}from"./DetailExamples-nfiim6UW.js";import{A as p}from"./projectData-BNfXOFtl.js";import"./props-BjgCgTxl.js";import"./Article-CIubhS2l.js";import"./DocSite-DVMOpB3F.js";import"./document-D87Poor3.js";import"./Copy-5lj3hepG.js";/* empty css               */import"./Probe-COY9AnFl.js";import"./DocPage-DJNgJnzv.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Fold-D4VMGyAy.js";import"./Guide-Duz-LDQy.js";/* empty css               */import"./Properties-BoZXd1sJ.js";import"./Person-CdNs1e9P.js";import"./DetailDrawer-B7iWr0zi.js";import"./IconAction-DaeDoSEz.js";import"./ActionBar-B7vWSet1.js";import"./modal-230hj-fW.js";import"./Combination-BKglUx6I.js";import"./useOverflowHidden-DZWNeFmJ.js";import"./index-CJ2pMJS1.js";import"./index-CCe2diJm.js";import"./index-Ch7ETiQG.js";import"./index-BWSxdH3f.js";import"./index-Bup1azeT.js";import"./QuickViews-B0J4MiZm.js";import"./tabs-DRuN4_Ot.js";import"./index-iUZr0R9i.js";import"./isEqualWith-Do_JQrVS.js";import"./timeline-BsY5LpOX.js";import"./InfoGrid-BNagkzy9.js";import"./EmptyValue-B5uukTwd.js";import"./index-CuMZxxsQ.js";import"./index-BigMI-x9.js";import"./index-CK35PzkS.js";import"./index-Br80g08Q.js";import"./PersonGroup-BoeC6_AG.js";import"./StatusDot-CJ-mmpLF.js";import"./index-CCsKSGAq.js";/* empty css               */function t({rejected:e=!1,empty:i=!1}){return o.jsx(p,{cc:i?[]:["陈晨","赵琳"],nodes:i?[]:[{id:"1",person:"林一",status:"已提交"},{id:"2",person:"陈二",status:e?"已驳回":"审批中",opinion:e?"请补充采购报价单":void 0}]})}const s=`import { ApprovalFlow } from '@ds/business';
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
`,m={title:"审批流 ApprovalFlow",parts:["ApprovalFlow"],scenes:[{name:"审批详情",note:"放在申请信息下方，处理前先核对上一位审批人的结果和意见。",id:"业务组件-详情查看--approval",find:".ds-approval-flow",link:"/pattern/approval",width:1360}],hero:o.jsx("div",{className:"site-business-demo",children:o.jsx(t,{})}),code:s,anatomy:[{find:".ds-approval-node",name:"审批节点",need:"必有",note:"按流程顺序排列"},{find:".arco-badge",name:"处理结果",need:"必有",note:"用文字说明当前状态"},{find:".ds-approval-cc",name:"抄送",need:"可选",note:"单独显示知会人员"}],states:[{title:"多个审批人",note:"逐步核对审批状态、意见和时间。",wide:!1,children:o.jsx("div",{className:"site-business-demo",children:o.jsx(n,{})})},{title:"驳回意见",note:"驳回意见写在对应审批人下方。",wide:!1,children:o.jsx("div",{className:"site-business-demo",children:o.jsx(t,{rejected:!0})})},{title:"尚无申请",note:"没有审批节点时显示空提示。",wide:!1,children:o.jsx("div",{className:"site-business-demo",children:o.jsx(t,{empty:!0})})}],fit:["多人依次处理一笔申请","需要区分审批人和抄送人"],unfit:["自由讨论，用评论列表","记录任意变更，用动态记录"],rules:[["按流程顺序排列","明确下一位处理人"],["驳回时保留意见","申请人知道需要改什么"],["抄送人单独列出","避免误认作审批节点"]]};function oo(){return o.jsx(r,{guide:m})}export{oo as Page};
