import{j as t}from"./Story-qSltfjsK.js";import{O as e}from"./OpenExample-BkfkVpSh.js";import{ScenePage as i}from"./ScenePage-DhLaKE0P.js";import{S as o}from"./SettingsExamples-BsU6iaVF.js";import n from"./SettingsLayout-BG811p4L.js";import"./Stage-CFMHNntL.js";import"./props-PI5dLeEb.js";import"./Article-DcA0LUAq.js";import"./document-B5AMh8lQ.js";import"./button-C8aN2o_-.js";import"./Probe-BlgRnanE.js";import"./DocPage-CM7g6hoX.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Fold-BRqWB6PB.js";import"./Guide-BSCFpfbu.js";import"./Properties-CVDrCsNt.js";import"./SettingsLayout-BBe_rheK.js";import"./AppShell-TQkwlDXt.js";import"./ShellBadge-CIvcdjOJ.js";import"./OverflowTip-B4_zMOve.js";import"./nav-DaFkw2Zu.js";import"./index-CcLKug2y.js";import"./TopBar-CKhH0xAU.js";import"./GlobalSearch-DlurmUe9.js";import"./index-Cvr5yPbp.js";import"./SystemSettingsPage-D9IksqjT.js";import"./ResultPage-Bz3-8m8-.js";import"./index-C1d3HEz9.js";import"./index-Bnekka9O.js";import"./index-DGU3Yuik.js";import"./index-D0gvyCrF.js";import"./useFormActions-W0bL8G5G.js";import"./upload-0a5IYZlw.js";import"./index-BzB7Frsr.js";import"./index-CwKRJWbt.js";import"./index-BC7YAUZT.js";import"./index-DC5Py58K.js";import"./image-preview-group-BIirOcx7.js";import"./index-CPp0iz_L.js";import"./StickyFooter-BKvrss30.js";import"./index-ClEF2ZVl.js";const r=`import { SettingsLayout } from '@ds/business';
import { useState } from 'react';

export default function Example({ appearance = false }) {
  const [key, setKey] = useState(
    appearance ? 'theme' : 'account',
  );
  return (
    <SettingsLayout
      items={[
        { key: 'account', label: '账号' },
        { key: 'theme', label: '外观' },
      ]}
      activeKey={key}
      onChange={setKey}
    >
      {key === 'account' ? '账号资料' : '显示偏好'}
    </SettingsLayout>
  );
}
`,m={title:"设置布局 SettingsLayout",parts:["SettingsLayout"],scenes:[{name:"个人设置",note:"左侧选择设置分类，右侧只展示当前内容，减少在长页面里查找。",id:"业务组件-设置--personal-page",find:".ds-settings-layout",link:"/pattern/personal-settings",width:1360}],hero:t.jsx("div",{className:"site-business-demo",children:t.jsx(e,{name:"SettingsLayout"})}),code:r,anatomy:[{find:".ds-settings-nav",name:"分类导航",need:"自动",note:"宽屏显示在左侧"},{find:".ds-settings-content",name:"内容区",need:"必有",note:"跟随当前分类切换"}],states:[{title:"导航分组",note:"比较导航分组与内容层级。",wide:!0,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(o,{})})},{title:"指定初始分类",note:"直接从外观分类开始设置。",wide:!0,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(n,{appearance:!0})})}],fit:["个人偏好按主题组织","团队配置包含独立模块"],unfit:["单个选项，用设置项","跨产品导航，用整体外壳"],rules:[["宽屏导航宽 200 像素","保持分类可读"],["内容最宽 880 像素","避免表单过宽"],["屏幕宽度小于 768 像素时改用顶部选择","为输入区域留出宽度"]]};function X(){return t.jsx(i,{guide:m})}export{X as Page};
