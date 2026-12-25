import{j as e}from"./Story-BymA7jlQ.js";import{T as t}from"./tree-select-BKFRyQJP.js";import"./index-kDDmWfcG.js";import"./index-seh2CWrK.js";import"./scrollIntoView-CLRBp4C4.js";const a=[{key:"dept",title:"产品中心",children:[{key:"design",title:"体验设计"},{key:"dev",title:"产品研发"}]}];function r(){return e.jsx(t,{treeData:a,placeholder:"请选择部门",style:{width:"100%",maxWidth:300}})}const l=`import { TreeSelect } from '@ds/react-arco';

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
`,p={name:"TreeSelect",source:"import { TreeSelect } from '@ds/react-arco';",preview:e.jsx(r,{}),code:l,note:"展开部门树后选择一个部门。",skip:["单选部门"],groups:[{interactive:!0,prop:"size",title:"尺寸",items:[["迷你",'<TreeSelect treeData={data} size="mini" style={{width:132}} placeholder="部门" />',e.jsx(t,{treeData:a,size:"mini",style:{width:132},placeholder:"部门"})],["小号",'<TreeSelect treeData={data} size="small" style={{width:132}} placeholder="部门" />',e.jsx(t,{treeData:a,size:"small",style:{width:132},placeholder:"部门"})],["默认",'<TreeSelect treeData={data} size="default" style={{width:132}} placeholder="部门" />',e.jsx(t,{treeData:a,size:"default",style:{width:132},placeholder:"部门"})],["大号",'<TreeSelect treeData={data} size="large" style={{width:132}} placeholder="部门" />',e.jsx(t,{treeData:a,size:"large",style:{width:132},placeholder:"部门"})]]}]};export{p as default};
