import{j as t,a9 as r}from"./Story-DSuaXLQp.js";function a({border:e=!0}){const l=[{label:"客户",value:"星河科技"},{label:"负责人",value:"林宁"},{label:"合同编号",value:"HT-2026-018"},{label:"签约日期",value:"2026-12-18"}];return t.jsx(r,{title:"合同信息",column:1,border:e,data:l,style:{width:"100%",maxWidth:480}})}const s=`import { Descriptions } from '@ds/react-arco';

export default function Example({ border = true }: { border?: boolean }) {
  const items = [
    { label: '客户', value: '星河科技' },
    { label: '负责人', value: '林宁' },
    { label: '合同编号', value: 'HT-2026-018' },
    { label: '签约日期', value: '2026-12-18' },
  ];
  return (
    <Descriptions
      title="合同信息"
      column={1}
      border={border}
      data={items}
      style={{ width: '100%', maxWidth: 480 }}
    />
  );
}
`,i={name:"Descriptions",source:"import { Descriptions } from '@ds/react-arco';",sample:'<Descriptions title="合同信息" column={1} border data={items} />',preview:t.jsx(a,{}),code:s,note:"在窄栏里按行展示合同字段，方便对照标签和值。",groups:[{minWidth:261,prop:"border",title:"边框",items:[!1,!0].map(e=>[e?"有边框":"无边框",`<Descriptions title="合同信息" column={1} border={${e}} data={items} />`,t.jsx(a,{border:e})])}]};export{i as default};
