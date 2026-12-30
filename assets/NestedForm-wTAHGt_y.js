import{j as e}from"./Story-0KeztqQK.js";import{PatternPage as i}from"./PatternPage-UYI15tl9.js";import"./DocPage-DJNgJnzv.js";import"./DocSite-DVMOpB3F.js";import"./document-D87Poor3.js";import"./follow-CnpPpc0A.js";import"./Copy-5lj3hepG.js";import"./Properties-BoZXd1sJ.js";import"./props-BjgCgTxl.js";import"./Fold-D4VMGyAy.js";import"./ExampleCode-BUmKzlrq.js";/* empty css               */import"./Article-CIubhS2l.js";/* empty css               */import"./PatternSwitch-B7DRPnfn.js";import"./index-NBUwBGqp.js";import"./index-Cv3f27m7.js";import"./index-BmIP9qj2.js";const t={title:"嵌套表单 NestedForm",example:"form/NestedFormPage.tsx",id:"",states:[["业务组件-表单录入-嵌套表单--default","成员与模块","每组含自己的子项。"]],tree:[{name:"页面容器",link:"/business/page-container",find:"#root>div",children:[{name:"页面标题",link:"/business/page-container",find:".arco-page-header"},{name:"表单卡片",link:"/business/form-section",find:".arco-card"},{name:"成员分组",link:"/business/repeat-group",find:"section:has(>div>h3.ds-text-title-xsmall)"},{name:"输入框",link:"/component/field",find:".arco-input"},{name:"负责模块",link:"/business/repeat-group",find:".ds-form-list-row"},{name:"吸底操作栏",link:"/business/sticky-footer",find:".ds-form-page>div:last-child"}]}],actions:[["添加成员","出现独立的成员分组。"],["添加负责模块","只在当前成员下增加一行。"],["录入成员资料","各成员分别填写，新增一组后原有内容仍在。"],["删除多余模块","仅移除当前成员下选中的模块。"],["空表提交","在对应成员和模块旁提示必填错误。"]],edges:[["只有一组时","隐藏该组删除入口。"],["模块达到上限","同一成员最多三个模块。"],["不同成员模块数不同","每位成员的模块独立增减。"]],choices:[["同构分组内部还有重复字段","嵌套表单","保留成员与子项的关系"],["只有同构短行","可编辑表格","便于跨行输入"]],recipe:`搭建嵌套表单
1. 先读 https://shanew923.github.io/design-system/docs/DESIGN.md 和 https://shanew923.github.io/design-system/docs/business/form-page.md
2. 按 https://shanew923.github.io/design-system/docs/usage/pattern/nested-form.md 的区块搭建，不从空白开始
3. 替换成员和模块字段路径，设置各层数量上下限与校验。
4. 保留交互
   - 添加成员，出现独立的成员分组。
   - 添加负责模块，只在当前成员下增加一行。
   - 录入成员资料，各成员分别填写，新增一组后原有内容仍在。
   - 删除多余模块，仅移除当前成员下选中的模块。
   - 空表提交，在对应成员和模块旁提示必填错误。
5. 逐项检查成员与模块。验证只有一组时的显示，再检查窄屏和暗色。`};function y(){return e.jsx(i,{guide:t})}export{y as Page};
