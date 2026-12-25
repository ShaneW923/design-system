import{j as t}from"./Story-BExv71Oe.js";import{T as s}from"./index-Dp-VnKcV.js";import"./index-CV3heboA.js";import"./scrollIntoView-BA_5Vht7.js";function n({checkable:e=!1}){const d=[{key:"dept",title:"产品中心",children:[{key:"design",title:"体验设计"},{key:"dev",title:"产品研发"}]},{key:"ops",title:"运营中心",children:[{key:"sales",title:"市场运营"},{key:"biz",title:"业务运营"}]}];return t.jsx(s,{style:{width:"100%",maxWidth:320},blockNode:!0,checkable:e,defaultSelectedKeys:e?[]:["design"],defaultCheckedKeys:e?["design"]:[],defaultExpandedKeys:["dept","ops"],treeData:d})}const i=`import { Tree } from '@ds/react-arco';

const data = [
  {
    key: 'dept',
    title: '产品中心',
    children: [
      { key: 'design', title: '体验设计' },
      { key: 'dev', title: '产品研发' },
    ],
  },
  {
    key: 'ops',
    title: '运营中心',
    children: [
      { key: 'sales', title: '市场运营' },
      { key: 'biz', title: '业务运营' },
    ],
  },
];

export default function Example() {
  return (
    <Tree
      blockNode
      defaultSelectedKeys={['design']}
      defaultExpandedKeys={['dept', 'ops']}
      treeData={data}
    />
  );
}
`,p={name:"Tree",source:"import { Tree } from '@ds/react-arco';",preview:t.jsx(n,{}),code:i,note:"展开组织层级，点击选择部门。",skip:["单选部门"],groups:[{minWidth:224,interactive:!0,prop:"checkable",title:"选择方式",items:[!1,!0].map(e=>[e?"勾选节点":"选择节点",`<Tree blockNode checkable={${e}} ${e?"defaultCheckedKeys":"defaultSelectedKeys"}={["design"]} defaultExpandedKeys={["dept","ops"]} treeData={data} />`,t.jsx(n,{checkable:e})])}]};export{p as default};
