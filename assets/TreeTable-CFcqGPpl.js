import{j as e}from"./Story-qSltfjsK.js";import{PatternPage as t}from"./PatternPage-D6fFvle4.js";import"./DocPage-CM7g6hoX.js";import"./document-B5AMh8lQ.js";import"./follow-CnpPpc0A.js";import"./button-C8aN2o_-.js";import"./Properties-CVDrCsNt.js";import"./props-PI5dLeEb.js";import"./Fold-BRqWB6PB.js";import"./Article-DcA0LUAq.js";import"./PatternSwitch-CaY_oD4r.js";import"./index-CcLKug2y.js";import"./index-IvzEErQ6.js";import"./index-CPp0iz_L.js";const i={title:"树形表格 TreeTable",id:"",states:[["业务组件-表格-树形表格--default","默认","展示父任务和序号。"],["业务组件-表格-树形表格--selection","勾选","父子联动。"],["业务组件-表格-树形表格--expanded","全部展开","显示下级任务。"],["业务组件-表格-树形表格--filtered","命中子行","展开对应父任务。"],["业务组件-表格-树形表格--empty","空","还没有任务。"]],tree:[{name:"页面容器",link:"/business/page-container",find:"#root>div",children:[{name:"标题与操作",link:"/business/page-container",find:".ds-text-title-large"},{name:"快捷筛选",link:"/business/quick-filter-bar",find:"div:has(>div>.arco-input-group-wrapper):has(>button)"},{name:"关键词搜索",link:"/business/quick-filter-bar",find:".arco-input-inner-wrapper"},{name:"表格",link:"/component/table",find:".arco-table-container"},{name:"分页",link:"/component/pagination",find:".arco-pagination"}]}],actions:[["展开全部","显示子任务。"],["收起全部","只保留顶层记录。"],["展开单行","点击任务组前的图标，只打开这一组。"],["搜索子任务","同时显示命中的任务与上级路径。"],["清除筛选","在筛选面板里清空负责人、状态和关键词。"],["切换状态","重新筛选并回到第一页。"]],edges:[["只命中下级","保留并展开父行。"],["没有任务","显示空状态。"],["已经勾选","勾选模式下改变筛选会清空已选项。"]],choices:[["同类记录存在父子关系","树形表格","上下级共用字段"],["子项字段不同","嵌套表格","明细单独排版"]],recipe:`搭建树形表格
1. 先读 https://shanew923.github.io/design-system/docs/DESIGN.md 和 https://shanew923.github.io/design-system/docs/business/table-tree.md
2. 按 https://shanew923.github.io/design-system/docs/usage/pattern/tree-table.md 的区块搭建，不从空白开始
3. 替换任务树、行标识和父子关系，保留命中子项的祖先路径。
4. 保留交互
   - 展开全部，显示子任务。
   - 收起全部，只保留顶层记录。
   - 展开单行，点击任务组前的图标，只打开这一组。
   - 搜索子任务，同时显示命中的任务与上级路径。
   - 清除筛选，在筛选面板里清空负责人、状态和关键词。
   - 切换状态，重新筛选并回到第一页。
5. 逐项检查默认、勾选、全部展开、命中子行、空。验证只命中下级时的显示，再检查窄屏和暗色。`};function h(){return e.jsx(t,{guide:i})}export{h as Page};
