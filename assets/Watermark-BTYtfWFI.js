import{j as t}from"./Story-DSuaXLQp.js";import{W as n}from"./watermark-TUD8M5EJ.js";function r({multiple:e=!1}){return t.jsx(n,{style:{width:"100%",maxWidth:560},content:e?["内部资料","林宁"]:"内部资料",gap:[48,48],fontStyle:{color:"rgba(134, 144, 156, 0.35)"},children:t.jsxs("div",{style:{padding:16,minHeight:220},children:[t.jsx("h3",{children:"季度经营报告"}),t.jsx("p",{children:"本季度完成 128 笔订单，新增客户 24 家。"}),t.jsx("p",{children:"上海仓完成 76 笔，杭州仓完成 52 笔。"})]})})}const a=`import { Watermark } from '@ds/react-arco';

export default function Example({ multiple = false }: { multiple?: boolean }) {
  return (
    <Watermark
      style={{ width: '100%', maxWidth: 560 }}
      content={multiple ? ['内部资料', '林宁'] : '内部资料'}
      gap={[48, 48]}
      fontStyle={{ color: 'rgba(134, 144, 156, 0.35)' }}
    >
      <div style={{ padding: 16, minHeight: 220 }}>
        <h3>季度经营报告</h3>
        <p>本季度完成 128 笔订单，新增客户 24 家。</p>
        <p>上海仓完成 76 笔，杭州仓完成 52 笔。</p>
      </div>
    </Watermark>
  );
}
`,m={name:"Watermark",source:"import { Watermark } from '@ds/react-arco';",sample:'<Watermark content="内部资料" gap={[48,48]} fontStyle={{color:"rgba(134,144,156,.35)"}}><div style={{minHeight:220}}>季度经营报告</div></Watermark>',preview:t.jsx(r,{}),code:a,note:"在报告区域持续显示资料归属。",groups:[{minWidth:278,prop:"content",title:"水印内容",items:[!1,!0].map(e=>[e?"多行文字":"单行文字",`<Watermark content={${e?'["内部资料", "林宁"]':'"内部资料"'}} gap={[48,48]} fontStyle={fontStyle}>{report}</Watermark>`,t.jsx(r,{multiple:e})])}]};export{m as default};
