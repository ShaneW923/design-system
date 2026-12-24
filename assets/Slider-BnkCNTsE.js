import{j as e}from"./Story-DSuaXLQp.js";import{S as r}from"./index-BYPtanVF.js";import"./index.es-BS8qIsF-.js";function o(){return e.jsx(r,{style:{width:"100%",maxWidth:340},defaultValue:40})}const l=`import { Slider } from '@ds/react-arco';

export default function Example() {
  return <Slider style={{ width: '100%', maxWidth: 340 }} defaultValue={40} />;
}
`,m={name:"Slider",source:"import { Slider } from '@ds/react-arco';",sample:'<Slider style={{width:"100%",maxWidth:340}} defaultValue={40} />',preview:e.jsx(o,{}),code:l,note:"拖动调整预览比例。",groups:[{minWidth:230,interactive:!0,prop:"range",title:"取值",items:[!1,!0].map(t=>[t?"区间":"单值",`<Slider style={{width:"100%",boxSizing:"border-box"}}${t?" range":""} defaultValue={${t?"[30, 60]":"30"}} marks={{0:'0%', 50:'50%', 100:'100%'}} formatTooltip={n => n + '%'} />`,e.jsx("div",{style:{paddingBottom:18},children:e.jsx(r,{style:{width:"100%",boxSizing:"border-box"},range:t,defaultValue:t?[30,60]:30,marks:{0:"0%",50:"50%",100:"100%"},formatTooltip:i=>i+"%"})})])}]};export{m as default};
