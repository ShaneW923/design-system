import{j as t}from"./Story-qSltfjsK.js";import{PatternPage as e}from"./PatternPage-D6fFvle4.js";import"./DocPage-CM7g6hoX.js";import"./document-B5AMh8lQ.js";import"./follow-CnpPpc0A.js";import"./button-C8aN2o_-.js";import"./Properties-CVDrCsNt.js";import"./props-PI5dLeEb.js";import"./Fold-BRqWB6PB.js";import"./Article-DcA0LUAq.js";import"./PatternSwitch-CaY_oD4r.js";import"./index-CcLKug2y.js";import"./index-IvzEErQ6.js";import"./index-CPp0iz_L.js";const i={title:"交叉表格 CrossTable",id:"",states:[["业务组件-表格-交叉表格--default","分组对比","按组查看多维数据。"]],tree:[{name:"页面容器",link:"/business/page-container",find:"#root>div",children:[{name:"关键词搜索",link:"/business/quick-filter-bar",find:".arco-input-inner-wrapper"},{name:"表格",link:"/component/table",find:".arco-table-container"},{name:"分组表头",link:"/component/table",find:"thead"},{name:"合计行",link:"/component/table",find:"tfoot"}]}],actions:[["输入名称","按关键词过滤行。"],["清空关键词","恢复所有分组。"],["只看项目 1","输入完整名称，合计随结果重算。"],["改查项目 8","第二组移到首行，合并单元格只占当前结果行数。"],["查找不存在的项目","表格显示空提示，可以继续修改关键词。"]],edges:[["没有匹配项","表体显示空状态，表头保留。"],["组内只剩一项","组名只占一行。"],["两期相差为负","下降方向和上涨方向分开标示。"]],choices:[["按多个维度对照数据","交叉表格","分组表头表达层级"],["仅比较单层字段","基础表格","减少阅读层级"]],recipe:`搭建交叉表格
1. 先读 https://shanew923.github.io/design-system/docs/DESIGN.md 和 https://shanew923.github.io/design-system/docs/business/table-cross.md
2. 按 https://shanew923.github.io/design-system/docs/usage/pattern/cross-table.md 的区块搭建，不从空白开始
3. 替换分组维度、数值列与差值算法，按当前结果计算合并行数。
4. 保留交互
   - 输入名称，按关键词过滤行。
   - 清空关键词，恢复所有分组。
   - 只看项目 1，输入完整名称，合计随结果重算。
   - 改查项目 8，第二组移到首行，合并单元格只占当前结果行数。
   - 查找不存在的项目，表格显示空提示，可以继续修改关键词。
5. 逐项检查分组对比。验证没有匹配项时的显示，再检查窄屏和暗色。`};function f(){return t.jsx(e,{guide:i})}export{f as Page};
