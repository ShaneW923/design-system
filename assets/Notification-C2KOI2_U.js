import{aS as c,r as o,j as t,B as d}from"./Story-DSuaXLQp.js";function n({failed:i=!1}){const[s,r]=c.useNotification(),e=()=>s[i?"error":"success"]?.({title:i?"导出失败":"导出完成",content:i?"连接中断，请重新导出。":"文件已生成，请到下载中心查看。",id:"preview",closable:!0,duration:0,style:{width:"min(340px, calc(100cqw - 32px))"}}),a=o.useRef(e);return o.useEffect(()=>{a.current()},[]),t.jsxs("div",{style:{position:"relative",contain:"paint",containerType:"inline-size",width:"100%",height:236,display:"grid",placeItems:"end center",paddingBottom:24},children:[r,t.jsx(d,{onClick:e,children:"导出"})]})}const l=`import { Button, Notification } from '@ds/react-arco';
import { useEffect, useRef } from 'react';
export default function Example({ failed = false }: { failed?: boolean }) {
  const [api, holder] = Notification.useNotification();
  const show = () =>
    api[failed ? 'error' : 'success']?.({
      title: failed ? '导出失败' : '导出完成',
      content: failed ? '连接中断，请重新导出。' : '文件已生成，请到下载中心查看。',
      id: 'preview',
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
`,p={name:"Notification",source:"import { Button, Notification } from '@ds/react-arco';",sample:'Notification.success({title:"导出完成",content:"文件已生成，请到下载中心查看。",duration:0});',preview:t.jsx(n,{}),code:l,note:"保留后台导出结果，用户看完后手动关闭。",groups:[{minWidth:330,interactive:!0,prop:"type",title:"结果",items:[["成功",'Notification.success({title:"导出完成",duration:0});',t.jsx("div",{style:{width:"100%",maxWidth:374,margin:"auto"},children:t.jsx(n,{})})],["失败",'Notification.error({title:"导出失败",duration:0});',t.jsx("div",{style:{width:"100%",maxWidth:374,margin:"auto"},children:t.jsx(n,{failed:!0})})]]}]};export{p as default};
