import{j as t}from"./Story-0KeztqQK.js";import{PatternPage as e}from"./PatternPage-UYI15tl9.js";import"./DocPage-DJNgJnzv.js";import"./DocSite-DVMOpB3F.js";import"./document-D87Poor3.js";import"./follow-CnpPpc0A.js";import"./Copy-5lj3hepG.js";import"./Properties-BoZXd1sJ.js";import"./props-BjgCgTxl.js";import"./Fold-D4VMGyAy.js";import"./ExampleCode-BUmKzlrq.js";/* empty css               */import"./Article-CIubhS2l.js";/* empty css               */import"./PatternSwitch-B7DRPnfn.js";import"./index-NBUwBGqp.js";import"./index-Cv3f27m7.js";import"./index-BmIP9qj2.js";const i={title:"分步表单 StepForm",example:"form/StepFormPage.tsx",id:"",states:[["业务组件-表单录入-分步表单--default","新建","依次填写并确认。"]],tree:[{name:"页面容器",link:"/business/page-container",find:"#root>div",children:[{name:"页面标题",link:"/business/page-container",find:".arco-page-header"},{name:"表单卡片",link:"/component/card",find:".arco-card"},{name:"输入框",link:"/component/field",find:".arco-input"},{name:"步骤条",link:"/component/steps",find:".arco-steps"},{name:"步骤操作",link:"/business/sticky-footer",find:'div[style*="sticky"]'}]}],actions:[["点击下一步","先校验当前步骤。"],["补填必填项","当前字段提示随输入更新。"],["进入材料步骤","填好名称、类型和负责人后点下一步。"],["返回上一步","已填客户资料仍在，可以修改。"],["修改后取消","先确认是否放弃本次填写。"]],edges:[["本步校验未通过","保留当前步骤和已填内容。"],["缺少营业执照","在材料步骤提示补传。"],["尚未到最后一步","只显示下一步，不能直接提交。"]],choices:[["字段有先后依赖","分步表单","每次处理当前步骤"],["需要随时对照不同组","分组表单","保持同页可见"]],recipe:`搭建分步表单
1. 先读 https://shanew923.github.io/design-system/docs/DESIGN.md 和 https://shanew923.github.io/design-system/docs/business/form-page.md
2. 按 https://shanew923.github.io/design-system/docs/usage/pattern/step-form.md 的区块搭建，不从空白开始
3. 替换各步字段清单、确认摘要和最终提交请求。
4. 保留交互
   - 点击下一步，先校验当前步骤。
   - 补填必填项，当前字段提示随输入更新。
   - 进入材料步骤，填好名称、类型和负责人后点下一步。
   - 返回上一步，已填客户资料仍在，可以修改。
   - 修改后取消，先确认是否放弃本次填写。
5. 逐项检查新建。验证本步校验未通过时的显示，再检查窄屏和暗色。`};function P(){return t.jsx(e,{guide:i})}export{P as Page};
