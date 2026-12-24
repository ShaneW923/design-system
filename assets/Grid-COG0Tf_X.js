import{j as n,aE as i}from"./Story-DSuaXLQp.js";const e={paddingBlock:12,fontSize:12,whiteSpace:"nowrap",textAlign:"center",background:"var(--ds-color-fill-selected)"};function d({span:r=8}){return n.jsx("div",{style:{width:"100%"},children:n.jsxs(i.Row,{gutter:24,children:[n.jsx(i.Col,{span:r,children:n.jsxs("div",{style:e,children:[r," 栏"]})}),n.jsx(i.Col,{span:24-r,children:n.jsxs("div",{style:e,children:[24-r," 栏"]})})]})})}const o=`import { Grid } from '@ds/react-arco';

const cell = {
  paddingBlock: 12,
  fontSize: 12,
  whiteSpace: 'nowrap',
  textAlign: 'center',
  background: 'var(--ds-color-fill-selected)',
} as const;

export default function Example({ span = 8 }: { span?: number }) {
  return (
    <div style={{ width: '100%' }}>
      <Grid.Row gutter={24}>
        <Grid.Col span={span}>
          <div style={cell}>{span} 栏</div>
        </Grid.Col>
        <Grid.Col span={24 - span}>
          <div style={cell}>{24 - span} 栏</div>
        </Grid.Col>
      </Grid.Row>
    </div>
  );
}
`,l={name:"Grid",source:"import { Grid } from '@ds/react-arco';",sample:"<Grid.Row gutter={24}><Grid.Col span={8}>8 栏</Grid.Col><Grid.Col span={16}>16 栏</Grid.Col></Grid.Row>",preview:n.jsx(d,{}),code:o,note:"将一行分为八栏和十六栏。",groups:[{minWidth:210,prop:"span",title:"列宽比例",items:[12,8,6].map(r=>[r===12?"等宽":r===8?"1 ∶ 2":"1 ∶ 3",`<Grid.Row gutter={24}><Grid.Col span={${r}}>{${r}} 栏</Grid.Col><Grid.Col span={${24-r}}>{${24-r}} 栏</Grid.Col></Grid.Row>`,n.jsx(d,{span:r})])}]};export{l as default};
