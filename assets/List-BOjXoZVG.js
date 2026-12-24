import{j as t,aK as d,aL as m,T as l}from"./Story-DSuaXLQp.js";import{L as r}from"./index-D0jgZ54B.js";import"./scrollIntoView-BaZ4xLk7.js";const c=[["核对订单","林宁","已完成"],["打印面单","陈晨","进行中"],["联系揽收","周晴","待处理"]];function o({size:a}){return t.jsx("div",{style:{width:"100%",maxWidth:520,margin:"auto"},children:t.jsx(r,{size:a,header:"今日出库任务",dataSource:c,render:([e,n,s],i)=>t.jsx(r.Item,{extra:!a&&t.jsx(l,{color:["green","arcoblue","gray"][i],children:s}),children:t.jsx(r.Item.Meta,{avatar:t.jsx(d,{size:28,children:t.jsx("img",{src:m[i+1],alt:""})}),title:e,description:t.jsxs("span",{style:{fontSize:12},children:[n,a&&" · "+s]})})},e)})})}const p=`import { Avatar, List, Tag } from '@ds/react-arco';
import { avatars } from '../../../../playground/src/utils/demoAvatars';

const tasks = [
  ['核对订单', '林宁', '已完成'],
  ['打印面单', '陈晨', '进行中'],
  ['联系揽收', '周晴', '待处理'],
];

export default function Example({ size }: { size?: 'small' | 'default' | 'large' }) {
  return (
    <div style={{ width: '100%', maxWidth: 520, margin: 'auto' }}>
      <List
        size={size}
        header="今日出库任务"
        dataSource={tasks}
        render={([title, owner, state], index) => (
          <List.Item
            key={title}
            extra={!size && <Tag color={['green', 'arcoblue', 'gray'][index]}>{state}</Tag>}
          >
            <List.Item.Meta
              avatar={
                <Avatar size={28}>
                  <img src={avatars[index + 1]} alt="" />
                </Avatar>
              }
              title={title}
              description={
                <span style={{ fontSize: 12 }}>
                  {owner}
                  {size && ' · ' + state}
                </span>
              }
            />
          </List.Item>
        )}
      />
    </div>
  );
}
`,v={name:"List",source:"import { Avatar, List, Tag } from '@ds/react-arco';",sample:'<List header="今日出库任务" dataSource={tasks} render={renderTask} />',preview:t.jsx(o,{}),code:p,note:"任务名称靠左，处理状态放在每行末尾。",groups:[{minWidth:206,prop:"size",title:"尺寸",items:["small","default","large"].map((a,e)=>[["小号","默认","大号"][e],`<List size="${a}" header="今日出库任务" dataSource={tasks} render={renderTask} />`,t.jsx(o,{size:a})])}]};export{v as default};
