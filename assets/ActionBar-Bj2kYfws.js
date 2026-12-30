import{r as c,j as t,M as d,T as p}from"./Story-0KeztqQK.js";import{A as r}from"./ActionBar-B7vWSet1.js";import{ScenePage as m}from"./ScenePage-OSU9KGrB.js";import"./modal-230hj-fW.js";import"./Combination-BKglUx6I.js";import"./useOverflowHidden-DZWNeFmJ.js";import"./props-BjgCgTxl.js";import"./Article-CIubhS2l.js";import"./DocSite-DVMOpB3F.js";import"./document-D87Poor3.js";import"./Copy-5lj3hepG.js";/* empty css               */import"./Probe-COY9AnFl.js";import"./DocPage-DJNgJnzv.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Fold-D4VMGyAy.js";import"./Guide-Duz-LDQy.js";/* empty css               */import"./Properties-BoZXd1sJ.js";const o=n=>()=>{d.success(n)},l=["立项","规划","执行","验收","结项"];function x(){const[n,i]=c.useState(1),s=n===l.length-1;return t.jsx(r,{extra:t.jsxs("span",{style:{marginRight:"auto"},children:["当前阶段：",l[n]]}),actions:[{key:"edit",label:"编辑",onClick:o("已打开编辑表单")},{key:"share",label:"分享",onClick:o("已复制链接")},{key:"copy",label:"复制项目",onClick:o("已复制项目")},{key:"delete",label:"删除项目",danger:!0,confirm:"删除后不可恢复，成员安排和动态也会一起删除。",onClick:o("已删除项目")},{key:"next",label:s?"重新开始":"推进阶段",primary:!0,onClick:()=>i(s?0:n+1)}]})}const u=`import { useState } from 'react';
import { ActionBar } from '@ds/business';
import { Message } from '@ds/react-arco';

const notify = (text: string) => () => void Message.success(text);
const stages = ['立项', '规划', '执行', '验收', '结项'];

export default function Example() {
  const [stage, setStage] = useState(1);
  const last = stage === stages.length - 1;
  return (
    <ActionBar
      extra={<span style={{ marginRight: 'auto' }}>当前阶段：{stages[stage]}</span>}
      actions={[
        { key: 'edit', label: '编辑', onClick: notify('已打开编辑表单') },
        { key: 'share', label: '分享', onClick: notify('已复制链接') },
        { key: 'copy', label: '复制项目', onClick: notify('已复制项目') },
        {
          key: 'delete',
          label: '删除项目',
          danger: true,
          confirm: '删除后不可恢复，成员安排和动态也会一起删除。',
          onClick: notify('已删除项目'),
        },
        {
          key: 'next',
          label: last ? '重新开始' : '推进阶段',
          primary: true,
          onClick: () => setStage(last ? 0 : stage + 1),
        },
      ]}
    />
  );
}
`,e=(n,i,s)=>({key:n,label:i,onClick:()=>{d.info(`已点击「${i}」`)},...s}),a=({children:n})=>t.jsx("div",{className:"bs-strip",children:n});function g(){const[n,i]=c.useState("");return t.jsx(r,{extra:n?t.jsx(p,{color:n==="已同意"?"green":"red",style:{marginRight:"auto"},children:n}):void 0,actions:n?[e("reset","恢复示例",{onClick:()=>i("")})]:[e("reject","驳回",{onClick:()=>i("已驳回")}),e("agree","同意",{primary:!0,onClick:()=>i("已同意")})]})}const y={title:"操作栏 ActionBar",parts:["ActionBar"],scenes:[{name:"详情页头部",note:"放在标题右侧。详情内容往往很长，操作和标题放在一起，打开页面就能看到。",id:"业务组件-详情查看--page",find:".ds-detail-actions",link:"/pattern/details"},{name:"详情抽屉底部",note:"固定在抽屉底部，内容在中间滚动，读完就能操作。抽屉自带分隔线，不再加阴影。",id:"业务组件-详情查看--drawer-actions",find:".arco-drawer-footer",link:"/pattern/details",fill:!0}],hero:t.jsx("div",{className:"bs-strip",children:t.jsx(x,{})}),code:u,anatomy:[{find:".ds-detail-actions > span",name:"附加内容",need:"可选",note:"当前阶段、保存时间这类和操作有关的短信息。"},{find:'.ds-detail-actions > .arco-btn[aria-label="更多操作"]',name:"更多",need:"自动",note:"操作超过 3 个时出现，收纳放不下的次要操作和危险操作。"},{find:".ds-detail-actions > .arco-btn-secondary:not([aria-label])",name:"次要操作",need:"可选",note:"有主要操作时最多直接显示 2 个，按传入顺序排列。"},{find:".ds-detail-actions > .arco-btn-primary",name:"主要操作",need:"可选",note:"最多 1 个，始终在最右边，不会收进「更多」。"}],states:[{title:"一到三个操作",note:"全部直接显示，主要操作在最右。",children:t.jsx(a,{children:t.jsx(r,{actions:[e("share","分享"),e("edit","编辑"),e("next","推进阶段",{primary:!0})]})})},{title:"超过三个",note:"多出来的收进「更多」，主要操作不受影响。",children:t.jsx(a,{children:t.jsx(r,{actions:[e("edit","编辑"),e("share","分享"),e("copy","复制项目"),e("export","导出"),e("next","推进阶段",{primary:!0})]})})},{title:"有危险操作",note:"点「删除项目」会先确认，焦点默认在「取消」上。",children:t.jsx(a,{children:t.jsx(r,{actions:[e("delete","删除项目",{danger:!0,confirm:"删除后不可恢复，成员安排和动态也会一起删除。"}),e("edit","编辑",{primary:!0})]})})},{title:"处理后变化",note:"审批完成后操作消失，换成处理结果，避免重复提交。点「同意」试一下。",children:t.jsx(a,{children:t.jsx(g,{})})},{title:"暂时不能操作",note:"按钮禁用时，在旁边写明原因和怎么解决。",children:t.jsx(a,{children:t.jsx(r,{extra:t.jsx("span",{style:{marginRight:"auto"},children:"上传验收材料后可以结项"}),actions:[e("upload","上传材料"),e("finish","结项",{primary:!0,disabled:!0})]})})},{title:"只能查看",note:"没有主要操作时，全部用次要按钮，不硬凑一个主要按钮。",children:t.jsx(a,{children:t.jsx(r,{actions:[e("copy","复制链接"),e("export","导出")]})})}],fit:["详情页头部、详情抽屉底部，对当前这一条记录操作","操作数量会随状态或权限变化，需要自动收纳","同时有主要操作和删除这类危险操作"],unfit:["保存、提交表单时，用吸底操作栏","对表格勾选的多条记录操作时，用表格工具栏","表格每一行里的操作，用单元格的行操作"],rules:[["最多直接显示 3 个操作，其余收进「更多」","操作太多会挤压标题，也难以分清主次"],["主要操作始终在最右，最多 1 个","位置固定，不用每次重新找"],["危险操作先确认，默认焦点在「取消」","防止误删"],["确认框写清楚后果，按钮写具体动作","「删除项目」比「确定」更不容易点错"],["抽屉里放在底部栏，不叠加阴影","抽屉已有分隔线，不需要两种分隔方式"]]};function D(){return t.jsx(m,{guide:y})}export{D as Page};
