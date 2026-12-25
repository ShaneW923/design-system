import{j as a,ap as e}from"./Story-BymA7jlQ.js";function i(){return a.jsx(e,{size:"small",total:96,defaultPageSize:20})}const o=`import { Pagination } from '@ds/react-arco';

export default function Example() {
  return <Pagination size="small" total={96} defaultPageSize={20} />;
}
`,r={name:"Pagination",source:"import { Pagination } from '@ds/react-arco';",preview:a.jsx(i,{}),code:o,note:"每页显示二十条记录，点击页码切换。",skip:["基本用法","简洁分页"],groups:[{interactive:!0,minWidth:280,prop:"simple",title:"形式",items:[!1,!0].map(t=>[t?"简洁":"常规",`<Pagination simple={${t}} size="small" total={96} defaultPageSize={20} defaultCurrent={2} />`,a.jsx(e,{simple:t,size:"small",total:96,defaultPageSize:20,defaultCurrent:2})])}]};export{r as default};
