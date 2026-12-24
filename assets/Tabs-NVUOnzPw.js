import{j as e,H as s,aK as p,aL as l}from"./Story-DSuaXLQp.js";function i({type:a="line"}){const t={padding:a==="line"?"0 12px 16px":"8px 12px 16px",minHeight:44,lineHeight:"22px",boxSizing:"content-box"};return e.jsxs(s,{type:a,style:{width:"100%",minHeight:120},children:[e.jsx(s.TabPane,{title:"概览",children:e.jsxs("div",{style:t,children:[e.jsx("strong",{children:"订单中心"}),e.jsx("div",{children:"待发货 12 笔"})]})},"1"),e.jsx(s.TabPane,{title:"成员",children:e.jsx("div",{style:{...t,display:"flex",alignItems:"center",gap:12,flexWrap:"wrap"},children:["林宁","陈晨"].map((n,r)=>e.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:6},children:[e.jsx(p,{size:24,children:e.jsx("img",{src:l[r+1],alt:""})}),n]},n))})},"2")]})}const x=`import { avatars } from '../../../../playground/src/utils/demoAvatars';
import { Avatar, Tabs } from '@ds/react-arco';

export default function Example({ type = 'line' }: { type?: 'line' | 'capsule' | 'card' }) {
  // 默认线条式标题比另外两种高 8px。让示例正文对齐，并为两行内容留出空间。
  const pane = {
    padding: type === 'line' ? '0 12px 16px' : '8px 12px 16px',
    minHeight: 44,
    lineHeight: '22px',
    boxSizing: 'content-box',
  } as const;
  return (
    <Tabs type={type} style={{ width: '100%', minHeight: 120 }}>
      <Tabs.TabPane key="1" title="概览">
        <div style={pane}>
          <strong>订单中心</strong>
          <div>待发货 12 笔</div>
        </div>
      </Tabs.TabPane>
      <Tabs.TabPane key="2" title="成员">
        <div style={{ ...pane, display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          {['林宁', '陈晨'].map((name, index) => (
            <span key={name} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Avatar size={24}>
                <img src={avatars[index + 1]} alt="" />
              </Avatar>
              {name}
            </span>
          ))}
        </div>
      </Tabs.TabPane>
    </Tabs>
  );
}
`,d={name:"Tabs",source:"import { Avatar, Tabs } from '@ds/react-arco';",sample:'<Tabs><Tabs.TabPane key="1" title="概览">项目概览</Tabs.TabPane></Tabs>',preview:e.jsx(i,{}),code:x,note:"在项目概览与成员之间切换。",groups:[{minWidth:214,interactive:!0,prop:"type",title:"类型",items:["line","capsule","card"].map((a,t)=>[["线条式","胶囊式","卡片式"][t],`<Tabs type="${a}">
  <Tabs.TabPane key="1" title="概览">{overview}</Tabs.TabPane>
  <Tabs.TabPane key="2" title="成员">{members}</Tabs.TabPane>
</Tabs>`,e.jsx(i,{type:a})])}]};export{d as default};
