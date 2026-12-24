import{j as t,aO as r}from"./Story-DSuaXLQp.js";import{C as o}from"./index-N1Pmad4E.js";function l(){return t.jsx(o,{showArrow:"always",style:{width:"100%",maxWidth:600,aspectRatio:"8 / 5",height:"auto"},children:r.map(({name:e,src:a,alt:s})=>t.jsx("img",{style:{width:"100%",height:"100%",objectFit:"cover"},alt:s,src:a},e))})}const c=`import { Carousel } from '@ds/react-arco';
import { landscapes } from '../../../../playground/src/utils/landscapes';
export default function Example() {
  return (
    <Carousel
      showArrow="always"
      style={{ width: '100%', maxWidth: 600, aspectRatio: '8 / 5', height: 'auto' }}
    >
      {landscapes.map(({ name, src, alt }) => (
        <img
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          key={name}
          alt={alt}
          src={src}
        />
      ))}
    </Carousel>
  );
}
`,i=r.map(({name:e,src:a,alt:s})=>t.jsx("img",{style:{width:"100%",height:"100%",objectFit:"cover"},alt:s,src:a},e)),n={name:"Carousel",source:"import { Carousel } from '@ds/react-arco';",sample:'<Carousel showArrow="always" style={{width:"100%",maxWidth:600,aspectRatio:"8/5",height:"auto"}}>{slides}</Carousel>',preview:t.jsx(l,{}),code:c,note:"用左右箭头切换雪山、海湾和丘陵三张风景图。",groups:[{minWidth:275,interactive:!0,prop:"indicatorType",title:"指示器",items:[["圆点",`<Carousel indicatorType="dot" style={{ width: "100%", aspectRatio: "8 / 5", height: "auto" }}>
  {slides}
</Carousel>`,t.jsx(o,{indicatorType:"dot",style:{width:"100%",aspectRatio:"8 / 5",height:"auto"},children:i})],["线条",`<Carousel indicatorType="line" style={{ width: "100%", aspectRatio: "8 / 5", height: "auto" }}>
  {slides}
</Carousel>`,t.jsx(o,{indicatorType:"line",style:{width:"100%",aspectRatio:"8 / 5",height:"auto"},children:i})]]}]};export{n as default};
