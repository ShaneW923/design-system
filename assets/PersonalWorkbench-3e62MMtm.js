import{j as s}from"./Story-0KeztqQK.js";import{PatternPage as e}from"./PatternPage-UYI15tl9.js";import"./DocPage-DJNgJnzv.js";import"./DocSite-DVMOpB3F.js";import"./document-D87Poor3.js";import"./follow-CnpPpc0A.js";import"./Copy-5lj3hepG.js";import"./Properties-BoZXd1sJ.js";import"./props-BjgCgTxl.js";import"./Fold-D4VMGyAy.js";import"./ExampleCode-BUmKzlrq.js";/* empty css               */import"./Article-CIubhS2l.js";/* empty css               */import"./PatternSwitch-B7DRPnfn.js";import"./index-NBUwBGqp.js";import"./index-Cv3f27m7.js";import"./index-BmIP9qj2.js";const i={title:"个人工作台 PersonalWorkbench",example:"workbench/PersonalWorkbenchPage.tsx",id:"",states:[["业务组件-工作台--personal-page","正常","待办、日程与常用入口。"],["业务组件-工作台--personal-empty","空","暂时没有个人数据。"],["业务组件-工作台--personal-loading","加载","等待工作台内容。"],["业务组件-工作台--personal-error","单卡出错","其他卡片仍能使用。"]],tree:[{name:"页面容器",link:"/business/page-container",find:".ds-wb-page",children:[{name:"欢迎条",link:"/business/welcome-bar",find:".ds-wb-welcome"},{name:"指标组",link:"/business/metric-card",find:".ds-wb-metric-group"},{name:"待办",link:"/business/todo-list",find:".ds-wb-todos"},{name:"日期条",link:"/business/schedule-card",find:".ds-wb-week"},{name:"任务趋势",link:"/business/trend-chart",find:".ds-wb-card:has(.ds-chart-summary)"},{name:"日程内容",link:"/business/schedule-card",find:".ds-wb-schedule"},{name:"快捷入口",link:"/business/shortcut-grid",find:".ds-wb-shortcuts"},{name:"公告与知识",link:"/business/notice-card",find:".ds-wb-card:has(.ds-wb-unread)"}]}],actions:[["新建任务","打开任务表单。"],["切换日期","显示当天日程。"],["查看数据","在图表和数据表之间切换。"],["完成待办","勾选后保留 2 秒再移出，6 秒内可以撤销。"],["切换待办分类","分别查看待处理、待审批和自己发起的事项。"],["查看公告","点击公告阅读内容，未读标记消失。"],["切换周次","用上一周和下一周翻看日期，再回到今天。"]],edges:[["当天没有日程","保留日期条和添加入口。"],["单张卡片加载失败","可在原卡片内重试。"],["工作台为空","各卡片分别提示暂无内容。"],["等待数据","卡片保留位置，避免其他区块挪动。"]],choices:[["处理自己的任务和安排","个人工作台","把待办和日程放在一起"],["关注团队进展","团队工作台","同时比较项目和人员"]],recipe:`搭建个人工作台
1. 先读 https://shanew923.github.io/design-system/docs/DESIGN.md 和 https://shanew923.github.io/design-system/docs/business/workbench.md
2. 按 https://shanew923.github.io/design-system/docs/usage/pattern/personal-workbench.md 的区块搭建，不从空白开始
3. 替换当前用户、待办来源、日程服务和常用入口。
4. 保留交互
   - 新建任务，打开任务表单。
   - 切换日期，显示当天日程。
   - 查看数据，在图表和数据表之间切换。
   - 完成待办，勾选后保留 2 秒再移出，6 秒内可以撤销。
   - 切换待办分类，分别查看待处理、待审批和自己发起的事项。
   - 查看公告，点击公告阅读内容，未读标记消失。
   - 切换周次，用上一周和下一周翻看日期，再回到今天。
5. 逐项检查正常、空、加载、单卡出错。验证当天没有日程时的显示，再检查窄屏和暗色。`};function P(){return s.jsx(e,{guide:i})}export{P as Page};
