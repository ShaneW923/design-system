import{j as t}from"./Story-DT2heVNY.js";import{E as o}from"./Anchor-BdGiBo1U.js";import"./anchor-BobVl8pm.js";import"./index-CzyijAdz.js";const e=`import { Anchor } from '@ds/react-arco';

export default function Example() {
  return (
    <Anchor>
      <Anchor.Link href="#base" title="基本信息" />
      <Anchor.Link href="#contact" title="联系人" />
      <Anchor.Link href="#files" title="附件" />
    </Anchor>
  );
}
`,h={name:"Anchor",source:"import { Anchor } from '@ds/react-arco';",preview:t.jsx(o,{}),code:e,note:"点击分组名称只滚动右侧内容。",skip:["垂直导航","水平导航"],groups:[{interactive:!0,minWidth:286,prop:"direction",title:"方向",items:["vertical","horizontal"].map(r=>[r==="vertical"?"垂直":"水平",`<Anchor direction="${r}" affix={false} hash={false} scrollContainer={host}>
  <Anchor.Link href="#base" title="基本信息" />
  <Anchor.Link href="#contact" title="联系人" />
  <Anchor.Link href="#files" title="附件" />
</Anchor>`,t.jsx(o,{horizontal:r==="horizontal"})])}]};export{h as default};
