import{j as t}from"./Story-DSuaXLQp.js";import{T as r}from"./index-CuHp3naj.js";import"./index-D0jgZ54B.js";import"./scrollIntoView-BaZ4xLk7.js";import"./index-BIIIwKqz.js";function s(){const e=["林宁","陈晨","周晴","王凡","赵琳","郑浩"].map(a=>({key:a,value:a}));return t.jsx("div",{style:{width:"100%",maxWidth:540,containerType:"inline-size"},children:t.jsx(r,{defaultTargetKeys:["陈晨","周晴"],listStyle:{width:"clamp(110px, calc((100cqw - 68px) / 2), 236px)"},titleTexts:["候选","已选"],dataSource:e,showSearch:!0})})}const n=`import { Transfer } from '@ds/react-arco';

export default function Example() {
  const members = ['林宁', '陈晨', '周晴', '王凡', '赵琳', '郑浩'].map((value) => ({
    key: value,
    value,
  }));
  return (
    <div style={{ width: '100%', maxWidth: 540, containerType: 'inline-size' }}>
      <Transfer
        defaultTargetKeys={['陈晨', '周晴']}
        listStyle={{ width: 'clamp(110px, calc((100cqw - 68px) / 2), 236px)' }}
        titleTexts={['候选', '已选']}
        dataSource={members}
        showSearch
      />
    </div>
  );
}
`,p={name:"Transfer",source:"import { Transfer } from '@ds/react-arco';",sample:'<Transfer titleTexts={["候选","已选"]} dataSource={members} showSearch />',preview:t.jsx(s,{}),code:n,note:"在候选与已选成员间移动人员。",groups:[{minWidth:328,interactive:!0,prop:"disabled",title:"状态",items:[["可选",'<Transfer titleTexts={["待选","已选"]} dataSource={members} defaultTargetKeys={["周晴"]} />',t.jsx(r,{titleTexts:["待选","已选"],listStyle:{width:"clamp(110px, calc((100cqw - 68px) / 2), 212px)"},defaultTargetKeys:["周晴"],dataSource:["林宁","陈晨","周晴","王凡"].map(e=>({key:e,value:e}))})],["禁用",'<Transfer disabled titleTexts={["待选","已选"]} dataSource={members} defaultTargetKeys={["周晴"]} />',t.jsx(r,{disabled:!0,titleTexts:["待选","已选"],listStyle:{width:"clamp(110px, calc((100cqw - 68px) / 2), 212px)"},defaultTargetKeys:["周晴"],dataSource:["林宁","陈晨","周晴","王凡"].map(e=>({key:e,value:e}))})]]}]};export{p as default};
