import{j as s}from"./Story-0KeztqQK.js";import{PatternPage as t}from"./PatternPage-UYI15tl9.js";import"./DocPage-DJNgJnzv.js";import"./DocSite-DVMOpB3F.js";import"./document-D87Poor3.js";import"./follow-CnpPpc0A.js";import"./Copy-5lj3hepG.js";import"./Properties-BoZXd1sJ.js";import"./props-BjgCgTxl.js";import"./Fold-D4VMGyAy.js";import"./ExampleCode-BUmKzlrq.js";/* empty css               */import"./Article-CIubhS2l.js";/* empty css               */import"./PatternSwitch-B7DRPnfn.js";import"./index-NBUwBGqp.js";import"./index-Cv3f27m7.js";import"./index-BmIP9qj2.js";const e={title:"系统设置 SystemSettings",example:"settings/SystemSettingsPage.tsx",id:"",states:[["业务组件-设置--system-page","团队信息","可切换身份。"],["业务组件-设置--save-failure","保存失败","首次保存失败。"],["业务组件-设置--members-empty","成员为空","没有成员记录。"],["业务组件-设置--members-loading","成员加载","等待成员数据。"],["业务组件-设置--members-error","成员出错","成员请求失败。"],["业务组件-设置--in-shell","框架内","从系统导航进入。"]],tree:[{name:"设置布局",link:"/business/settings-layout",find:".ds-settings-layout",children:[{name:"分类导航",link:"/business/settings-layout",find:".ds-settings-nav"},{name:"团队资料",link:"/business/form-section",find:".ds-settings-content .arco-form"},{name:"图片上传",link:"/business/setting-item",find:".ds-settings-upload"},{name:"保存与取消",link:"/business/sticky-footer",find:".ds-settings-actions"},{name:"危险区",link:"/business/setting-item",find:".ds-settings-danger"}]}],actions:[["进入成员管理","查看团队成员列表。"],["切换到操作日志","查看团队操作记录。"],["更改团队资料","修改名称后可保存或取消。"],["查看角色权限","切换角色，核对对应的模块权限。"],["重试成员列表","在成员出错示例中点重试。"],["保存失败","表单保留已填信息，可以继续修改。"]],edges:[["没有成员","显示空状态。"],["成员请求失败","提供重试入口。"],["成员加载中","先显示列表占位。"],["团队资料保存失败","保留编辑内容并提示失败。"]],choices:[["修改自己的资料与偏好","个人设置","只影响当前用户"],["管理团队、成员和角色","系统设置","明确团队范围与权限"]],recipe:`搭建系统设置
1. 先读 https://shanew923.github.io/design-system/docs/DESIGN.md 和 https://shanew923.github.io/design-system/docs/business/settings.md
2. 按 https://shanew923.github.io/design-system/docs/usage/pattern/system-settings.md 的区块搭建，不从空白开始
3. 替换团队资料和能力权限，接入成员及日志接口，检查无权限显示。
4. 保留交互
   - 进入成员管理，查看团队成员列表。
   - 切换到操作日志，查看团队操作记录。
   - 更改团队资料，修改名称后可保存或取消。
   - 查看角色权限，切换角色，核对对应的模块权限。
   - 重试成员列表，在成员出错示例中点重试。
   - 保存失败，表单保留已填信息，可以继续修改。
5. 逐项检查团队信息、保存失败、成员为空、成员加载、成员出错、框架内。验证没有成员时的显示，再检查窄屏和暗色。`};function S(){return s.jsx(t,{guide:e})}export{S as Page};
