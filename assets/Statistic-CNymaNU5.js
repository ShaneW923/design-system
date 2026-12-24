import{j as e}from"./Story-DSuaXLQp.js";import{S as r}from"./index-D-ruOmPR.js";function i(){return e.jsx(r,{title:"本月新增客户",value:1260,groupSeparator:!0,suffix:"家"})}const a=`import { Statistic } from '@ds/react-arco';

export default function Example() {
  return <Statistic title="本月新增客户" value={1260} groupSeparator suffix="家" />;
}
`,u={name:"Statistic",source:"import { Statistic } from '@ds/react-arco';",sample:'<Statistic title="本月新增客户" value={1260} groupSeparator suffix="家" />',preview:e.jsx(i,{}),code:a,note:"使用千位分隔并保留单位。",groups:[{minWidth:182,prop:"precision",title:"精度",items:[0,1,2].map(t=>[["整数","一位小数","两位小数"][t],`<Statistic title="本月销售额" value={1260.38} precision={${t}} groupSeparator suffix="万元" />`,e.jsx(r,{style:{justifySelf:"center"},title:"本月销售额",value:1260.38,precision:t,groupSeparator:!0,suffix:"万元"})])}]};export{u as default};
