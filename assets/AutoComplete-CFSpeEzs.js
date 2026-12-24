import{j as t}from"./Story-DSuaXLQp.js";import{A as o}from"./index-CLvLh5tu.js";function a(){return t.jsx(o,{style:{width:"100%",maxWidth:300},placeholder:"输入或选择城市",data:["北京","上海","杭州"]})}const l=`import { AutoComplete } from '@ds/react-arco';

export default function Example() {
  return (
    <AutoComplete
      style={{ width: '100%', maxWidth: 300 }}
      placeholder="输入或选择城市"
      data={['北京', '上海', '杭州']}
    />
  );
}
`,m={name:"AutoComplete",source:"import { AutoComplete } from '@ds/react-arco';",sample:'<AutoComplete style={{width:"100%",maxWidth:300}} placeholder="输入或选择城市" data={["北京","上海","杭州"]} />',preview:t.jsx(a,{}),code:l,note:"输入城市时允许保留候选外的文字。",groups:[{interactive:!0,minWidth:232,prop:"disabled",title:"状态",items:[!1,!0].map(e=>[e?"禁用":"可用",`<AutoComplete disabled={${e}} allowClear defaultValue="上海" data={["北京","上海","杭州"]} placeholder="输入或选择城市" />`,t.jsx(o,{disabled:e,allowClear:!0,defaultValue:"上海",data:["北京","上海","杭州"],placeholder:"输入或选择城市"})])}]};export{m as default};
