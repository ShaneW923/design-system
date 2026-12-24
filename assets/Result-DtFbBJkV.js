import{j as t,B as n,M as l}from"./Story-DSuaXLQp.js";import{R as u}from"./index-8F8VavKg.js";import"./index-s34Q39AQ.js";import"./index-jc3K81CO.js";function c(){return t.jsx(u,{status:"success",title:"申请已提交",subTitle:"可在审批记录查看进度"})}const p=`import { Result } from '@ds/react-arco';

export default function Example() {
  return <Result status="success" title="申请已提交" subTitle="可在审批记录查看进度" />;
}
`,d={name:"Result",source:"import { Button, Message, Result } from '@ds/react-arco';",sample:'<Result status="success" title="申请已提交" subTitle="可在审批记录查看进度" />',preview:t.jsx(c,{}),code:p,note:"在任务结束后说明查询进度的入口。",groups:[{minWidth:280,interactive:!0,prop:"status",title:"结果",items:[["success","成功","申请已提交","审批进度可在申请记录中查看。","查看进度","部门负责人审批中"],["warning","警告","申请待补充","请补齐缺少的报销凭证。","查看缺项","缺少 1 张交通发票"],["error","错误","申请提交失败","网络连接中断，草稿已保留。","重新提交","已重新提交申请"],["info","信息","申请待确认","请核对报销金额和收款账户。","查看明细","报销金额 320 元，账户尾号 0618"]].map(([e,i,s,r,o,a])=>[i,`<Result status="${e}" title="${s}" subTitle="${r}" extra={<Button type="primary" onClick={handleAction}>${o}</Button>} />`,t.jsx(u,{status:e,title:s,subTitle:r,extra:t.jsx(n,{type:"primary",onClick:()=>l.info(a),children:o})})])}]};export{d as default};
