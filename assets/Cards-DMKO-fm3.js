import{j as i}from"./Story-0KeztqQK.js";import{PatternPage as e}from"./PatternPage-UYI15tl9.js";import"./DocPage-DJNgJnzv.js";import"./DocSite-DVMOpB3F.js";import"./document-D87Poor3.js";import"./follow-CnpPpc0A.js";import"./Copy-5lj3hepG.js";import"./Properties-BoZXd1sJ.js";import"./props-BjgCgTxl.js";import"./Fold-D4VMGyAy.js";import"./ExampleCode-BUmKzlrq.js";/* empty css               */import"./Article-CIubhS2l.js";/* empty css               */import"./PatternSwitch-B7DRPnfn.js";import"./index-NBUwBGqp.js";import"./index-Cv3f27m7.js";import"./index-BmIP9qj2.js";const r={title:"卡片列表 Cards",example:"views/CardListPage.tsx",id:"",states:[["业务组件-表格-卡片视图--default","卡片","按记录排列。"],["业务组件-表格-卡片视图--grouped","分组","按类型展示。"],["业务组件-表格-卡片视图--loading","加载","等待卡片。"],["业务组件-表格-卡片视图--empty","空","还没有记录。"],["业务组件-表格-卡片视图--error","出错","数据加载失败。"]],tree:[{name:"页面容器",link:"/business/page-container",find:".ds-views",children:[{name:"快捷视图",link:"/business/quick-filter-bar",find:".arco-tabs"},{name:"关键词搜索",link:"/component/field",find:".arco-input-inner-wrapper"},{name:"视图切换",link:"/business/record-card",find:".arco-radio-group"},{name:"卡片网格",link:"/business/record-card",find:".ds-card-grid"},{name:"首张卡片",link:"/business/record-card",find:".ds-record-card"},{name:"分页",link:"/component/pagination",find:".arco-pagination"}]}],actions:[["点卡片","打开当前记录的详情。"],["切换视图","在卡片和列表间切换。"],["按类型筛选","选择请假后只显示请假申请。"],["翻到下一页","换一批记录，再切换视图仍停在这一页。"],["搜索申请","输入标题片段，切换列表仍保留关键词。"],["关闭详情","回到当前记录集合。"]],edges:[["分组总览","每类最多显示四条，取消整页分页。"],["首次加载","显示占位，等待卡片内容。"],["列表出错","可直接重试。"],["还没有记录","保留页面和空提示。"]],choices:[["每条关键信息不超过四项","卡片列表","适合逐条浏览"],["需要横向对比","基础表格","相同字段按列对齐"],["按状态推进","任务看板","可以跨列移动"]],recipe:`搭建卡片列表
1. 先读 https://shanew923.github.io/design-system/docs/DESIGN.md 和 https://shanew923.github.io/design-system/docs/business/table-views.md
2. 按 https://shanew923.github.io/design-system/docs/usage/pattern/cards.md 的区块搭建，不从空白开始
3. 替换卡片字段、分类和详情来源，保留视图间的查询条件。
4. 保留交互
   - 点卡片，打开当前记录的详情。
   - 切换视图，在卡片和列表间切换。
   - 按类型筛选，选择请假后只显示请假申请。
   - 翻到下一页，换一批记录，再切换视图仍停在这一页。
   - 搜索申请，输入标题片段，切换列表仍保留关键词。
   - 关闭详情，回到当前记录集合。
5. 逐项检查卡片、分组、加载、空、出错。验证分组总览时的显示，再检查窄屏和暗色。`};function y(){return i.jsx(e,{guide:r})}export{y as Page};
