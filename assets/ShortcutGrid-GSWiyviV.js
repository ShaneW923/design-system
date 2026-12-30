import{r as o,j as e}from"./Story-0KeztqQK.js";import{ScenePage as a}from"./ScenePage-OSU9KGrB.js";import{S as m}from"./ShortcutGrid-Dw-1s-ln.js";import"./props-BjgCgTxl.js";import"./Article-CIubhS2l.js";import"./DocSite-DVMOpB3F.js";import"./document-D87Poor3.js";import"./Copy-5lj3hepG.js";/* empty css               */import"./Probe-COY9AnFl.js";import"./DocPage-DJNgJnzv.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Fold-D4VMGyAy.js";import"./Guide-Duz-LDQy.js";/* empty css               */import"./Properties-BoZXd1sJ.js";import"./confirm-BBOQE3fL.js";import"./modal-230hj-fW.js";import"./Combination-BKglUx6I.js";import"./useOverflowHidden-DZWNeFmJ.js";import"./OverflowTip-E1boOJAE.js";import"./IconAction-DaeDoSEz.js";import"./index-NBUwBGqp.js";import"./index-CzhI0Dw3.js";function t({readOnly:n=!1,count:r=2}){const[i,s]=o.useState(["1","2","3","4"].slice(0,r));return e.jsx(m,{items:[{id:"1",name:"项目",href:"#/pattern/basic-table"},{id:"2",name:"成员",href:"#/pattern/system-settings"},{id:"3",name:"审批",href:"#/pattern/approval"},{id:"4",name:"日程",href:"#/pattern/personal-workbench"}],selected:i,onChange:n?void 0:s})}const d=`import { ShortcutGrid } from '@ds/business';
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
`,p={title:"快捷入口 ShortcutGrid",parts:["ShortcutGrid"],scenes:[{name:"个人工作台",note:"把常用页面放在日程附近，处理任务时可以直接跳转。",id:"业务组件-工作台--personal-page",find:".ds-wb-shortcuts",link:"/pattern/personal-workbench",width:1360}],hero:e.jsx("div",{className:"site-business-demo",children:e.jsx(t,{})}),code:d,anatomy:[{find:".ds-wb-edit-entry",name:"编辑入口",need:"可选",note:"调整常用页面和顺序"},{find:".ds-wb-icon-tile",name:"图标",need:"必有",note:"帮助扫视定位"},{find:".ds-wb-shortcut-name",name:"名称",need:"必有",note:"说明目标页面"}],states:[{title:"固定入口",note:"固定入口只用于跳转。",wide:!1,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(t,{readOnly:!0})})},{title:"入口较多",note:"多项入口共享排列方式。",wide:!1,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(t,{count:4})})}],fit:["少量高频入口","允许个人调整顺序"],unfit:["完整层级，用侧边导航","按名称找页面，用全局搜索"],rules:[["最多保留十二项","让常用入口一眼可见"],["排序兼顾键盘和拖动","无需依赖鼠标"],["名称指明目标页面","减少猜测图标的成本"]]};function B(){return e.jsx(a,{guide:p})}export{B as Page};
