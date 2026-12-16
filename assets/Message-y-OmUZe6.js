import{M as c,r,j as s,B as u}from"./Story-D08SCmFM.js";function e({status:n="success"}){const[o,i]=c.useMessage(),t=()=>o[n]?.({content:{success:"已保存",error:"保存失败，请重试",warning:"请先选择项目",info:"已复制"}[n],closable:!0,duration:0}),a=r.useRef(t);return r.useEffect(()=>{a.current()},[]),s.jsxs("div",{style:{position:"relative",contain:"paint",width:"100%",height:236,display:"grid",placeItems:"end center",paddingBottom:24},children:[i,s.jsx(u,{onClick:t,children:"保存"})]})}const d=`import { Button, Message } from '@ds/react-arco';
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
        info: '已复制',
      }[status],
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
      <Button onClick={show}>保存</Button>
    </div>
  );
}
`,p={name:"Message",source:"import { Button, Message } from '@ds/react-arco';",sample:'Message.success("已保存");',preview:s.jsx(e,{}),code:d,note:"画布中保留提示便于查看，点击用例中的“成功”可体验自动消失。",groups:[{prop:"type",title:"类型",items:[["成功",'Message.success("已保存");',s.jsx("div",{style:{width:230},children:s.jsx(e,{status:"success"})})],["失败",'Message.error("保存失败，请重试");',s.jsx("div",{style:{width:230},children:s.jsx(e,{status:"error"})})],["警告",'Message.warning("请先选择项目");',s.jsx("div",{style:{width:230},children:s.jsx(e,{status:"warning"})})],["信息",'Message.info("已复制");',s.jsx("div",{style:{width:230},children:s.jsx(e,{status:"info"})})]]}]};export{p as default};
