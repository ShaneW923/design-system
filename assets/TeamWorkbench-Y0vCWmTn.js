import{j as e}from"./Story-0KeztqQK.js";import{PatternPage as t}from"./PatternPage-UYI15tl9.js";import"./DocPage-DJNgJnzv.js";import"./DocSite-DVMOpB3F.js";import"./document-D87Poor3.js";import"./follow-CnpPpc0A.js";import"./Copy-5lj3hepG.js";import"./Properties-BoZXd1sJ.js";import"./props-BjgCgTxl.js";import"./Fold-D4VMGyAy.js";import"./ExampleCode-BUmKzlrq.js";/* empty css               */import"./Article-CIubhS2l.js";/* empty css               */import"./PatternSwitch-B7DRPnfn.js";import"./index-NBUwBGqp.js";import"./index-Cv3f27m7.js";import"./index-BmIP9qj2.js";const i={title:"团队工作台 TeamWorkbench",example:"workbench/TeamWorkbenchPage.tsx",id:"",states:[["业务组件-工作台--team-page","正常","进度、对比与排名。"],["业务组件-工作台--team-empty","空","尚无团队数据。"],["业务组件-工作台--team-loading","加载","等待团队数据。"],["业务组件-工作台--team-error","单卡出错","只替换出错卡片。"]],tree:[{name:"页面容器",link:"/business/page-container",find:".ds-wb-page",children:[{name:"时间范围",link:"/component/checkbox",find:".arco-radio-group"},{name:"首个指标",link:"/business/metric-card",find:".ds-wb-metric-card"},{name:"迷你趋势",link:"/business/metric-card",find:".ds-chart-sparkline"},{name:"类别对比",link:"/business/bar-chart",find:".ds-wb-card:has(.ds-chart-legend)"},{name:"环图",link:"/business/donut-chart",find:".ds-chart-donut-layout"},{name:"排行",link:"/business/rank-list",find:".ds-wb-ranks"},{name:"项目进度",link:"/component/table",find:".ds-wb-project-table"}]}],actions:[["查看数据","图形换成数据表。"],["查看图表","恢复图形。"],["切换时间段","选择近 7 天或近 30 天，对比各项目的任务完成情况。"],["查看项目","点击项目进度中的名称，打开项目抽屉。"],["关闭项目","返回当前进度表。"],["单卡重试","只重新读取失败的卡片。"]],edges:[["数据为空","指标不展示增长趋势。"],["卡片读取失败","同页其他指标仍可查看。"],["尚在加载","用占位保留分析区域。"]],choices:[["对比团队进度","团队工作台","集中展示指标和排行"],["处理自己的日程","个人工作台","直接进入待办"]],recipe:`搭建团队工作台
1. 先读 https://shanew923.github.io/design-system/docs/DESIGN.md 和 https://shanew923.github.io/design-system/docs/business/workbench.md
2. 按 https://shanew923.github.io/design-system/docs/usage/pattern/team-workbench.md 的区块搭建，不从空白开始
3. 替换团队指标、项目记录和排行口径，保持各卡片独立加载。
4. 保留交互
   - 查看数据，图形换成数据表。
   - 查看图表，恢复图形。
   - 切换时间段，选择近 7 天或近 30 天，对比各项目的任务完成情况。
   - 查看项目，点击项目进度中的名称，打开项目抽屉。
   - 关闭项目，返回当前进度表。
   - 单卡重试，只重新读取失败的卡片。
5. 逐项检查正常、空、加载、单卡出错。验证数据为空时的显示，再检查窄屏和暗色。`};function y(){return e.jsx(t,{guide:i})}export{y as Page};
