import{r as s,j as e,Y as m,a3 as c,ac as l}from"./Story-qSltfjsK.js";import{ScenePage as d}from"./ScenePage-DhLaKE0P.js";import{F as u,V as p}from"./TableExamples-DvuXDlGQ.js";import"./props-PI5dLeEb.js";import"./Article-DcA0LUAq.js";import"./document-B5AMh8lQ.js";import"./button-C8aN2o_-.js";import"./Probe-BlgRnanE.js";import"./DocPage-CM7g6hoX.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Fold-BRqWB6PB.js";import"./Guide-BSCFpfbu.js";import"./Properties-CVDrCsNt.js";const h=[{name:"协作平台",mine:!0},{name:"订单中心",mine:!1}];function x(){const[n,i]=s.useState(""),[r,o]=s.useState(!1),a=h.filter(t=>t.name.includes(n)&&(!r||t.mine));return e.jsxs(e.Fragment,{children:[e.jsx(m,{keyword:n,onSearch:i,count:Number(r),panel:e.jsx(c,{checked:r,onChange:o,children:"我负责的"})}),e.jsx("div",{children:a.map(t=>t.name).join("、")||"没有符合条件的项目"})]})}const f=`import { QuickFilterBar } from '@ds/business';
import { Checkbox } from '@ds/react-arco';
import { useState } from 'react';
const rows = [
  { name: '协作平台', mine: true },
  { name: '订单中心', mine: false },
];
export default function Example() {
  const [keyword, search] = useState('');
  const [mine, toggle] = useState(false);
  const visible = rows.filter(
    (r) => r.name.includes(keyword) && (!mine || r.mine),
  );
  return (
    <>
      <QuickFilterBar
        keyword={keyword}
        onSearch={search}
        count={Number(mine)}
        panel={
          <Checkbox checked={mine} onChange={toggle}>
            我负责的
          </Checkbox>
        }
      />
      <div>
        {visible.map((r) => r.name).join('、') ||
          '没有符合条件的项目'}
      </div>
    </>
  );
}
`;function k(){const[n,i]=s.useState("all");return e.jsx(l,{items:[{key:"all",label:"全部"},{key:"mine",label:"我负责的"}],value:n,onChange:i})}const b={title:"快捷筛选 QuickFilterBar",parts:["QuickFilterBar","QuickViews"],scenes:[{name:"树形表格",note:"在任务树上方，先缩小范围再展开层级，避免逐层查找。",id:"业务组件-表格-树形表格--default",find:"div:has(>div>.arco-input-group-wrapper):has(>button)",link:"/pattern/tree-table",width:1360}],hero:e.jsx("div",{className:"site-business-demo",children:e.jsx(x,{})}),code:f,anatomy:[{find:".arco-btn",name:"条件入口",need:"可选",note:"显示当前条件数"},{find:".arco-input-inner-wrapper",name:"搜索",need:"可选",note:"按关键词缩小结果"}],states:[{title:"带条件筛选",note:"条件面板与关键词并排，已选数跟着条件变化。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(u,{})})},{title:"切换范围",note:"切换全部和我负责的两个范围。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(k,{})})},{title:"范围较多",note:"放不下的范围收进「更多」。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(p,{})})}],fit:["切换常用范围","关键词配合少量条件"],unfit:["组合条件很多，用查询列表","按时间联动多图，用筛选栏"],rules:[["快捷条件改变后直接查询","减少重复确认"],["入口显示已用条件数","收起后仍知道有筛选"],["常用范围保留在外面","切换时不用反复展开"]]};function P(){return e.jsx(d,{guide:b})}export{P as Page};
