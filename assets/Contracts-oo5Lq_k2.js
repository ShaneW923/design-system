import{j as i}from"./Story-qSltfjsK.js";import{PatternPage as t}from"./PatternPage-D6fFvle4.js";import"./DocPage-CM7g6hoX.js";import"./document-B5AMh8lQ.js";import"./follow-CnpPpc0A.js";import"./button-C8aN2o_-.js";import"./Properties-CVDrCsNt.js";import"./props-PI5dLeEb.js";import"./Fold-BRqWB6PB.js";import"./Article-DcA0LUAq.js";import"./PatternSwitch-CaY_oD4r.js";import"./index-CcLKug2y.js";import"./index-IvzEErQ6.js";import"./index-CPp0iz_L.js";const s={title:"组合列表 Contracts",id:"",states:[["业务组件-列表--contract-page","正常","浏览合同。"],["业务组件-列表--contracts-empty","空","尚无合同。"],["业务组件-列表--contracts-loading","加载","正在读取记录。"],["业务组件-列表--contracts-error","出错","请求失败，可重试。"]],tree:[{name:"页面容器",link:"/business/page-container",find:".ds-list-page",children:[{name:"标题与操作",link:"/business/page-container",find:".ds-text-title-large"},{name:"快捷筛选",link:"/business/quick-filter-bar",find:"div:has(>div>.arco-input-group-wrapper):has(>button)"},{name:"快捷视图",link:"/business/quick-filter-bar",find:".arco-tabs"},{name:"记录列表",link:"/business/list-item",find:".ds-list-view"},{name:"首条合同",link:"/business/composite-list-item",find:".ds-composite-item"},{name:"合同首行",link:"/business/composite-list-item",find:".ds-list-bar-header"},{name:"合同尾行",link:"/business/composite-list-item",find:".ds-list-bar-footer"},{name:"分页",link:"/component/pagination",find:".arco-pagination"}]}],actions:[["勾选合同","出现已选数量和批量入口。"],["打开标题","在抽屉查看对应合同。"],["标记合同","点击星标，再点一次取消。"],["切换阶段","选择待签署，只看该阶段的合同。"],["搜索合同","输入名称缩小范围。"],["关闭详情","回到原合同列表。"]],edges:[["记录较多","按页显示合同。"],["没有合同","提供新建入口。"],["读取失败","在列表内显示重试入口。"],["首次加载","保留顶部操作和分类入口。"]],choices:[["单条记录包含多组信息","组合列表","并排处理同一记录的字段"],["需要对比多条记录","基础表格","同列字段便于核对"],["摘要阅读为主","文章列表","正文优先"]],recipe:`搭建组合列表
1. 先读 https://shanew923.github.io/design-system/docs/DESIGN.md 和 https://shanew923.github.io/design-system/docs/business/list-items.md
2. 按 https://shanew923.github.io/design-system/docs/usage/pattern/contracts.md 的区块搭建，不从空白开始
3. 替换合同编号、组合列、批量操作和详情数据。
4. 保留交互
   - 勾选合同，出现已选数量和批量入口。
   - 打开标题，在抽屉查看对应合同。
   - 标记合同，点击星标，再点一次取消。
   - 切换阶段，选择待签署，只看该阶段的合同。
   - 搜索合同，输入名称缩小范围。
   - 关闭详情，回到原合同列表。
5. 逐项检查正常、空、加载、出错。验证记录较多时的显示，再检查窄屏和暗色。`};function h(){return i.jsx(t,{guide:s})}export{h as Page};
