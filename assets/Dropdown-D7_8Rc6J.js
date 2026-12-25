import{j as t,aU as o,M as p,aW as l,B as u}from"./Story-BymA7jlQ.js";import{Stage as n}from"./Stage-CGjdGEbN.js";function r({position:e="bl"}){const i=t.jsxs(o,{style:{width:148},onClickMenuItem:s=>p.info(s==="1"?"已选择导出所选":"已选择导出全部"),children:[t.jsx(o.Item,{children:"导出所选"},"1"),t.jsx(o.Item,{children:"导出全部"},"2")]});return t.jsx(l,{position:e,triggerProps:{autoFitPosition:!1},defaultPopupVisible:!0,trigger:"click",droplist:i,children:t.jsx(u,{children:"导出"})})}const d=`import { Button, Dropdown, Menu } from '@ds/react-arco';

const list = (
  <Menu>
    <Menu.Item key="selected">导出所选</Menu.Item>
    <Menu.Item key="all">导出全部</Menu.Item>
  </Menu>
);

export default function Example() {
  return (
    <Dropdown trigger="click" position="bl" droplist={list}>
      <Button>导出</Button>
    </Dropdown>
  );
}
`,m={name:"Dropdown",source:"import { Dropdown, Menu, Button, Message } from '@ds/react-arco';",preview:t.jsx(n,{at:"top",height:150,children:t.jsx(r,{})}),code:d,note:"把次要导出动作收进菜单。",groups:[{interactive:!0,minWidth:286,prop:"position",title:"位置",items:["bl","br"].map(e=>[e==="bl"?"左对齐":"右对齐",`<Dropdown trigger="click" position="${e}" droplist={list}><Button>导出</Button></Dropdown>`,t.jsx(n,{at:"top",width:250,height:150,children:t.jsx(r,{position:e})})])}]};export{m as default};
