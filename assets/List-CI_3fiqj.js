import{j as t}from"./Story-BkPn2XHg.js";import{L as e}from"./index-CO-BAt2o.js";import"./scrollIntoView-_SwFw714.js";function i(){return t.jsx(e,{dataSource:["核对订单","发送报价"],render:s=>t.jsx(e.Item,{children:s},s)})}const r=`import { List } from '@ds/react-arco';

export default function Example() {
  return (
    <List
      dataSource={['核对订单', '发送报价']}
      render={(task) => <List.Item key={task}>{task}</List.Item>}
    />
  );
}
`,o={name:"List",source:"import { List } from '@ds/react-arco';",sample:'<List dataSource={["核对订单","发送报价"]} render={task=><List.Item key={task}>{task}</List.Item>} />',preview:t.jsx(i,{}),code:r,note:"按处理顺序逐条列出待办。",groups:[{prop:"size",title:"尺寸",items:[["小号",'<List size="small"><List.Item>待办事项</List.Item></List>',t.jsx(e,{size:"small",children:t.jsx(e.Item,{children:"待办事项"})})],["默认",'<List size="default"><List.Item>待办事项</List.Item></List>',t.jsx(e,{size:"default",children:t.jsx(e.Item,{children:"待办事项"})})],["大号",'<List size="large"><List.Item>待办事项</List.Item></List>',t.jsx(e,{size:"large",children:t.jsx(e.Item,{children:"待办事项"})})]]}]};export{o as default};
