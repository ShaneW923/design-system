import{j as e}from"./Story-DSuaXLQp.js";import{T as t}from"./tree-select-Chbe3xns.js";import"./index-Dg2l1uHx.js";import"./index-Dw7uWXRp.js";import"./scrollIntoView-BaZ4xLk7.js";const a=[{key:"dept",title:"产品中心",children:[{key:"design",title:"体验设计"},{key:"dev",title:"产品研发"}]}];function l(){return e.jsx(t,{treeData:a,placeholder:"请选择部门",style:{width:"100%",maxWidth:300}})}const r=`import { TreeSelect } from '@ds/react-arco';

export const data = [
  {
    key: 'dept',
    title: '产品中心',
    children: [
      { key: 'design', title: '体验设计' },
      { key: 'dev', title: '产品研发' },
    ],
  },
];

export default function Example() {
  return (
    <TreeSelect treeData={data} placeholder="请选择部门" style={{ width: '100%', maxWidth: 300 }} />
  );
}
`,p={name:"TreeSelect",source:"import { TreeSelect } from '@ds/react-arco';",sample:'<TreeSelect treeData={data} placeholder="请选择部门" style={{width:"100%",maxWidth:300}} />',preview:e.jsx(l,{}),code:r,note:"展开部门树后选择一个部门。",groups:[{interactive:!0,prop:"size",title:"尺寸",items:[["迷你",'<TreeSelect treeData={data} size="mini" style={{width:132}} placeholder="部门" />',e.jsx(t,{treeData:a,size:"mini",style:{width:132},placeholder:"部门"})],["小号",'<TreeSelect treeData={data} size="small" style={{width:132}} placeholder="部门" />',e.jsx(t,{treeData:a,size:"small",style:{width:132},placeholder:"部门"})],["默认",'<TreeSelect treeData={data} size="default" style={{width:132}} placeholder="部门" />',e.jsx(t,{treeData:a,size:"default",style:{width:132},placeholder:"部门"})],["大号",'<TreeSelect treeData={data} size="large" style={{width:132}} placeholder="部门" />',e.jsx(t,{treeData:a,size:"large",style:{width:132},placeholder:"部门"})]]}]};export{p as default};
