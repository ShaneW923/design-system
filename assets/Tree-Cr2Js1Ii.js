import{j as t}from"./Story-DSuaXLQp.js";import{T as a}from"./index-Dg2l1uHx.js";import"./index-Dw7uWXRp.js";import"./scrollIntoView-BaZ4xLk7.js";function n({checkable:e=!1}){const d=[{key:"dept",title:"产品中心",children:[{key:"design",title:"体验设计"},{key:"dev",title:"产品研发"}]},{key:"ops",title:"运营中心",children:[{key:"sales",title:"市场运营"},{key:"biz",title:"业务运营"}]}];return t.jsx(a,{style:{width:"100%",maxWidth:320},blockNode:!0,checkable:e,defaultSelectedKeys:e?[]:["design"],defaultCheckedKeys:e?["design"]:[],defaultExpandedKeys:["dept","ops"],treeData:d})}const l=`import { Tree } from '@ds/react-arco';

export default function Example({ checkable = false }: { checkable?: boolean }) {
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
  return (
    <Tree
      style={{ width: '100%', maxWidth: 320 }}
      blockNode
      checkable={checkable}
      defaultSelectedKeys={checkable ? [] : ['design']}
      defaultCheckedKeys={checkable ? ['design'] : []}
      defaultExpandedKeys={['dept', 'ops']}
      treeData={data}
    />
  );
}
`,c={name:"Tree",source:"import { Tree } from '@ds/react-arco';",sample:'<Tree defaultExpandedKeys={["dept"]} treeData={data} />',preview:t.jsx(n,{}),code:l,note:"展开组织层级，点击选择部门。",groups:[{minWidth:224,interactive:!0,prop:"checkable",title:"选择方式",items:[!1,!0].map(e=>[e?"勾选节点":"选择节点",`<Tree blockNode checkable={${e}} ${e?"defaultCheckedKeys":"defaultSelectedKeys"}={["design"]} defaultExpandedKeys={["dept","ops"]} treeData={data} />`,t.jsx(n,{checkable:e})])}]};export{c as default};
