import{j as t,ap as e}from"./Story-DSuaXLQp.js";function i(){return t.jsx(e,{size:"small",total:96,defaultPageSize:20})}const o=`import { Pagination } from '@ds/react-arco';

export default function Example() {
  return <Pagination size="small" total={96} defaultPageSize={20} />;
}
`,l={name:"Pagination",source:"import { Pagination } from '@ds/react-arco';",sample:'<Pagination size="small" total={96} defaultPageSize={20} />',preview:t.jsx(i,{}),code:o,note:"每页显示二十条记录，点击页码切换。",groups:[{interactive:!0,minWidth:280,prop:"simple",title:"形式",items:[!1,!0].map(a=>[a?"简洁":"常规",`<Pagination simple={${a}} size="small" total={96} defaultPageSize={20} defaultCurrent={2} />`,t.jsx(e,{simple:a,size:"small",total:96,defaultPageSize:20,defaultCurrent:2})])}]};export{l as default};
