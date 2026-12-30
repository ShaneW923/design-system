import{j as e}from"./Story-0KeztqQK.js";import{C as l}from"./cascader-DZl8FM-v.js";import"./isEqualWith-Do_JQrVS.js";import"./index-Bup1azeT.js";const a=[{label:"浙江",value:"zj",children:[{label:"杭州",value:"hz"},{label:"宁波",value:"nb"}]},{label:"广东",value:"gd",children:[{label:"深圳",value:"sz"},{label:"广州",value:"gz"}]}];function t(){return e.jsx(l,{options:a,placeholder:"请选择省市",style:{width:"100%",maxWidth:300}})}const s=`import { Cascader } from '@ds/react-arco';

export const options = [
  {
    label: '浙江',
    value: 'zj',
    children: [
      { label: '杭州', value: 'hz' },
      { label: '宁波', value: 'nb' },
    ],
  },
  {
    label: '广东',
    value: 'gd',
    children: [
      { label: '深圳', value: 'sz' },
      { label: '广州', value: 'gz' },
    ],
  },
];

export default function Example() {
  return (
    <Cascader options={options} placeholder="请选择省市" style={{ width: '100%', maxWidth: 300 }} />
  );
}
`,p={name:"Cascader",source:"import { Cascader } from '@ds/react-arco';",preview:e.jsx(t,{}),code:s,note:"先选省份再选城市。",skip:["省市区"],groups:[{interactive:!0,prop:"size",title:"尺寸",items:[["迷你",'<Cascader options={options} size="mini" style={{width:132}} placeholder="省市" />',e.jsx(l,{options:a,size:"mini",style:{width:132},placeholder:"省市"})],["小号",'<Cascader options={options} size="small" style={{width:132}} placeholder="省市" />',e.jsx(l,{options:a,size:"small",style:{width:132},placeholder:"省市"})],["默认",'<Cascader options={options} size="default" style={{width:132}} placeholder="省市" />',e.jsx(l,{options:a,size:"default",style:{width:132},placeholder:"省市"})],["大号",'<Cascader options={options} size="large" style={{width:132}} placeholder="省市" />',e.jsx(l,{options:a,size:"large",style:{width:132},placeholder:"省市"})]]}]};export{p as default};
