import{j as t}from"./Story-BymA7jlQ.js";import{W as a}from"./watermark-BMn_Czy4.js";function e({multiple:r=!1}){return t.jsx(a,{style:{width:"100%",maxWidth:560},content:r?["内部资料","林宁"]:"内部资料",gap:[48,48],fontStyle:{color:"rgba(134, 144, 156, 0.35)"},children:t.jsxs("div",{style:{padding:16,minHeight:220},children:[t.jsx("h3",{children:"季度经营报告"}),t.jsx("p",{children:"本季度完成 128 笔订单，新增客户 24 家。"}),t.jsx("p",{children:"上海仓完成 76 笔，杭州仓完成 52 笔。"})]})})}const n=`import { Watermark } from '@ds/react-arco';

export default function Example() {
  return (
    <Watermark content="内部资料" gap={[48, 48]}>
      <div style={{ padding: 16, minHeight: 220 }}>季度经营报告</div>
    </Watermark>
  );
}
`,s={name:"Watermark",source:"import { Watermark } from '@ds/react-arco';",preview:t.jsx(e,{}),code:n,note:"在报告区域持续显示资料归属。",skip:["文本水印","多行水印"],groups:[{minWidth:278,prop:"content",title:"水印内容",items:[!1,!0].map(r=>[r?"多行文字":"单行文字",`<Watermark content={${r?'["内部资料", "林宁"]':'"内部资料"'}} gap={[48,48]} fontStyle={fontStyle}>{report}</Watermark>`,t.jsx(e,{multiple:r})])}]};export{s as default};
