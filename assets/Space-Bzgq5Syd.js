import{j as t,S as r,B as e,M as o}from"./Story-DSuaXLQp.js";function a(){return t.jsxs(r,{children:[t.jsx(e,{children:"取消"}),t.jsx(e,{type:"primary",children:"保存"})]})}const c=`import { Space, Button } from '@ds/react-arco';

export default function Example() {
  return (
    <Space>
      <Button>取消</Button>
      <Button type="primary">保存</Button>
    </Space>
  );
}
`,i={name:"Space",source:"import { Space, Button } from '@ds/react-arco';",sample:'<Space><Button>取消</Button><Button type="primary">保存</Button></Space>',preview:t.jsx(a,{}),code:c,note:"把相关操作排在一起。",groups:[{minWidth:212,interactive:!0,prop:"direction",title:"方向",items:["horizontal","vertical"].map(n=>[n==="horizontal"?"水平":"垂直",`<Space direction="${n}"><Button onClick={cancel}>取消</Button><Button type="primary" onClick={save}>保存</Button></Space>`,t.jsx("div",{style:{justifySelf:"center"},children:t.jsxs(r,{direction:n,children:[t.jsx(e,{onClick:()=>o.info("已取消"),children:"取消"}),t.jsx(e,{type:"primary",onClick:()=>o.success("已保存"),children:"保存"})]})})])}]};export{i as default};
