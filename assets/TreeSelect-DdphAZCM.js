import{j as e}from"./Story-BkPn2XHg.js";import{T as t}from"./tree-select-BoBMZS2F.js";import"./index-CnTXwL5c.js";import"./index-DDgTFdrl.js";import"./scrollIntoView-_SwFw714.js";function r(){const l=[{key:"dept",title:"产品中心",children:[{key:"design",title:"体验设计"},{key:"dev",title:"产品研发"}]}];return e.jsx(t,{treeData:l,placeholder:"请选择部门",style:{width:226}})}const i=`import { TreeSelect } from '@ds/react-arco';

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
  return <TreeSelect treeData={data} placeholder="请选择部门" style={{ width: 226 }} />;
}
`,p={name:"TreeSelect",source:"import { TreeSelect } from '@ds/react-arco';",sample:'<TreeSelect treeData={data} placeholder="请选择部门" style={{width:226}} />',preview:e.jsx(r,{}),code:i,note:"展开部门树后选择一个部门。",groups:[{prop:"size",title:"尺寸",items:[["迷你",'<TreeSelect size="mini" style={{width:132}} placeholder="部门" />',e.jsx(t,{size:"mini",style:{width:132},placeholder:"部门"})],["小号",'<TreeSelect size="small" style={{width:132}} placeholder="部门" />',e.jsx(t,{size:"small",style:{width:132},placeholder:"部门"})],["默认",'<TreeSelect size="default" style={{width:132}} placeholder="部门" />',e.jsx(t,{size:"default",style:{width:132},placeholder:"部门"})],["大号",'<TreeSelect size="large" style={{width:132}} placeholder="部门" />',e.jsx(t,{size:"large",style:{width:132},placeholder:"部门"})]]}]};export{p as default};
