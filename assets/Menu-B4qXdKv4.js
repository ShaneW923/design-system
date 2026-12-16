import{j as e,ao as t}from"./Story-BkPn2XHg.js";function n(){return e.jsxs(t,{defaultSelectedKeys:["list"],style:{width:208},children:[e.jsx(t.Item,{children:"客户列表"},"list"),e.jsx(t.Item,{children:"客户分组"},"team")]})}const s=`import { Menu } from '@ds/react-arco';

export default function Example() {
  return (
    <Menu defaultSelectedKeys={['list']} style={{ width: 208 }}>
      <Menu.Item key="list">客户列表</Menu.Item>
      <Menu.Item key="team">客户分组</Menu.Item>
    </Menu>
  );
}
`,u={name:"Menu",source:"import { Menu } from '@ds/react-arco';",sample:'<Menu><Menu.Item key="list">客户列表</Menu.Item></Menu>',preview:e.jsx(n,{}),code:s,note:"选中状态标明当前所在模块。",groups:[{prop:"mode",title:"方向",items:[["垂直",'<Menu mode="vertical"><Menu.Item key="1">列表</Menu.Item><Menu.Item key="2">分组</Menu.Item></Menu>',e.jsxs(t,{mode:"vertical",children:[e.jsx(t.Item,{children:"列表"},"1"),e.jsx(t.Item,{children:"分组"},"2")]})],["水平",'<Menu mode="horizontal" ellipsis={false}><Menu.Item key="1">列表</Menu.Item><Menu.Item key="2">分组</Menu.Item></Menu>',e.jsxs(t,{mode:"horizontal",ellipsis:!1,children:[e.jsx(t.Item,{children:"列表"},"1"),e.jsx(t.Item,{children:"分组"},"2")]})]]}]};export{u as default};
