import{j as a,a2 as n}from"./Story-D08SCmFM.js";function o(){const e=[{title:"项目",dataIndex:"name"},{title:"负责人",dataIndex:"owner"}],t=[{key:"1",name:"客户管理",owner:"陈晨"},{key:"2",name:"订单中心",owner:"林宁"}];return a.jsx(n,{columns:e,data:t,pagination:!1})}const s=`import { Table } from '@ds/react-arco';

export default function Example() {
  const columns = [
    { title: '项目', dataIndex: 'name' },
    { title: '负责人', dataIndex: 'owner' },
  ];
  const data = [
    { key: '1', name: '客户管理', owner: '陈晨' },
    { key: '2', name: '订单中心', owner: '林宁' },
  ];
  return <Table columns={columns} data={data} pagination={false} />;
}
`,d={name:"Table",source:"import { Table } from '@ds/react-arco';",sample:"<Table columns={columns} data={data} pagination={false} />",preview:a.jsx(o,{}),code:s,note:"按项目和负责人对照两条记录。",groups:[{prop:"density",title:"密度",items:[["紧凑",'<Table density="compact" columns={[{title:"名称",dataIndex:"n"}]} data={[{key:1,n:"项目"}]} pagination={false} />',a.jsx(n,{density:"compact",columns:[{title:"名称",dataIndex:"n"}],data:[{key:1,n:"项目"}],pagination:!1})],["适中",'<Table density="default" columns={[{title:"名称",dataIndex:"n"}]} data={[{key:1,n:"项目"}]} pagination={false} />',a.jsx(n,{density:"default",columns:[{title:"名称",dataIndex:"n"}],data:[{key:1,n:"项目"}],pagination:!1})],["宽松",'<Table density="loose" columns={[{title:"名称",dataIndex:"n"}]} data={[{key:1,n:"项目"}]} pagination={false} />',a.jsx(n,{density:"loose",columns:[{title:"名称",dataIndex:"n"}],data:[{key:1,n:"项目"}],pagination:!1})]]}]};export{d as default};
