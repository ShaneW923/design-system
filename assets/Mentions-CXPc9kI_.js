import{j as t}from"./Story-BkPn2XHg.js";import{M as e}from"./index-DTgkdH-R.js";function o(){return t.jsx(e,{options:["林宁","陈晨"],placeholder:"输入 @ 提及成员",style:{width:228}})}const s=`import { Mentions } from '@ds/react-arco';

export default function Example() {
  return (
    <Mentions options={['林宁', '陈晨']} placeholder="输入 @ 提及成员" style={{ width: 228 }} />
  );
}
`,i={name:"Mentions",source:"import { Mentions } from '@ds/react-arco';",sample:'<Mentions options={["林宁","陈晨"]} placeholder="输入 @ 提及成员" style={{width:228}} />',preview:t.jsx(o,{}),code:s,note:"输入 @ 选择正在讨论的成员。",groups:[{prop:"status",title:"状态",items:[["错误",'<Mentions status="error" placeholder="@ 成员" style={{width:152}} />',t.jsx(e,{status:"error",placeholder:"@ 成员",style:{width:152}})],["警告",'<Mentions status="warning" placeholder="@ 成员" style={{width:152}} />',t.jsx(e,{status:"warning",placeholder:"@ 成员",style:{width:152}})]]}]};export{i as default};
