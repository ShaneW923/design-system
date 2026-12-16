import{j as t}from"./Story-BkPn2XHg.js";import{S as i}from"./index-BRElT032.js";function e(){return t.jsx(i,{title:"本月新增客户",value:1260,groupSeparator:!0,suffix:"家"})}const r=`import { Statistic } from '@ds/react-arco';

export default function Example() {
  return <Statistic title="本月新增客户" value={1260} groupSeparator suffix="家" />;
}
`,o={name:"Statistic",source:"import { Statistic } from '@ds/react-arco';",sample:'<Statistic title="本月新增客户" value={1260} groupSeparator suffix="家" />',preview:t.jsx(e,{}),code:r,note:"使用千位分隔并保留单位。",groups:[{prop:"precision",title:"精度",items:[["整数","<Statistic value={1260} />",t.jsx(i,{value:1260})],["小数",'<Statistic value={12.5} precision={1} suffix="%" />',t.jsx(i,{value:12.5,precision:1,suffix:"%"})]]}]};export{o as default};
