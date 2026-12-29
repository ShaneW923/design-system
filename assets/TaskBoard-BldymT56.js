import{j as i}from"./Story-qSltfjsK.js";import{PatternPage as n}from"./PatternPage-D6fFvle4.js";import"./DocPage-CM7g6hoX.js";import"./document-B5AMh8lQ.js";import"./follow-CnpPpc0A.js";import"./button-C8aN2o_-.js";import"./Properties-CVDrCsNt.js";import"./props-PI5dLeEb.js";import"./Fold-BRqWB6PB.js";import"./Article-DcA0LUAq.js";import"./PatternSwitch-CaY_oD4r.js";import"./index-CcLKug2y.js";import"./index-IvzEErQ6.js";import"./index-CPp0iz_L.js";const s={title:"任务看板 TaskBoard",id:"",states:[["业务组件-表格-看板视图--simple","正常","按状态分列。"],["业务组件-表格-看板视图--empty-column","空列","保留空的末列。"],["业务组件-表格-看板视图--empty","空","暂无任务。"]],tree:[{name:"页面容器",link:"/business/page-container",find:".ds-views",children:[{name:"标题与操作",link:"/business/page-container",find:".ds-text-title-large"},{name:"快捷筛选",link:"/business/quick-filter-bar",find:"div:has(>div>.arco-input-group-wrapper):has(>button)"},{name:"搜索框",link:"/component/field",find:".arco-input-inner-wrapper"},{name:"看板",link:"/business/kanban-board",find:".ds-kanban-board"},{name:"首列",link:"/business/kanban-board",find:".ds-kanban-column"},{name:"首张任务卡",link:"/business/kanban-board",find:".ds-task-card"}]}],actions:[["点任务卡","打开详情抽屉。"],["列内添加","打开新建任务表单。"],["拖动任务","把任务拖到另一列，任务状态和两列数量一起更新。"],["键盘移动","用键盘打开任务菜单，选择「移动到」中的目标列。"],["搜索任务","输入标题片段缩小看板范围。"],["取消新建","关掉表单，原列数量不变。"]],edges:[["某列没有卡片","保留列头和投放区域。"],["整板无任务","展示空提示。"],["标题没有命中","保留搜索入口，可清空后返回。"]],choices:[["关注阶段数量和任务流转","任务看板","可以拖动或通过菜单移动"],["需要同时查看成员和子任务","项目看板","可以切到列表核对"],["横向比较多个字段","基础表格","字段对齐"]],recipe:`搭建任务看板
1. 先读 https://shanew923.github.io/design-system/docs/DESIGN.md 和 https://shanew923.github.io/design-system/docs/business/table-views.md
2. 按 https://shanew923.github.io/design-system/docs/usage/pattern/task-board.md 的区块搭建，不从空白开始
3. 替换状态列、任务标题、负责人和移动接口，保留键盘移动。
4. 保留交互
   - 点任务卡，打开详情抽屉。
   - 列内添加，打开新建任务表单。
   - 拖动任务，把任务拖到另一列，任务状态和两列数量一起更新。
   - 键盘移动，用键盘打开任务菜单，选择「移动到」中的目标列。
   - 搜索任务，输入标题片段缩小看板范围。
   - 取消新建，关掉表单，原列数量不变。
5. 逐项检查正常、空列、空。验证某列没有卡片时的显示，再检查窄屏和暗色。`};function h(){return i.jsx(n,{guide:s})}export{h as Page};
