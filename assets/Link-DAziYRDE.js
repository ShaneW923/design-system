import{j as n,af as i}from"./Story-D08SCmFM.js";function r(){return n.jsx(i,{children:"查看项目"})}const e=`import { Link } from '@ds/react-arco';

export default function Example() {
  return <Link>查看项目</Link>;
}
`,s={name:"Link",source:"import { Link } from '@ds/react-arco';",sample:"<Link>查看项目</Link>",preview:n.jsx(r,{}),code:e,note:"跳转到具体页面，文字说明会看到什么。",groups:[{prop:"status",title:"语义",items:[["默认","<Link>查看详情</Link>",n.jsx(i,{children:"查看详情"})],["警告",'<Link status="warning">查看详情</Link>',n.jsx(i,{status:"warning",children:"查看详情"})],["危险",'<Link status="error">查看详情</Link>',n.jsx(i,{status:"error",children:"查看详情"})]]},{prop:"disabled",title:"状态",items:[["可用","<Link>项目详情</Link>",n.jsx(i,{children:"项目详情"})],["禁用","<Link disabled>项目详情</Link>",n.jsx(i,{disabled:!0,children:"项目详情"})]]}]};export{s as default};
