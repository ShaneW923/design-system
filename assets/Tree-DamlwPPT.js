import{j as e}from"./Story-D08SCmFM.js";import{T as t}from"./index-BCLK0lg6.js";import"./index-trnu2VHw.js";import"./scrollIntoView-B8-lb4VG.js";function r(){const a=[{key:"dept",title:"产品中心",children:[{key:"design",title:"体验设计"},{key:"dev",title:"产品研发"}]}];return e.jsx(t,{defaultExpandedKeys:["dept"],treeData:a})}const n=`import { Tree } from '@ds/react-arco';

export default function Example() {
  const data = [
    {
      key: 'dept',
      title: '产品中心',
      children: [
        { key: 'design', title: '体验设计' },
        { key: 'dev', title: '产品研发' },
      ],
    },
  ];
  return <Tree defaultExpandedKeys={['dept']} treeData={data} />;
}
`,p={name:"Tree",source:"import { Tree } from '@ds/react-arco';",sample:'<Tree defaultExpandedKeys={["dept"]} treeData={data} />',preview:e.jsx(r,{}),code:n,note:"展开组织层级，点击选择部门。",groups:[{prop:"checkable",title:"选择方式",items:[["选择节点",'<Tree treeData={[{key:"a",title:"设计组"}]} />',e.jsx(t,{treeData:[{key:"a",title:"设计组"}]})],["勾选节点",'<Tree checkable treeData={[{key:"a",title:"设计组"}]} />',e.jsx(t,{checkable:!0,treeData:[{key:"a",title:"设计组"}]})]]}]};export{p as default};
