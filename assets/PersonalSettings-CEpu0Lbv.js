import{j as t}from"./Story-qSltfjsK.js";import{PatternPage as s}from"./PatternPage-D6fFvle4.js";import"./DocPage-CM7g6hoX.js";import"./document-B5AMh8lQ.js";import"./follow-CnpPpc0A.js";import"./button-C8aN2o_-.js";import"./Properties-CVDrCsNt.js";import"./props-PI5dLeEb.js";import"./Fold-BRqWB6PB.js";import"./Article-DcA0LUAq.js";import"./PatternSwitch-CaY_oD4r.js";import"./index-CcLKug2y.js";import"./index-IvzEErQ6.js";import"./index-CPp0iz_L.js";const i={title:"个人设置 PersonalSettings",id:"",states:[["业务组件-设置--personal-page","个人资料","查看并编辑资料。"],["业务组件-设置--switch-failure","开关失败","首次更改通知设置时回退。"]],tree:[{name:"设置布局",link:"/business/settings-layout",find:".ds-settings-layout",children:[{name:"分类导航",link:"/business/settings-layout",find:".ds-settings-nav"},{name:"设置区块",link:"/business/setting-item",find:".ds-setting-section"},{name:"首个设置项",link:"/business/setting-item",find:".ds-setting-item"},{name:"编辑资料",link:"/component/button",find:".ds-settings-content button"}]}],actions:[["选择通知","分类切换到消息偏好。"],["修改独立开关","立即尝试保存。"],["编辑资料","从只读资料进入编辑状态。"],["取消编辑","未修改时直接返回只读状态。"],["查看账号安全","切换分类后查看账号与安全选项。"],["再次保存","开关保存失败后可以重新点击。"]],edges:[["开关保存失败","恢复原值，允许重新操作。"],["只读资料","先点编辑才能更改字段。"],["正在保存开关","等待本次操作结束后再修改。"]],choices:[["修改自己的资料与偏好","个人设置","只影响当前用户"],["管理团队、成员和角色","系统设置","明确团队范围与权限"]],recipe:`搭建个人设置
1. 先读 https://shanew923.github.io/design-system/docs/DESIGN.md 和 https://shanew923.github.io/design-system/docs/business/settings.md
2. 按 https://shanew923.github.io/design-system/docs/usage/pattern/personal-settings.md 的区块搭建，不从空白开始
3. 替换个人资料、通知项和保存接口，保持独立偏好立即生效。
4. 保留交互
   - 选择通知，分类切换到消息偏好。
   - 修改独立开关，立即尝试保存。
   - 编辑资料，从只读资料进入编辑状态。
   - 取消编辑，未修改时直接返回只读状态。
   - 查看账号安全，切换分类后查看账号与安全选项。
   - 再次保存，开关保存失败后可以重新点击。
5. 逐项检查个人资料、开关失败。验证开关保存失败时的显示，再检查窄屏和暗色。`};function f(){return t.jsx(s,{guide:i})}export{f as Page};
