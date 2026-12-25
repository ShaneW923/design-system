import{j as t,a9 as l}from"./Story-BExv71Oe.js";function a({border:e=!0}){const s=[{label:"客户",value:"星河科技"},{label:"负责人",value:"林宁"},{label:"合同编号",value:"HT-2026-018"},{label:"签约日期",value:"2026-12-18"}];return t.jsx(l,{title:"合同信息",column:1,border:e,data:s,style:{width:"100%",maxWidth:480}})}const i=`import { Descriptions } from '@ds/react-arco';

const items = [
  { label: '客户', value: '星河科技' },
  { label: '负责人', value: '林宁' },
  { label: '合同编号', value: 'HT-2026-018' },
  { label: '签约日期', value: '2026-12-18' },
];

export default function Example() {
  return <Descriptions border column={1} title="合同信息" data={items} />;
}
`,r={name:"Descriptions",source:"import { Descriptions } from '@ds/react-arco';",preview:t.jsx(a,{}),code:i,note:"在窄栏里按行展示合同字段，方便对照标签和值。",skip:["无边框（默认）","带边框"],groups:[{minWidth:261,prop:"border",title:"边框",items:[!1,!0].map(e=>[e?"有边框":"无边框",`<Descriptions title="合同信息" column={1} border={${e}} data={items} />`,t.jsx(a,{border:e})])}]};export{r as default};
