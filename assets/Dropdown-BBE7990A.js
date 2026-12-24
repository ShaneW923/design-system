import{j as t,aU as e,M as p,aW as l,B as u}from"./Story-DSuaXLQp.js";import{Stage as n}from"./Stage-B-rznIWq.js";function i({position:o="bl"}){const r=t.jsxs(e,{style:{width:148},onClickMenuItem:s=>p.info(s==="1"?"已选择导出所选":"已选择导出全部"),children:[t.jsx(e.Item,{children:"导出所选"},"1"),t.jsx(e.Item,{children:"导出全部"},"2")]});return t.jsx(l,{position:o,triggerProps:{autoFitPosition:!1},defaultPopupVisible:!0,trigger:"click",droplist:r,children:t.jsx(u,{children:"导出"})})}const a=`import { Dropdown, Menu, Button, Message } from '@ds/react-arco';

export default function Example({ position = 'bl' }: { position?: 'bl' | 'br' }) {
  const list = (
    <Menu
      style={{ width: 148 }}
      onClickMenuItem={(key) => Message.info(key === '1' ? '已选择导出所选' : '已选择导出全部')}
    >
      <Menu.Item key="1">导出所选</Menu.Item>
      <Menu.Item key="2">导出全部</Menu.Item>
    </Menu>
  );
  return (
    <Dropdown
      position={position}
      triggerProps={{ autoFitPosition: false }}
      defaultPopupVisible
      trigger="click"
      droplist={list}
    >
      <Button>导出</Button>
    </Dropdown>
  );
}
`,m={name:"Dropdown",source:"import { Dropdown, Menu, Button, Message } from '@ds/react-arco';",sample:'<Dropdown trigger="click" droplist={list}><Button>导出</Button></Dropdown>',preview:t.jsx(n,{at:"top",height:150,children:t.jsx(i,{})}),code:a,note:"把次要导出动作收进菜单。",groups:[{interactive:!0,minWidth:286,prop:"position",title:"位置",items:["bl","br"].map(o=>[o==="bl"?"左对齐":"右对齐",`<Dropdown trigger="click" position="${o}" droplist={list}><Button>导出</Button></Dropdown>`,t.jsx(n,{at:"top",width:250,height:150,children:t.jsx(i,{position:o})})])}]};export{m as default};
