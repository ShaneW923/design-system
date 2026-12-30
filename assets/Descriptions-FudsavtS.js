import{j as t}from"./Story-0KeztqQK.js";import{D as l}from"./index-CuMZxxsQ.js";function s({border:e=!0}){const a=[{label:"客户",value:"星河科技"},{label:"负责人",value:"林宁"},{label:"合同编号",value:"HT-2026-018"},{label:"签约日期",value:"2026-12-18"}];return t.jsx(l,{title:"合同信息",column:1,border:e,data:a,style:{width:"100%",maxWidth:480}})}const i=`import { Descriptions } from '@ds/react-arco';

const items = [
  { label: '客户', value: '星河科技' },
  { label: '负责人', value: '林宁' },
  { label: '合同编号', value: 'HT-2026-018' },
  { label: '签约日期', value: '2026-12-18' },
];

export default function Example() {
  return <Descriptions border column={1} title="合同信息" data={items} />;
}
`,n={name:"Descriptions",source:"import { Descriptions } from '@ds/react-arco';",preview:t.jsx(s,{}),code:i,note:"在窄栏里按行展示合同字段，方便对照标签和值。",skip:["无边框（默认）","带边框"],groups:[{minWidth:261,prop:"border",title:"边框",items:[!1,!0].map(e=>[e?"有边框":"无边框",`<Descriptions title="合同信息" column={1} border={${e}} data={items} />`,t.jsx(s,{border:e})])}]};export{n as default};
