import{j as t,aK as c,aL as l,T as m}from"./Story-BExv71Oe.js";import{L as a}from"./index-CgEsyUR2.js";import"./scrollIntoView-BA_5Vht7.js";const d=[["核对订单","林宁","已完成"],["打印面单","陈晨","进行中"],["联系揽收","周晴","待处理"]];function i({size:e}){return t.jsx("div",{style:{width:"100%",maxWidth:520,margin:"auto"},children:t.jsx(a,{size:e,header:"今日出库任务",dataSource:d,render:([r,n,s],o)=>t.jsx(a.Item,{extra:!e&&t.jsx(m,{color:["green","arcoblue","gray"][o],children:s}),children:t.jsx(a.Item.Meta,{avatar:t.jsx(c,{size:28,children:t.jsx("img",{src:l[o+1],alt:""})}),title:r,description:t.jsxs("span",{style:{fontSize:12},children:[n,e&&" · "+s]})})},r)})})}const p=`import { Avatar, List, Tag } from '@ds/react-arco';

const tasks = [
  { title: '核对订单', owner: '林宁', state: '已完成', color: 'green' },
  { title: '打印面单', owner: '陈晨', state: '进行中', color: 'arcoblue' },
  { title: '联系揽收', owner: '周晴', state: '待处理', color: 'gray' },
];

export default function Example() {
  return (
    <List
      header="今日出库任务"
      dataSource={tasks}
      render={({ title, owner, state, color }) => (
        <List.Item key={title} extra={<Tag color={color}>{state}</Tag>}>
          <List.Item.Meta
            avatar={<Avatar size={28}>{owner[0]}</Avatar>}
            title={title}
            description={owner}
          />
        </List.Item>
      )}
    />
  );
}
`,j={name:"List",source:"import { Avatar, List, Tag } from '@ds/react-arco';",preview:t.jsx(i,{}),code:p,note:"任务名称靠左，处理状态放在每行末尾。",skip:["基础列表"],groups:[{minWidth:206,prop:"size",title:"尺寸",items:["small","default","large"].map((e,r)=>[["小号","默认","大号"][r],`<List size="${e}" header="今日出库任务" dataSource={tasks} render={renderTask} />`,t.jsx(i,{size:e})])}]};export{j as default};
