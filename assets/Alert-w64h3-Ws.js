import{j as t,av as o}from"./Story-DSuaXLQp.js";function p(){return t.jsx(o,{type:"warning",content:"当前为只读模式，请联系管理员开通编辑权限。"})}const s=`import { Alert } from '@ds/react-arco';

export default function Example() {
  return <Alert type="warning" content="当前为只读模式，请联系管理员开通编辑权限。" />;
}
`,c={name:"Alert",source:"import { Alert } from '@ds/react-arco';",sample:'<Alert type="warning" content="当前为只读模式，请联系管理员开通编辑权限。" />',preview:t.jsx(p,{}),code:s,note:"把持续有效的权限说明留在受影响的区域。",groups:[{minWidth:276,prop:"type",title:"类型",items:[["info","信息","订单自动同步","系统每小时同步一次各仓库的订单。"],["success","成功","订单已同步","本次同步完成，共更新 128 笔订单。"],["warning","警告","部分订单待确认","有 3 笔订单缺少收货地址，请核对。"],["error","错误","订单同步失败","网络连接已中断，请恢复连接后重试。"]].map(([e,a,r,n])=>[a,`<Alert type="${e}" title="${r}" content="${n}" />`,t.jsx(o,{type:e,title:r,content:n})])}]};export{c as default};
