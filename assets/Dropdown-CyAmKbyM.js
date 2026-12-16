import{j as t,ao as o,aC as n,B as r}from"./Story-D08SCmFM.js";import{Stage as e,fixed as i}from"./Stage-2sRQv501.js";function s(){const p=t.jsxs(o,{children:[t.jsx(o.Item,{children:"导出所选"},"1"),t.jsx(o.Item,{children:"导出全部"},"2")]});return t.jsx(n,{defaultPopupVisible:!0,trigger:"click",droplist:p,children:t.jsx(r,{children:"更多操作"})})}const d=`import { Dropdown, Menu, Button } from '@ds/react-arco';

export default function Example() {
  const list = (
    <Menu>
      <Menu.Item key="1">导出所选</Menu.Item>
      <Menu.Item key="2">导出全部</Menu.Item>
    </Menu>
  );
  return (
    <Dropdown defaultPopupVisible trigger="click" droplist={list}>
      <Button>更多操作</Button>
    </Dropdown>
  );
}
`,c={name:"Dropdown",source:"import { Dropdown, Menu, Button } from '@ds/react-arco';",sample:'<Dropdown trigger="click" droplist={list}><Button>更多操作</Button></Dropdown>',preview:t.jsx(e,{at:"top",height:150,children:t.jsx(s,{})}),code:d,note:"把次要导出动作收进菜单。",groups:[{prop:"position",title:"位置",items:[["左对齐",'<Dropdown position="bl" droplist={<Menu><Menu.Item key="1">导出全部数据</Menu.Item></Menu>}><Button>更多</Button></Dropdown>',t.jsx(e,{at:"top",height:108,width:200,children:t.jsx(n,{position:"bl",droplist:t.jsx(o,{children:t.jsx(o.Item,{children:"导出全部数据"},"1")}),popupVisible:!0,triggerProps:i,children:t.jsx(r,{children:"更多"})})})],["右对齐",'<Dropdown position="br" droplist={<Menu><Menu.Item key="1">导出全部数据</Menu.Item></Menu>}><Button>更多</Button></Dropdown>',t.jsx(e,{at:"top",height:108,width:200,children:t.jsx(n,{position:"br",droplist:t.jsx(o,{children:t.jsx(o.Item,{children:"导出全部数据"},"1")}),popupVisible:!0,triggerProps:i,children:t.jsx(r,{children:"更多"})})})]]}]};export{c as default};
