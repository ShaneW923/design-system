import{j as e}from"./Story-D08SCmFM.js";import{T as t}from"./index-Bckfy-LS.js";import"./index-GqtRMN4P.js";import"./scrollIntoView-B8-lb4VG.js";import"./index-CkO2-C1y.js";function a(){const s=["林宁","陈晨","周晴"].map(r=>({key:r,value:r}));return e.jsx(t,{listStyle:{width:"clamp(112px, 30vw, 152px)"},titleTexts:["候选成员","已选成员"],dataSource:s,showSearch:!0})}const o=`import { Transfer } from '@ds/react-arco';

export default function Example() {
  const members = ['林宁', '陈晨', '周晴'].map((value) => ({ key: value, value }));
  return (
    <Transfer
      listStyle={{ width: 'clamp(112px, 30vw, 152px)' }}
      titleTexts={['候选成员', '已选成员']}
      dataSource={members}
      showSearch
    />
  );
}
`,c={name:"Transfer",source:"import { Transfer } from '@ds/react-arco';",sample:'<Transfer titleTexts={["候选成员","已选成员"]} dataSource={members} showSearch />',preview:e.jsx(a,{}),code:o,note:"在候选与已选成员间移动人员。",groups:[{prop:"disabled",title:"状态",items:[["可选",'<Transfer titleTexts={["待选","已选"]} dataSource={members} />',e.jsx(t,{titleTexts:["待选","已选"],listStyle:{width:140},dataSource:[{key:"1",value:"林宁"}]})],["禁用",'<Transfer disabled titleTexts={["待选","已选"]} dataSource={members} />',e.jsx(t,{disabled:!0,titleTexts:["待选","已选"],listStyle:{width:140},dataSource:[{key:"1",value:"林宁"}]})]]}]};export{c as default};
