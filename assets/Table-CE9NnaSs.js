import{j as a,O as r,S as l,aK as d,T as i,aZ as u,a_ as m}from"./Story-DSuaXLQp.js";const p=[{key:"1",name:"客户管理",owner:"陈晨",status:"进行中",due:"2026-12-25",progress:80},{key:"2",name:"订单中心",owner:"林宁",status:"已完成",due:"2026-12-18",progress:100},{key:"3",name:"库存盘点",owner:"周航",status:"进行中",due:"2026-12-30",progress:45},{key:"4",name:"销售报表",owner:"李晴",status:"待开始",due:"2027-01-08",progress:0}],c=[{title:"项目名称",dataIndex:"name"},{title:"负责人",dataIndex:"owner",render:e=>a.jsxs(l,{size:6,children:[a.jsx(d,{size:20,children:e[0]}),e]})},{title:"状态",dataIndex:"status",render:e=>a.jsx(i,{size:"small",color:e==="已完成"?"green":e==="进行中"?"blue":void 0,children:e})},{title:"截止日期",dataIndex:"due",width:116},{title:"进度",dataIndex:"progress",align:"right",sorter:(e,t)=>e.progress-t.progress,render:e=>e+"%"}];function g(){return a.jsx(r,{columns:c,data:p,pagination:!1,scroll:{x:448},style:{width:"100%"}})}const x=`import { Avatar, Space, Table, Tag, type TableProps } from '@ds/react-arco';

const data = [
  { key: '1', name: '客户管理', owner: '陈晨', status: '进行中', due: '2026-12-25', progress: 80 },
  { key: '2', name: '订单中心', owner: '林宁', status: '已完成', due: '2026-12-18', progress: 100 },
  { key: '3', name: '库存盘点', owner: '周航', status: '进行中', due: '2026-12-30', progress: 45 },
  { key: '4', name: '销售报表', owner: '李晴', status: '待开始', due: '2027-01-08', progress: 0 },
];

const columns: TableProps<(typeof data)[number]>['columns'] = [
  { title: '项目名称', dataIndex: 'name' },
  {
    title: '负责人',
    dataIndex: 'owner',
    render: (name: string) => (
      <Space size={6}>
        <Avatar size={20}>{name[0]}</Avatar>
        {name}
      </Space>
    ),
  },
  {
    title: '状态',
    dataIndex: 'status',
    render: (status: string) => (
      <Tag size="small" color={status === '已完成' ? 'green' : status === '进行中' ? 'blue' : undefined}>
        {status}
      </Tag>
    ),
  },
  { title: '截止日期', dataIndex: 'due', width: 116 },
  {
    title: '进度',
    dataIndex: 'progress',
    align: 'right',
    sorter: (a, b) => a.progress - b.progress,
    render: (value: number) => value + '%',
  },
];

export default function Example() {
  return (
    <Table columns={columns} data={data} pagination={false} scroll={{ x: 448 }} style={{ width: '100%' }} />
  );
}
`,s=[{title:"模块",dataIndex:"name"},{title:"任务",dataIndex:"total",align:"right"},{title:"完成",dataIndex:"done",align:"right"}],n=[{key:1,name:"客户",total:20,done:16},{key:2,name:"订单",total:32,done:32},{key:3,name:"库存",total:40,done:18}],y={name:"Table",source:"import { Avatar, Space, Table, Tag } from '@ds/react-arco';",sample:"<Table columns={columns} data={data} pagination={false} scroll={{ x: 448 }} />",preview:a.jsx(g,{}),code:x,note:"对照项目负责人、状态和截止日期，点击「进度」表头可以排序。",groups:[{prop:"density",title:"密度",items:u.map(e=>{const{label:t,rowHeight:o}=m[e];return[`${t} · ${o}px`,`<Table density="${e}" columns={${JSON.stringify(s)}} data={${JSON.stringify(n)}} pagination={false} />`,a.jsx(r,{density:e,columns:s,data:n,pagination:!1})]})}]};export{y as default};
