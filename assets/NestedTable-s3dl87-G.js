import{j as t}from"./Story-0KeztqQK.js";import{PatternPage as e}from"./PatternPage-UYI15tl9.js";import"./DocPage-DJNgJnzv.js";import"./DocSite-DVMOpB3F.js";import"./document-D87Poor3.js";import"./follow-CnpPpc0A.js";import"./Copy-5lj3hepG.js";import"./Properties-BoZXd1sJ.js";import"./props-BjgCgTxl.js";import"./Fold-D4VMGyAy.js";import"./ExampleCode-BUmKzlrq.js";/* empty css               */import"./Article-CIubhS2l.js";/* empty css               */import"./PatternSwitch-B7DRPnfn.js";import"./index-NBUwBGqp.js";import"./index-Cv3f27m7.js";import"./index-BmIP9qj2.js";const i={title:"嵌套表格 NestedTable",example:"table/NestedTablePage.tsx",id:"",states:[["业务组件-表格-嵌套表格--default","子表格","展开查看多条明细。"],["业务组件-表格-嵌套表格--detail","描述列表","展开查看字段和值。"]],tree:[{name:"页面容器",link:"/business/page-container",find:"#root>div",children:[{name:"关键词搜索",link:"/business/quick-filter-bar",find:".arco-input-inner-wrapper"},{name:"表格",link:"/component/table",find:".arco-table-container"},{name:"分页",link:"/component/pagination",find:".arco-pagination"},{name:"关联任务",link:"/component/table",find:".arco-table-expand-content .arco-table"}]}],actions:[["展开另一行","允许多条记录同时展开。"],["收起明细","主记录仍在原位置。"],["搜索项目","按主行名称筛选，子表不参与匹配。"],["清空搜索","重新显示完整的项目列表。"],["查看描述","在描述列表示例中展开一行，直接核对字段。"]],edges:[["明细字段较少","用描述列表承载标签和值。"],["没有匹配项目","保留搜索框，清空后能继续查看。"],["关联任务有多条","每个项目下独立显示任务表。"]],choices:[["关联记录需要另一套字段","嵌套表格","主表位置不变"],["多层记录字段一致","树形表格","保留父子路径"]],recipe:`搭建嵌套表格
1. 先读 https://shanew923.github.io/design-system/docs/DESIGN.md 和 https://shanew923.github.io/design-system/docs/business/table-nested.md
2. 按 https://shanew923.github.io/design-system/docs/usage/pattern/nested-table.md 的区块搭建，不从空白开始
3. 替换主记录和关联项，指定稳定行标识与展开区域的内容。
4. 保留交互
   - 展开另一行，允许多条记录同时展开。
   - 收起明细，主记录仍在原位置。
   - 搜索项目，按主行名称筛选，子表不参与匹配。
   - 清空搜索，重新显示完整的项目列表。
   - 查看描述，在描述列表示例中展开一行，直接核对字段。
5. 逐项检查子表格、描述列表。验证明细字段较少时的显示，再检查窄屏和暗色。`};function P(){return t.jsx(e,{guide:i})}export{P as Page};
