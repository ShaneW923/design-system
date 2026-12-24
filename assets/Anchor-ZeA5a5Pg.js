import{j as t}from"./Story-DSuaXLQp.js";import{E as e}from"./Anchor-tv1u_U7_.js";import"./anchor-DNCdvZTZ.js";import"./index-CdnVtSz0.js";const o=`import { Anchor } from '@ds/react-arco';
import { useId, useState } from 'react';
export default function Example({
  horizontal = false,
  lineless = false,
}: {
  horizontal?: boolean;
  lineless?: boolean;
}) {
  const id = 'part' + useId().replace(/:/g, '');
  const [host, setHost] = useState<HTMLDivElement | null>(null);
  const titles = ['基本信息', '联系人', '附件'];
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: horizontal ? 'column' : 'row',
        gap: 12,
        width: '100%',
      }}
    >
      {host && (
        <Anchor
          direction={horizontal ? 'horizontal' : 'vertical'}
          lineless={lineless}
          affix={false}
          hash={false}
          scrollContainer={host}
        >
          {titles.map((title, i) => (
            <Anchor.Link key={title} href={'#' + id + i} title={title} />
          ))}
        </Anchor>
      )}
      <div
        ref={setHost}
        style={{ height: 224, overflow: 'auto', width: '100%', overscrollBehavior: 'contain' }}
      >
        {titles.map((title, i) => (
          <div key={title} id={id + i} style={{ minHeight: 236 }}>
            <strong>{title}</strong>
            <p>{['星河科技', '林宁', '服务合同.pdf'][i]}</p>
            <p>{['已签约', '产品中心', 'PDF · 1.6 MB'][i]}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
`,a={name:"Anchor",source:"import { Anchor } from '@ds/react-arco';",sample:'<Anchor affix={false} hash={false} scrollContainer={host}><Anchor.Link href="#base" title="基本信息" /></Anchor>',preview:t.jsx(e,{}),code:o,note:"点击分组名称只滚动右侧内容。",groups:[{interactive:!0,minWidth:286,prop:"direction",title:"方向",items:["vertical","horizontal"].map(n=>[n==="vertical"?"垂直":"水平",`<Anchor direction="${n}" affix={false} hash={false} scrollContainer={host}>
  <Anchor.Link href="#base" title="基本信息" />
  <Anchor.Link href="#contact" title="联系人" />
  <Anchor.Link href="#files" title="附件" />
</Anchor>`,t.jsx(e,{horizontal:n==="horizontal"})])}]};export{a as default};
