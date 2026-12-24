import{j as e}from"./Story-DSuaXLQp.js";import{E as o}from"./Affix-Duz-XJKy.js";import"./index-CdnVtSz0.js";const r=`import { Affix, Button, Message } from '@ds/react-arco';
import { useEffect, useRef } from 'react';
export default function Example({
  bottom = false,
  startScrolled = false,
}: {
  bottom?: boolean;
  startScrolled?: boolean;
}) {
  const scroller = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (startScrolled && scroller.current) scroller.current.scrollTop = 160;
  }, [startScrolled]);
  const save = (
    <Affix
      target={() => scroller.current}
      targetContainer={() => window}
      {...(bottom ? { offsetBottom: 0 } : { offsetTop: 0 })}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: 'var(--ds-color-background-primary)',
          padding: '8px 12px',
          [bottom ? 'borderTop' : 'borderBottom']: '1px solid var(--ds-color-border-weak)',
        }}
      >
        <strong>项目设置</strong>
        <Button type="primary" onClick={() => Message.success('设置已保存')}>
          保存
        </Button>
      </div>
    </Affix>
  );
  return (
    <div
      ref={scroller}
      role="region"
      aria-label="项目设置滚动区"
      tabIndex={0}
      style={{
        height: 240,
        overflow: 'auto',
        width: '100%',
        overscrollBehavior: 'contain',
        clipPath: 'inset(0)',
      }}
    >
      <p>向下滚动查看固定操作</p>
      {!bottom && save}
      <div
        style={{
          height: 640,
          marginTop: 12,
          padding: 12,
          background: 'var(--ds-color-fill-secondary)',
        }}
      >
        {['项目名称', '项目负责人', '成员权限', '通知方式', '资料归档', '交付安排'].map(
          (label, i) => (
            <div key={label} style={{ minHeight: 100 }}>
              <strong>{label}</strong>
              <p>{['客户管理', '林宁', '团队可见', '每周摘要', '自动归档', '12 月 28 日'][i]}</p>
            </div>
          ),
        )}
      </div>
      {bottom && save}
    </div>
  );
}
`,i={name:"Affix",source:"import { Affix, Button, Message } from '@ds/react-arco';",sample:"<Affix target={()=>scroller.current}><Button>保存</Button></Affix>",preview:e.jsx(o,{}),code:r,note:"仅在当前滚动区固定保存操作。",groups:[{minWidth:280,interactive:!0,prop:"offsetTop、offsetBottom",title:"固定位置",items:[!1,!0].map(t=>[t?"底部固定":"顶部固定",`<Affix target={()=>scroller.current} targetContainer={()=>window} ${t?"offsetBottom":"offsetTop"}={0}><div style={bar}><strong>项目设置</strong><Button type="primary" onClick={save}>保存</Button></div></Affix>`,e.jsx(o,{bottom:t,startScrolled:!0})])}]};export{i as default};
