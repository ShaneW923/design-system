import{j as e,b2 as a}from"./Story-D08SCmFM.js";import{C as s}from"./index-Bjqr91kF.js";function n(){const t=["planning","documents","collaboration"];return e.jsx(s,{style:{width:260,height:162},children:t.map(o=>e.jsx("img",{alt:o,src:a(o)},o))})}const r=`import { Carousel } from '@ds/react-arco';
import { demoImage } from '../../../../playground/src/utils/demoImages';
export default function Example() {
  const images = ['planning', 'documents', 'collaboration'];
  return (
    <Carousel style={{ width: 260, height: 162 }}>
      {images.map((name) => (
        <img key={name} alt={name} src={demoImage(name)} />
      ))}
    </Carousel>
  );
}
`,i=["planning","documents"].map(t=>e.jsx("img",{alt:"",src:a(t)},t)),d={name:"Carousel",source:"import { Carousel } from '@ds/react-arco';",sample:"<Carousel style={{width:260,height:162}}>{slides}</Carousel>",preview:e.jsx(n,{}),code:r,note:"用左右箭头切换三张项目封面。",groups:[{prop:"indicatorType",title:"指示器",items:[["圆点",'<Carousel indicatorType="dot" style={{width:154,height:96}}>{slides}</Carousel>',e.jsx(s,{indicatorType:"dot",style:{width:154,height:96},children:i})],["线条",'<Carousel indicatorType="line" style={{width:154,height:96}}>{slides}</Carousel>',e.jsx(s,{indicatorType:"line",style:{width:154,height:96},children:i})]]}]};export{d as default};
