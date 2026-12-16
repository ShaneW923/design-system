import{j as e}from"./Story-BkPn2XHg.js";import{C as l}from"./cascader-CzGcF3Tc.js";function s(){const a=[{label:"浙江",value:"zj",children:[{label:"杭州",value:"hz"},{label:"宁波",value:"nb"}]}];return e.jsx(l,{options:a,placeholder:"请选择省市",style:{width:220}})}const t=`import { Cascader } from '@ds/react-arco';

export default function Example() {
  const options = [
    {
      label: '浙江',
      value: 'zj',
      children: [
        { label: '杭州', value: 'hz' },
        { label: '宁波', value: 'nb' },
      ],
    },
  ];
  return <Cascader options={options} placeholder="请选择省市" style={{ width: 220 }} />;
}
`,d={name:"Cascader",source:"import { Cascader } from '@ds/react-arco';",sample:'<Cascader options={options} placeholder="请选择省市" style={{width:220}} />',preview:e.jsx(s,{}),code:t,note:"先选省份再选城市。",groups:[{prop:"size",title:"尺寸",items:[["迷你",'<Cascader size="mini" style={{width:132}} placeholder="省市" />',e.jsx(l,{size:"mini",style:{width:132},placeholder:"省市"})],["小号",'<Cascader size="small" style={{width:132}} placeholder="省市" />',e.jsx(l,{size:"small",style:{width:132},placeholder:"省市"})],["默认",'<Cascader size="default" style={{width:132}} placeholder="省市" />',e.jsx(l,{size:"default",style:{width:132},placeholder:"省市"})],["大号",'<Cascader size="large" style={{width:132}} placeholder="省市" />',e.jsx(l,{size:"large",style:{width:132},placeholder:"省市"})]]}]};export{d as default};
