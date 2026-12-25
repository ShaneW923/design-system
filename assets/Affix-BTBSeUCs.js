import{j as o}from"./Story-BExv71Oe.js";import{E as r}from"./Affix-DZBgPhQH.js";import"./index-DVhVCKi3.js";const e=`import { Affix, Button } from '@ds/react-arco';

export default function Example() {
  return (
    <Affix offsetTop={0}>
      <Button type="primary">保存</Button>
    </Affix>
  );
}
`,a={name:"Affix",source:"import { Affix, Button, Message } from '@ds/react-arco';",preview:o.jsx(r,{}),code:e,note:"仅在当前滚动区固定保存操作。",skip:["固定顶部","固定底部"],groups:[{minWidth:280,interactive:!0,prop:"offsetTop、offsetBottom",title:"固定位置",items:[!1,!0].map(t=>[t?"底部固定":"顶部固定",`<Affix target={()=>scroller.current} targetContainer={()=>window} ${t?"offsetBottom":"offsetTop"}={0}><div style={bar}><strong>项目设置</strong><Button type="primary" onClick={save}>保存</Button></div></Affix>`,o.jsx(r,{bottom:t,startScrolled:!0})])}]};export{a as default};
