import{j as t}from"./Story-BymA7jlQ.js";import{O as e}from"./OpenExample-DIOPeyQx.js";import{ScenePage as i}from"./ScenePage-DuDLJHcD.js";import{S as o}from"./SettingsExamples-D4KiLHfj.js";import n from"./SettingsLayout-DLm6LX2c.js";import"./Stage-CGjdGEbN.js";import"./props-DeTBMa4e.js";import"./Article-CwMEcFAh.js";import"./document-xXZT4U1X.js";import"./button-BITHnOEL.js";import"./Probe-_bh6GtAM.js";import"./DocPage-_tAZtUkF.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Guide-Bn2ZVd09.js";import"./ModalForm-2xcu2mHR.js";import"./scrollFormError-DKvwp6M_.js";import"./EditableTable-B81dGRix.js";import"./SettingsLayout-SzI_sfFo.js";import"./confirm-VQ7HDEvE.js";import"./AppShell-CqFUV4AM.js";import"./ShellBadge-qWZvfirI.js";import"./OverflowTip-CNHx2Lmb.js";import"./nav-DaFkw2Zu.js";import"./index-C5FwdY8w.js";import"./TopBar-BDaC-Dpf.js";import"./GlobalSearch-BRYomm44.js";import"./index-DG9nREz_.js";import"./SystemSettingsPage-C4mT4x_i.js";import"./ResultPage-vfjkhwn0.js";import"./index-DE4WP9kt.js";import"./index-DRLCjbyz.js";import"./index-DW8UXbbT.js";import"./index-o7qwInP8.js";import"./useFormActions-C8sVVubW.js";import"./upload-CduUBEj_.js";import"./index-CULfPC37.js";import"./index-CjqOWHf5.js";import"./index-hhTQRXlR.js";import"./index-b7AlAV5_.js";import"./index-seh2CWrK.js";import"./image-preview-group-D-p0eyYh.js";import"./index-BsllwzAj.js";import"./StickyFooter-BF5jVMe6.js";import"./index-R_FFdCyD.js";const r=`import { SettingsLayout } from '@ds/business';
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
