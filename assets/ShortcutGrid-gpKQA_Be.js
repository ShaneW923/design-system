import{r as o,j as e}from"./Story-BymA7jlQ.js";import{ScenePage as a}from"./ScenePage-DuDLJHcD.js";import{S as d}from"./ShortcutGrid-CUHqA_cR.js";import"./props-DeTBMa4e.js";import"./Article-CwMEcFAh.js";import"./document-xXZT4U1X.js";import"./button-BITHnOEL.js";import"./Probe-_bh6GtAM.js";import"./DocPage-_tAZtUkF.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Guide-Bn2ZVd09.js";import"./confirm-VQ7HDEvE.js";import"./OverflowTip-CNHx2Lmb.js";import"./index-C5FwdY8w.js";function n({readOnly:t=!1,count:s=2}){const[r,i]=o.useState(["1","2","3","4"].slice(0,s));return e.jsx(d,{items:[{id:"1",name:"项目",href:"#/pattern/basic-table"},{id:"2",name:"成员",href:"#/pattern/system-settings"},{id:"3",name:"审批",href:"#/pattern/approval"},{id:"4",name:"日程",href:"#/pattern/personal-workbench"}],selected:r,onChange:t?void 0:i})}const m=`import { ShortcutGrid } from '@ds/business';
import { useState } from 'react';
export default function Example({
  readOnly = false,
  count = 2,
}: {
  readOnly?: boolean;
  count?: number;
}) {
  const [ids, setIds] = useState(
    ['1', '2', '3', '4'].slice(0, count),
  );
  return (
    <ShortcutGrid
      items={[
        {
          id: '1',
          name: '项目',
          href: '#/pattern/basic-table',
        },
        {
          id: '2',
          name: '成员',
          href: '#/pattern/system-settings',
        },
        { id: '3', name: '审批', href: '#/pattern/approval' },
        {
          id: '4',
          name: '日程',
          href: '#/pattern/personal-workbench',
        },
      ]}
      selected={ids}
      onChange={readOnly ? undefined : setIds}
    />
  );
}
`,p={title:"快捷入口 ShortcutGrid",parts:["ShortcutGrid"],scenes:[{name:"个人工作台",note:"把常用页面放在日程附近，处理任务时可以直接跳转。",id:"业务组件-工作台--personal-page",find:".ds-wb-shortcuts",link:"/pattern/personal-workbench",width:1360}],hero:e.jsx("div",{className:"site-business-demo",children:e.jsx(n,{})}),code:m,anatomy:[{find:".ds-wb-edit-entry",name:"编辑入口",need:"可选",note:"调整常用页面和顺序"},{find:".ds-wb-icon-tile",name:"图标",need:"必有",note:"帮助扫视定位"},{find:".ds-wb-shortcut-name",name:"名称",need:"必有",note:"说明目标页面"}],states:[{title:"固定入口",note:"固定入口只用于跳转。",wide:!1,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(n,{readOnly:!0})})},{title:"入口较多",note:"多项入口共享排列方式。",wide:!1,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(n,{count:4})})}],fit:["少量高频入口","允许个人调整顺序"],unfit:["完整层级，用侧边导航","按名称找页面，用全局搜索"],rules:[["最多保留十二项","让常用入口一眼可见"],["排序兼顾键盘和拖动","无需依赖鼠标"],["名称指明目标页面","减少猜测图标的成本"]]};function E(){return e.jsx(a,{guide:p})}export{E as Page};
