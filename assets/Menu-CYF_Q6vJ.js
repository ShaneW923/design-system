import{j as e,aU as s}from"./Story-BymA7jlQ.js";function n({mode:t="vertical"}){return e.jsxs(s,{mode:t,ellipsis:!1,defaultOpenKeys:t==="vertical"?["customers"]:[],defaultSelectedKeys:["list"],style:{width:t==="vertical"?"min(100%, 208px)":"100%"},children:[e.jsx(s.Item,{children:"工作台"},"home"),e.jsxs(s.SubMenu,{title:"客户管理",children:[e.jsx(s.Item,{children:"客户列表"},"list"),e.jsx(s.Item,{children:"客户分组"},"team")]},"customers"),e.jsx(s.Item,{children:"设置"},"settings")]})}const u=`import { Menu } from '@ds/react-arco';

export default function Example() {
  return (
    <Menu defaultOpenKeys={['customers']} defaultSelectedKeys={['list']} style={{ width: 208 }}>
      <Menu.Item key="home">工作台</Menu.Item>
      <Menu.SubMenu key="customers" title="客户管理">
        <Menu.Item key="list">客户列表</Menu.Item>
        <Menu.Item key="team">客户分组</Menu.Item>
      </Menu.SubMenu>
      <Menu.Item key="settings">设置</Menu.Item>
    </Menu>
  );
}
`,l={name:"Menu",source:"import { Menu } from '@ds/react-arco';",preview:e.jsx(n,{}),code:u,note:"选中状态标明当前所在模块。",skip:["顶部导航"],groups:[{minWidth:310,interactive:!0,prop:"mode",title:"方向",items:["vertical","horizontal"].map(t=>[t==="vertical"?"垂直":"水平",`<Menu mode="${t}" ellipsis={false} defaultSelectedKeys={["list"]}>{menuItems}</Menu>`,e.jsx(n,{mode:t})])}]};export{l as default};
