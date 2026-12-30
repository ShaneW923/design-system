import{j as i}from"./Story-0KeztqQK.js";import{PatternPage as e}from"./PatternPage-UYI15tl9.js";import"./DocPage-DJNgJnzv.js";import"./DocSite-DVMOpB3F.js";import"./document-D87Poor3.js";import"./follow-CnpPpc0A.js";import"./Copy-5lj3hepG.js";import"./Properties-BoZXd1sJ.js";import"./props-BjgCgTxl.js";import"./Fold-D4VMGyAy.js";import"./ExampleCode-BUmKzlrq.js";/* empty css               */import"./Article-CIubhS2l.js";/* empty css               */import"./PatternSwitch-B7DRPnfn.js";import"./index-NBUwBGqp.js";import"./index-Cv3f27m7.js";import"./index-BmIP9qj2.js";const n={title:"项目看板 ProjectBoard",example:"views/ProjectBoardPage.tsx",id:"",states:[["业务组件-表格-看板视图--project","正常","查看成员与子任务。"],["业务组件-表格-看板视图--project-empty","空","尚无项目任务。"]],tree:[{name:"页面容器",link:"/business/page-container",find:".ds-views",children:[{name:"搜索框",link:"/component/field",find:".arco-input-inner-wrapper"},{name:"看板",link:"/business/kanban-board",find:".ds-kanban-board"},{name:"首列",link:"/business/kanban-board",find:".ds-kanban-column"},{name:"首张任务卡",link:"/business/kanban-board",find:".ds-task-card"},{name:"视图切换",link:"/business/record-card",find:".arco-radio-group"},{name:"添加任务",link:"/component/button",find:'[aria-label^="添加任务到"]'}]}],actions:[["切换列表","同一批任务改为表格呈现。"],["点任务卡","打开项目任务详情。"],["拖动任务","拖到目标阶段，在新列查看这张卡。"],["键盘移动","打开任务操作菜单，用「移动到」换列。"],["按标题搜索","列表和看板共用关键词。"],["清空搜索","恢复当前项目的任务。"]],edges:[["搜索无匹配","允许清空搜索。"],["某列为空","列头和添加入口保留。"],["任务分布不均","每列按实际任务数量排列。"]],choices:[["关注阶段数量和任务流转","任务看板","可以拖动或通过菜单移动"],["需要同时查看成员和子任务","项目看板","可以切到列表核对"],["横向比较多个字段","基础表格","字段对齐"]],recipe:`搭建项目看板
1. 先读 https://shanew923.github.io/design-system/docs/DESIGN.md 和 https://shanew923.github.io/design-system/docs/business/table-views.md
2. 按 https://shanew923.github.io/design-system/docs/usage/pattern/project-board.md 的区块搭建，不从空白开始
3. 替换项目成员、子任务统计、搜索字段与状态列。
4. 保留交互
   - 切换列表，同一批任务改为表格呈现。
   - 点任务卡，打开项目任务详情。
   - 拖动任务，拖到目标阶段，在新列查看这张卡。
   - 键盘移动，打开任务操作菜单，用「移动到」换列。
   - 按标题搜索，列表和看板共用关键词。
   - 清空搜索，恢复当前项目的任务。
5. 逐项检查正常、空。验证搜索无匹配时的显示，再检查窄屏和暗色。`};function x(){return i.jsx(e,{guide:n})}export{x as Page};
