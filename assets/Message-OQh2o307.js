import{M as c,r,j as s,B as u}from"./Story-DSuaXLQp.js";function e({status:n="success"}){const[i,o]=c.useMessage(),t=()=>i[n]?.({content:{success:"已保存",error:"保存失败，请重试",warning:"请先选择项目",info:"正在同步数据"}[n],id:"preview",closable:!0,duration:0}),a=r.useRef(t);return r.useEffect(()=>{a.current()},[]),s.jsxs("div",{style:{position:"relative",contain:"paint",width:"100%",height:236,display:"grid",placeItems:"end center",paddingBottom:24},children:[o,s.jsx(u,{onClick:t,children:"显示提示"})]})}const d=`import { Button, Message } from '@ds/react-arco';
import { useEffect, useRef } from 'react';
export default function Example({
  status = 'success',
}: {
  status?: 'success' | 'error' | 'warning' | 'info';
}) {
  const [api, holder] = Message.useMessage();
  const show = () =>
    api[status]?.({
      content: {
        success: '已保存',
        error: '保存失败，请重试',
        warning: '请先选择项目',
        info: '正在同步数据',
      }[status],
      id: 'preview',
      closable: true,
      duration: 0,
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
        width: '100%',
        height: 236,
        display: 'grid',
        placeItems: 'end center',
        paddingBottom: 24,
      }}
    >
      {holder}
      <Button onClick={show}>显示提示</Button>
    </div>
  );
}
`,p={name:"Message",source:"import { Button, Message } from '@ds/react-arco';",sample:'Message.success("已保存");',preview:s.jsx(e,{}),code:d,note:"画布中保留提示便于查看，点击用例中的“成功”可体验自动消失。",groups:[{interactive:!0,prop:"type",title:"类型",items:[["成功",'Message.success("已保存");',s.jsx("div",{style:{width:230},children:s.jsx(e,{status:"success"})})],["失败",'Message.error("保存失败，请重试");',s.jsx("div",{style:{width:230},children:s.jsx(e,{status:"error"})})],["警告",'Message.warning("请先选择项目");',s.jsx("div",{style:{width:230},children:s.jsx(e,{status:"warning"})})],["信息",'Message.info("正在同步数据");',s.jsx("div",{style:{width:230},children:s.jsx(e,{status:"info"})})]]}]};export{p as default};
