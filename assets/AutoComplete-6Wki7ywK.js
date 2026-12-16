import{j as e}from"./Story-BkPn2XHg.js";import{A as t}from"./index-u2-kiw6W.js";function o(){return e.jsx(t,{style:{width:220},placeholder:"输入或选择城市",data:["北京","上海","杭州"]})}const l=`import { AutoComplete } from '@ds/react-arco';

export default function Example() {
  return (
    <AutoComplete
      style={{ width: 220 }}
      placeholder="输入或选择城市"
      data={['北京', '上海', '杭州']}
    />
  );
}
`,a={name:"AutoComplete",source:"import { AutoComplete } from '@ds/react-arco';",sample:'<AutoComplete style={{width:220}} placeholder="输入或选择城市" data={["北京","上海","杭州"]} />',preview:e.jsx(o,{}),code:l,note:"输入城市时允许保留候选外的文字。",groups:[{prop:"disabled",title:"状态",items:[["可用",'<AutoComplete placeholder="城市" />',e.jsx(t,{placeholder:"城市"})],["禁用",'<AutoComplete disabled placeholder="城市" />',e.jsx(t,{disabled:!0,placeholder:"城市"})]]}]};export{a as default};
