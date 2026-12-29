import{j as e}from"./Story-qSltfjsK.js";import{PatternPage as i}from"./PatternPage-D6fFvle4.js";import"./DocPage-CM7g6hoX.js";import"./document-B5AMh8lQ.js";import"./follow-CnpPpc0A.js";import"./button-C8aN2o_-.js";import"./Properties-CVDrCsNt.js";import"./props-PI5dLeEb.js";import"./Fold-BRqWB6PB.js";import"./Article-DcA0LUAq.js";import"./PatternSwitch-CaY_oD4r.js";import"./index-CcLKug2y.js";import"./index-IvzEErQ6.js";import"./index-CPp0iz_L.js";const t={title:"基础表格 BasicTable",id:"",states:[["业务组件-表格-基础表格--default","默认","适中行高。"],["业务组件-表格-基础表格--compact","紧凑","行高 38。"],["业务组件-表格-基础表格--loose","宽松","行高 54。"],["业务组件-表格-基础表格--zebra","斑马纹","隔行区分记录。"],["业务组件-表格-基础表格--fixed","固定列","横向滚动保留关键列。"],["业务组件-表格-基础表格--empty","空","尚未创建项目。"],["业务组件-表格-基础表格--error","出错","首次请求失败，可重试。"]],tree:[{name:"页面容器",link:"/business/page-container",find:"#root>div",children:[{name:"标题与操作",link:"/business/page-container",find:".ds-text-title-large"},{name:"关键词搜索",link:"/component/field",find:".arco-input-inner-wrapper"},{name:"表格",link:"/component/table",find:".arco-table-container"},{name:"表格工具栏",link:"/business/table-toolbar",find:'div:has(> .arco-space [aria-label="密度"]):has(> .arco-space + .arco-space)'},{name:"快捷视图",link:"/business/quick-filter-bar",find:".arco-tabs"},{name:"状态与负责人",link:"/business/cells",find:"tbody tr:has(.arco-avatar)"},{name:"分页",link:"/component/pagination",find:".arco-pagination"}]}],actions:[["切换快捷视图","立即更新列表。"],["勾选一行","工具栏切换到批量操作。"],["搜索项目","输入名称后只保留匹配的项目。"],["调整密度","选择紧凑或宽松后行高随之改变。"],["设置列","取消字段勾选后隐藏该列。"],["标记项目","点击星标切换，再点一次取消。"]],edges:[["没有项目","保留新建入口。"],["加载失败","提供重试。"],["字段过多","固定列示例中横向滚动表格查看其他字段。"]],choices:[["一两个条件，常切换范围","基础表格","直接筛选节约空间"],["至少三个条件经常组合查询","查询列表","统一查询避免频繁刷新"]],recipe:`搭建基础表格
1. 先读 https://shanew923.github.io/design-system/docs/DESIGN.md 和 https://shanew923.github.io/design-system/docs/business/table-basic.md
2. 按 https://shanew923.github.io/design-system/docs/usage/pattern/basic-table.md 的区块搭建，不从空白开始
3. 替换项目数据、列定义和常用范围，接入分页查询。
4. 保留交互
   - 切换快捷视图，立即更新列表。
   - 勾选一行，工具栏切换到批量操作。
   - 搜索项目，输入名称后只保留匹配的项目。
   - 调整密度，选择紧凑或宽松后行高随之改变。
   - 设置列，取消字段勾选后隐藏该列。
   - 标记项目，点击星标切换，再点一次取消。
5. 逐项检查默认、紧凑、宽松、斑马纹、固定列、空、出错。验证没有项目时的显示，再检查窄屏和暗色。`};function h(){return e.jsx(i,{guide:t})}export{h as Page};
