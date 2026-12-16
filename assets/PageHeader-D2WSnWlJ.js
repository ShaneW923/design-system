import{j as e,aR as a,M as t}from"./Story-D08SCmFM.js";function o(){return e.jsx(a,{title:"客户详情",subTitle:"C10001",backIcon:!0,onBack:()=>t.info("返回客户列表")})}const r=`import { PageHeader, Message } from '@ds/react-arco';

export default function Example() {
  return (
    <PageHeader
      title="客户详情"
      subTitle="C10001"
      backIcon
      onBack={() => Message.info('返回客户列表')}
    />
  );
}
`,n={name:"PageHeader",source:"import { PageHeader, Message } from '@ds/react-arco';",sample:'<PageHeader title="客户详情" subTitle="C10001" backIcon onBack={()=>Message.info("返回客户列表")} />',preview:e.jsx(o,{}),code:r,note:"详情标题旁同时提供返回箭头和事件。"};export{n as default};
