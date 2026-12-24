import{j as t}from"./Story-DSuaXLQp.js";import{E as r}from"./BackTop-CPg3FzMn.js";import"./index-EGNzSSLa.js";const o=`import { BackTop, Button } from '@ds/react-arco';
import { useEffect, useRef } from 'react';
const records = [
  '创建项目',
  '邀请成员',
  '分配负责人',
  '确定交付日期',
  '上传合同',
  '提交审核',
  '审核通过',
  '创建任务',
  '分配任务',
  '补充需求',
  '上传设计稿',
  '发起评审',
  '确认修改',
  '提交验收',
  '验收通过',
  '归档项目',
];

export default function Example({ custom = false }: { custom?: boolean }) {
  const scroller = useRef<HTMLDivElement>(null);
  useEffect(() => {
    // 先滚下去一段，直接看到按钮
    if (scroller.current) scroller.current.scrollTop = 180;
  }, []);
  return (
    <div style={{ position: 'relative', width: '100%' }}>
      <div
        ref={scroller}
        role="region"
        aria-label="项目操作记录"
        tabIndex={0}
        style={{ height: 240, overflow: 'auto', width: '100%', overscrollBehavior: 'contain' }}
      >
        <div style={{ paddingInline: 12 }}>
          {records.map((record, i) => (
            <p key={i} style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
              <span
                style={{ color: 'var(--ds-color-text-medium)', fontVariantNumeric: 'tabular-nums' }}
              >
                {String(i + 1).padStart(2, '0')}
              </span>
              {record}
            </p>
          ))}
        </div>
      </div>
      <BackTop
        target={() => scroller.current!}
        visibleHeight={100}
        style={{ position: 'absolute', right: 18, bottom: 18 }}
      >
        {custom ? (
          <Button size="small" type="primary">
            回到首条
          </Button>
        ) : undefined}
      </BackTop>
    </div>
  );
}
`,l={name:"BackTop",source:"import { BackTop, Button } from '@ds/react-arco';",sample:"<BackTop target={()=>scroller.current!} visibleHeight={100} />",preview:t.jsx(r,{}),code:o,note:"滚动一百像素后在容器内显示返回入口。",groups:[{minWidth:272,interactive:!0,prop:"children",title:"返回入口",items:[!1,!0].map(e=>[e?"文字按钮":"默认图标",`<BackTop target={()=>scroller.current!} visibleHeight={100} style={{position:"absolute",right:18,bottom:18}}${e?'><Button size="small" type="primary">回到首条</Button></BackTop>':" />"}`,t.jsx(r,{custom:e})])}]};export{l as default};
