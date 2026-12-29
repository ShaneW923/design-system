import{j as i,aB as e}from"./Story-qSltfjsK.js";const o={paddingBlock:"var(--ds-space-12)",fontSize:12,whiteSpace:"nowrap",textAlign:"center",background:"var(--ds-color-fill-selected)"};function d({span:r=8}){return i.jsx("div",{style:{width:"100%"},children:i.jsxs(e.Row,{gutter:24,children:[i.jsx(e.Col,{span:r,children:i.jsxs("div",{style:o,children:[r," 栏"]})}),i.jsx(e.Col,{span:24-r,children:i.jsxs("div",{style:o,children:[24-r," 栏"]})})]})})}const t=`import { Grid } from '@ds/react-arco';

export default function Example() {
  return (
    <Grid.Row gutter={24}>
      <Grid.Col span={8}>8 栏</Grid.Col>
      <Grid.Col span={16}>16 栏</Grid.Col>
    </Grid.Row>
  );
}
`,n={name:"Grid",source:"import { Grid } from '@ds/react-arco';",preview:i.jsx(d,{}),code:t,note:"将一行分为八栏和十六栏。",skip:["基本栅格"],groups:[{minWidth:210,prop:"span",title:"列宽比例",items:[12,8,6].map(r=>[r===12?"等宽":r===8?"1 ∶ 2":"1 ∶ 3",`<Grid.Row gutter={24}><Grid.Col span={${r}}>{${r}} 栏</Grid.Col><Grid.Col span={${24-r}}>{${24-r}} 栏</Grid.Col></Grid.Row>`,i.jsx(d,{span:r})])}]};export{n as default};
