import{j as e,aQ as t}from"./Story-DSuaXLQp.js";function a(){return e.jsx(t,{defaultValue:["采购","销售"],placeholder:"输入关键词后回车",style:{width:"100%",maxWidth:350}})}const l=`import { InputTag } from '@ds/react-arco';

export default function Example() {
  return (
    <InputTag
      defaultValue={['采购', '销售']}
      placeholder="输入关键词后回车"
      style={{ width: '100%', maxWidth: 350 }}
    />
  );
}
`,s={name:"InputTag",source:"import { InputTag } from '@ds/react-arco';",sample:'<InputTag defaultValue={["采购","销售"]} placeholder="输入关键词后回车" style={{width:"100%",maxWidth:350}} />',preview:e.jsx(a,{}),code:l,note:"回车添加关键词，逐项移除。",groups:[{interactive:!0,prop:"size",title:"尺寸",items:[["迷你",'<InputTag size="mini" style={{width:132}} defaultValue={["销售"]} />',e.jsx(t,{size:"mini",style:{width:132},defaultValue:["销售"]})],["小号",'<InputTag size="small" style={{width:132}} defaultValue={["销售"]} />',e.jsx(t,{size:"small",style:{width:132},defaultValue:["销售"]})],["默认",'<InputTag size="default" style={{width:132}} defaultValue={["销售"]} />',e.jsx(t,{size:"default",style:{width:132},defaultValue:["销售"]})],["大号",'<InputTag size="large" style={{width:132}} defaultValue={["销售"]} />',e.jsx(t,{size:"large",style:{width:132},defaultValue:["销售"]})]]}]};export{s as default};
