import{b5 as a,r as o,j as t,B as l}from"./Story-BkPn2XHg.js";function i({failed:n=!1}){const[s,c]=a.useNotification(),e=()=>s[n?"error":"success"]?.({title:n?"导出失败":"导出完成",content:n?"连接中断，请重新导出。":"文件已生成，请到下载中心查看。",closable:!0,duration:0,style:{width:"min(340px, calc(100cqw - 32px))"}}),r=o.useRef(e);return o.useEffect(()=>{r.current()},[]),t.jsxs("div",{style:{position:"relative",contain:"paint",containerType:"inline-size",width:"100%",height:236,display:"grid",placeItems:"end center",paddingBottom:24},children:[c,t.jsx(l,{onClick:e,children:"导出"})]})}const d=`import { Button, Notification } from '@ds/react-arco';
import { useEffect, useRef } from 'react';
export default function Example({ failed = false }: { failed?: boolean }) {
  const [api, holder] = Notification.useNotification();
  const show = () =>
    api[failed ? 'error' : 'success']?.({
      title: failed ? '导出失败' : '导出完成',
      content: failed ? '连接中断，请重新导出。' : '文件已生成，请到下载中心查看。',
      closable: true,
      duration: 0,
      style: { width: 'min(340px, calc(100cqw - 32px))' },
    });
  const first = useRef(show);
  useEffect(() => {
    first.current();
  }, []);
  return (
    <div
      style={{
        position: 'relative',
        contain: 'paint',
        containerType: 'inline-size',
        width: '100%',
        height: 236,
        display: 'grid',
        placeItems: 'end center',
        paddingBottom: 24,
      }}
    >
      {holder}
      <Button onClick={show}>导出</Button>
    </div>
  );
}
`,p={name:"Notification",source:"import { Button, Notification } from '@ds/react-arco';",sample:'Notification.success({title:"导出完成",content:"文件已生成，请到下载中心查看。",duration:0});',preview:t.jsx(i,{}),code:d,note:"保留后台导出结果，用户看完后手动关闭。",groups:[{prop:"type",title:"结果",items:[["成功",'Notification.success({title:"导出完成",duration:0});',t.jsx("div",{style:{width:374},children:t.jsx(i,{})})],["失败",'Notification.error({title:"导出失败",duration:0});',t.jsx("div",{style:{width:374},children:t.jsx(i,{failed:!0})})]]}]};export{p as default};
