import{j as t}from"./Story-BExv71Oe.js";import{O as e}from"./OpenExample-00r9y3bD.js";import{ScenePage as i}from"./ScenePage-WO_16eDY.js";import{S as o}from"./SettingsExamples-fmycuHQR.js";import n from"./SettingsLayout-ByBF7lwU.js";import"./Stage-CxTRMNMo.js";import"./props-DeTBMa4e.js";import"./Article-JelCrgqs.js";import"./document-lwFbIF42.js";import"./button-Cq1_jFoO.js";import"./Probe-DMr1nGbp.js";import"./DocPage-Bewg8pOg.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Guide-gl2AR4Kr.js";import"./ModalForm-DJNvZTLz.js";import"./scrollFormError-DKvwp6M_.js";import"./EditableTable-C8vY18HK.js";import"./SettingsLayout-QKPX57Yc.js";import"./confirm-DFr4QxH6.js";import"./AppShell-CA6xXI1t.js";import"./ShellBadge-C1GCSRZj.js";import"./OverflowTip-GNXh_4p5.js";import"./nav-DaFkw2Zu.js";import"./index-BTDW_HMa.js";import"./TopBar-D2BQT6xM.js";import"./GlobalSearch-sdaaf3ED.js";import"./index-D9XNCniY.js";import"./SystemSettingsPage-CVemYZ3f.js";import"./ResultPage-CszJ2qtY.js";import"./index-CkFQyNnq.js";import"./index-tw96ehRc.js";import"./index-CCR2lYij.js";import"./index-BY5__r84.js";import"./useFormActions-DL602QHG.js";import"./upload-LIVeR_f0.js";import"./index-DQNcKsXQ.js";import"./index-BecTV03w.js";import"./index-CUmw-3yV.js";import"./index-BubWKDFx.js";import"./index-CV3heboA.js";import"./image-preview-group-DqwgRMRi.js";import"./index-C2Uprp_t.js";import"./StickyFooter-B4DeTKlo.js";import"./index-BjWgG6yg.js";const r=`import { SettingsLayout } from '@ds/business';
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
`,m={title:"设置布局 SettingsLayout",parts:["SettingsLayout"],scenes:[{name:"个人设置",note:"左侧选择设置分类，右侧只展示当前内容，减少在长页面里查找。",id:"业务组件-设置--personal-page",find:".ds-settings-layout",link:"/pattern/personal-settings",width:1360}],hero:t.jsx("div",{className:"site-business-demo",children:t.jsx(e,{name:"SettingsLayout"})}),code:r,anatomy:[{find:".ds-settings-nav",name:"分类导航",need:"自动",note:"宽屏显示在左侧"},{find:".ds-settings-content",name:"内容区",need:"必有",note:"跟随当前分类切换"}],states:[{title:"导航分组",note:"比较导航分组与内容层级。",wide:!0,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(o,{})})},{title:"指定初始分类",note:"直接从外观分类开始设置。",wide:!0,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(n,{appearance:!0})})}],fit:["个人偏好按主题组织","团队配置包含独立模块"],unfit:["单个选项，用设置项","跨产品导航，用整体外壳"],rules:[["宽屏导航宽 200 像素","保持分类可读"],["内容最宽 880 像素","避免表单过宽"],["屏幕宽度小于 768 像素时改用顶部选择","为输入区域留出宽度"]]};function _(){return t.jsx(i,{guide:m})}export{_ as Page};
