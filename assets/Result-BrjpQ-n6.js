import{j as t,B as a,M as p}from"./Story-0KeztqQK.js";import{R as i}from"./index-BvmbQrdF.js";import"./index-Bup1azeT.js";import"./index-DZ1eyC1d.js";import"./index-CqKo2f5b.js";function m(){return t.jsx(i,{status:"success",title:"申请已提交",subTitle:"可在审批记录查看进度"})}const c=`import { Result } from '@ds/react-arco';

export default function Example() {
  return <Result status="success" title="申请已提交" subTitle="可在审批记录查看进度" />;
}
`,j={name:"Result",source:"import { Button, Message, Result } from '@ds/react-arco';",preview:t.jsx(m,{}),code:c,note:"在任务结束后说明查询进度的入口。",skip:["提交成功","失败与重试"],groups:[{minWidth:280,interactive:!0,prop:"status",title:"结果",items:[["success","成功","申请已提交","审批进度可在申请记录中查看。","查看进度","部门负责人审批中"],["warning","警告","申请待补充","请补齐缺少的报销凭证。","查看缺项","缺少 1 张交通发票"],["error","错误","申请提交失败","网络连接中断，草稿已保留。","重新提交","已重新提交申请"],["info","信息","申请待确认","请核对报销金额和收款账户。","查看明细","报销金额 320 元，账户尾号 0618"]].map(([e,u,s,r,o,n])=>[u,`<Result status="${e}" title="${s}" subTitle="${r}" extra={<Button type="primary" onClick={handleAction}>${o}</Button>} />`,t.jsx(i,{status:e,title:s,subTitle:r,extra:t.jsx(a,{type:"primary",onClick:()=>p.info(n),children:o})})])}]};export{j as default};
