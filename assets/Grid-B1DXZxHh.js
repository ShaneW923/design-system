import{j as n,aS as r}from"./Story-D08SCmFM.js";const e={padding:8,textAlign:"center",background:"var(--ds-color-fill-selected)"};function d(){return n.jsxs(r.Row,{gutter:24,style:{width:"90%"},children:[n.jsx(r.Col,{span:8,children:n.jsx("div",{style:e,children:"8 栏"})}),n.jsx(r.Col,{span:16,children:n.jsx("div",{style:e,children:"16 栏"})})]})}const l=`import { Grid } from '@ds/react-arco';

const cell = {
  padding: 8,
  textAlign: 'center',
  background: 'var(--ds-color-fill-selected)',
} as const;

export default function Example() {
  return (
    <Grid.Row gutter={24} style={{ width: '90%' }}>
      <Grid.Col span={8}>
        <div style={cell}>8 栏</div>
      </Grid.Col>
      <Grid.Col span={16}>
        <div style={cell}>16 栏</div>
      </Grid.Col>
    </Grid.Row>
  );
}
`,t={name:"Grid",source:"import { Grid } from '@ds/react-arco';",sample:"<Grid.Row gutter={24}><Grid.Col span={8}>8 栏</Grid.Col><Grid.Col span={16}>16 栏</Grid.Col></Grid.Row>",preview:n.jsx(d,{}),code:l,note:"将一行分为八栏和十六栏。"};export{t as default};
