import{j as t,W as r}from"./Story-0KeztqQK.js";import{C as s}from"./index-Boh_mUMn.js";import"./index-iUZr0R9i.js";function l(){return t.jsx(s,{showArrow:"always",style:{width:"100%",maxWidth:600,aspectRatio:"8 / 5",height:"auto"},children:r.map(({name:e,src:o,alt:i})=>t.jsx("img",{style:{width:"100%",height:"100%",objectFit:"cover"},alt:i,src:o},e))})}const c=`import { Carousel } from '@ds/react-arco';

export default function Example() {
  return (
    <Carousel style={{ width: 600, height: 375 }} indicatorType="dot" showArrow="hover">
      <img src="/images/cover-1.jpg" alt="第一张图片的说明" />
      <img src="/images/cover-2.jpg" alt="第二张图片的说明" />
    </Carousel>
  );
}
`,a=r.map(({name:e,src:o,alt:i})=>t.jsx("img",{style:{width:"100%",height:"100%",objectFit:"cover"},alt:i,src:o},e)),d={name:"Carousel",source:"import { Carousel } from '@ds/react-arco';",preview:t.jsx(l,{}),code:c,note:"用左右箭头切换雪山、海湾和丘陵三张风景图。",skip:["手动切换"],groups:[{minWidth:275,interactive:!0,prop:"indicatorType",title:"指示器",items:[["圆点",`<Carousel indicatorType="dot" style={{ width: "100%", aspectRatio: "8 / 5", height: "auto" }}>
  {slides}
</Carousel>`,t.jsx(s,{indicatorType:"dot",style:{width:"100%",aspectRatio:"8 / 5",height:"auto"},children:a})],["线条",`<Carousel indicatorType="line" style={{ width: "100%", aspectRatio: "8 / 5", height: "auto" }}>
  {slides}
</Carousel>`,t.jsx(s,{indicatorType:"line",style:{width:"100%",aspectRatio:"8 / 5",height:"auto"},children:a})]]}]};export{d as default};
