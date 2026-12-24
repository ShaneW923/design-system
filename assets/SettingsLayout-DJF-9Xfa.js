import{j as t}from"./Story-DSuaXLQp.js";import{O as e}from"./OpenExample-DZYiS-U-.js";import{ScenePage as i}from"./ScenePage-Bv4fkPV4.js";import{S as o}from"./SettingsExamples-BPZ_qCQL.js";import n from"./SettingsLayout-BcY3AQub.js";import"./Stage-B-rznIWq.js";import"./props-DeTBMa4e.js";import"./Article-DO25C58e.js";import"./document-6KUBFwtr.js";import"./button-BgHMn4KV.js";import"./Probe-DsXWbGBu.js";import"./DocPage-C6xtFjEE.js";import"./follow-CnpPpc0A.js";import"./button-BrBf1PjM.js";import"./Properties-t2Qs4ATb.js";import"./ModalForm-DBIJSU6U.js";import"./scrollFormError-DKvwp6M_.js";import"./EditableTable-D_M3JU5U.js";import"./SettingsLayout-Dnln54CB.js";import"./AppShell-CQ91NGQa.js";import"./ShellBadge-CTV9F0oF.js";import"./OverflowTip-BU2K9Anq.js";import"./nav-DaFkw2Zu.js";import"./index-DzmlCXiB.js";import"./TopBar-DIiYcJQl.js";import"./GlobalSearch-ElVfnGdT.js";import"./index-BiG0EVB5.js";import"./SystemSettingsPage-BdImhBHW.js";import"./ResultPage-B8Dl6fXK.js";import"./index-8F8VavKg.js";import"./index-s34Q39AQ.js";import"./index-jc3K81CO.js";import"./index-DhTcYSqC.js";import"./useFormActions-ByrNpEER.js";import"./upload-CzAQwF0T.js";import"./index-z4O74vO7.js";import"./index-DTvi_It3.js";import"./index-BzzjlyvS.js";import"./index-BIIIwKqz.js";import"./index-Dw7uWXRp.js";import"./image-preview-group-DgwZ02HC.js";import"./index-CfiXYlpc.js";import"./StickyFooter-B6lwKsvF.js";import"./index-BzMdeeaQ.js";const r=`import { SettingsLayout } from '@ds/business';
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
`,m={title:"设置布局 SettingsLayout",parts:["SettingsLayout"],scenes:[{name:"个人设置",note:"左侧选择设置分类，右侧只展示当前内容，减少在长页面里查找。",id:"业务组件-设置--personal-page",find:".ds-settings-layout",link:"/pattern/personal-settings",width:1360}],hero:t.jsx("div",{className:"site-business-demo",children:t.jsx(e,{name:"SettingsLayout"})}),code:r,anatomy:[{find:".ds-settings-nav",name:"分类导航",need:"自动",note:"宽屏显示在左侧"},{find:".ds-settings-content",name:"内容区",need:"必有",note:"跟随当前分类切换"}],states:[{title:"导航分组",note:"比较导航分组与内容层级。",wide:!0,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(o,{})})},{title:"指定初始分类",note:"直接从外观分类开始设置。",wide:!0,children:t.jsx("div",{className:"site-business-demo",children:t.jsx(n,{appearance:!0})})}],fit:["个人偏好按主题组织","团队配置包含独立模块"],unfit:["单个选项，用设置项","跨产品导航，用整体外壳"],rules:[["宽屏导航宽 200 像素","保持分类可读"],["内容最宽 880 像素","避免表单过宽"],["屏幕宽度小于 768 像素时改用顶部选择","为输入区域留出宽度"]]};function Z(){return t.jsx(i,{guide:m})}export{Z as Page};
