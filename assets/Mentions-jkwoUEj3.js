import{j as e}from"./Story-BExv71Oe.js";import{M as o}from"./index-gF-GI2--.js";function n(){return e.jsx(o,{options:["林宁","陈晨"],placeholder:"输入 @ 提及成员",style:{width:"100%",maxWidth:350}})}const r=`import { Mentions } from '@ds/react-arco';

export default function Example() {
  return (
    <Mentions
      options={['林宁', '陈晨']}
      placeholder="输入 @ 提及成员"
      style={{ width: '100%', maxWidth: 350 }}
    />
  );
}
`,a={name:"Mentions",source:"import { Mentions } from '@ds/react-arco';",preview:e.jsx(n,{}),code:r,note:"输入 @ 选择正在讨论的成员。",skip:["提及成员"],groups:[{interactive:!0,minWidth:246,prop:"status",title:"状态",items:["error","warning"].map(t=>[t==="error"?"错误":"警告",`<Mentions options={["林宁","陈晨"]} status="${t}" defaultValue="@林宁 请确认揽收时间。" />`,e.jsx(o,{options:["林宁","陈晨"],status:t,defaultValue:"@林宁 请确认揽收时间。",style:{width:"100%"}})])}]};export{a as default};
