import{j as i}from"./Story-qSltfjsK.js";import{PatternPage as e}from"./PatternPage-D6fFvle4.js";import"./DocPage-CM7g6hoX.js";import"./document-B5AMh8lQ.js";import"./follow-CnpPpc0A.js";import"./button-C8aN2o_-.js";import"./Properties-CVDrCsNt.js";import"./props-PI5dLeEb.js";import"./Fold-BRqWB6PB.js";import"./Article-DcA0LUAq.js";import"./PatternSwitch-CaY_oD4r.js";import"./index-CcLKug2y.js";import"./index-IvzEErQ6.js";import"./index-CPp0iz_L.js";const t={title:"基础表单 BasicForm",id:"",states:[["业务组件-表单录入-基础表单--default","新建","从空表单填写。"],["业务组件-表单录入-基础表单--edit","编辑","回填已有项目。"],["业务组件-表单录入-基础表单--error","校验错误","展示字段提示。"]],tree:[{name:"页面容器",link:"/business/page-container",find:"#root>div",children:[{name:"页面标题",link:"/business/page-container",find:".arco-page-header"},{name:"表单卡片",link:"/business/form-section",find:".arco-card"},{name:"输入框",link:"/component/field",find:".arco-input"},{name:"吸底操作栏",link:"/business/sticky-footer",find:".ds-form-page>div:last-child"},{name:"附件上传",link:"/component/upload",find:".arco-upload"}]}],actions:[["点击创建","空表单标出必填错误。"],["修改名称","更新当前字段内容。"],["生成编号","点击编号旁的生成按钮，编号自动填入。"],["修改后取消","先询问是否放弃未保存的内容。"],["继续填写","关闭放弃提示，刚填的项目名称仍在。"]],edges:[["名称未填写","输入框下方显示校验提示。"],["已有项目","编辑时先显示原来的资料。"],["多个必填项为空","提交后在对应字段分别提示。"]],choices:[["字段少且同属一组","基础表单","单列填写，最宽为 560"],["两三组相关字段","分组表单","连续阅读和填写"]],recipe:`搭建基础表单
1. 先读 https://shanew923.github.io/design-system/docs/DESIGN.md 和 https://shanew923.github.io/design-system/docs/business/form-page.md
2. 按 https://shanew923.github.io/design-system/docs/usage/pattern/basic-form.md 的区块搭建，不从空白开始
3. 替换项目字段、编辑回填值和保存请求。
4. 保留交互
   - 点击创建，空表单标出必填错误。
   - 修改名称，更新当前字段内容。
   - 生成编号，点击编号旁的生成按钮，编号自动填入。
   - 修改后取消，先询问是否放弃未保存的内容。
   - 继续填写，关闭放弃提示，刚填的项目名称仍在。
5. 逐项检查新建、编辑、校验错误。验证名称未填写时的显示，再检查窄屏和暗色。`};function b(){return i.jsx(e,{guide:t})}export{b as Page};
