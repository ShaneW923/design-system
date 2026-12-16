import{j as e,al as a}from"./Story-D08SCmFM.js";function s(){const t=[{label:"客户",value:"星河科技"},{label:"负责人",value:"林宁"}];return e.jsx(a,{column:1,data:t})}const o=`import { Descriptions } from '@ds/react-arco';

export default function Example() {
  const items = [
    { label: '客户', value: '星河科技' },
    { label: '负责人', value: '林宁' },
  ];
  return <Descriptions column={1} data={items} />;
}
`,l={name:"Descriptions",source:"import { Descriptions } from '@ds/react-arco';",sample:"<Descriptions column={1} data={items} />",preview:e.jsx(s,{}),code:o,note:"把单个客户的字段排成一列。",groups:[{prop:"border",title:"边框",items:[["无边框",'<Descriptions data={[{label:"部门",value:"销售"}]} />',e.jsx(a,{data:[{label:"部门",value:"销售"}]})],["有边框",'<Descriptions border data={[{label:"部门",value:"销售"}]} />',e.jsx(a,{border:!0,data:[{label:"部门",value:"销售"}]})]]}]};export{l as default};
