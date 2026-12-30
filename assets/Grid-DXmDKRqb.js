import{j as i}from"./Story-0KeztqQK.js";import{G as o}from"./index-harkFgqA.js";import"./row-zexRycOa.js";const e={paddingBlock:"var(--ds-space-12)",fontSize:12,whiteSpace:"nowrap",textAlign:"center",background:"var(--ds-color-fill-selected)"};function t({span:r=8}){return i.jsx("div",{style:{width:"100%"},children:i.jsxs(o.Row,{gutter:24,children:[i.jsx(o.Col,{span:r,children:i.jsxs("div",{style:e,children:[r," 栏"]})}),i.jsx(o.Col,{span:24-r,children:i.jsxs("div",{style:e,children:[24-r," 栏"]})})]})})}const d=`import { Grid } from '@ds/react-arco';

export default function Example() {
  return (
    <Grid.Row gutter={24}>
      <Grid.Col span={8}>8 栏</Grid.Col>
      <Grid.Col span={16}>16 栏</Grid.Col>
    </Grid.Row>
  );
}
`,c={name:"Grid",source:"import { Grid } from '@ds/react-arco';",preview:i.jsx(t,{}),code:d,note:"将一行分为八栏和十六栏。",skip:["基本栅格"],groups:[{minWidth:210,prop:"span",title:"列宽比例",items:[12,8,6].map(r=>[r===12?"等宽":r===8?"1 ∶ 2":"1 ∶ 3",`<Grid.Row gutter={24}><Grid.Col span={${r}}>{${r}} 栏</Grid.Col><Grid.Col span={${24-r}}>{${24-r}} 栏</Grid.Col></Grid.Row>`,i.jsx(t,{span:r})])}]};export{c as default};
