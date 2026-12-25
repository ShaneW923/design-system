import{j as t}from"./Story-BymA7jlQ.js";import{PatternPage as n}from"./PatternPage-CW2lkRfw.js";import"./DocPage-_tAZtUkF.js";import"./document-xXZT4U1X.js";import"./follow-CnpPpc0A.js";import"./button-BITHnOEL.js";import"./Article-CwMEcFAh.js";import"./PatternSwitch-D6AT-eQt.js";import"./index-C5FwdY8w.js";import"./index-B4fzIzal.js";import"./index-BsllwzAj.js";const e="业务组件-查询列表--",i=[["default","正常","有数据，可以查询、勾选和编辑。"],["loading","加载","表格上显示加载图标，旧数据保留到新数据回来。"],["empty","空","从没有过数据，给出“新建客户”。"],["load-error","出错","表格里显示“加载失败”和“重试”，筛选栏照常可用。"]],o=[{name:"页面容器",note:"PageContainer",link:"/business/page-container",find:"body",children:[{name:"页面标题和新建",link:"/business/page-container",find:".ds-text-title-large",note:"标题旁只有一个主要按钮"},{name:"白色卡片",note:"Card",link:"/component/card",find:".arco-card",children:[{name:"状态筛选",note:"Tabs",link:"/component/tabs",find:".arco-tabs"},{name:"筛选栏",note:"Input、Select、Button",link:"/component/field",find:"#filter"},{name:"表格工具栏",note:"TableToolbar",link:"/business/table-toolbar",find:"#toolbar"},{name:"表格",note:"Table",link:"/component/table",find:".arco-table-container"},{name:"分页",note:"Pagination",link:"/component/pagination",find:".arco-pagination"}]}]},{name:"弹窗表单",note:"点“新建客户”打开",find:".ds-text-title-large + * button, #root .arco-btn-primary",link:"/business/modal-form"},{name:"抽屉详情",note:"点客户名称打开",find:"tbody .arco-link",link:"/business/detail-drawer"}],a=[["改状态标签","立即查询，回到第 1 页，清空已勾选的项。"],["改筛选条件","点“查询”或按回车才查询。条件多，改一项查一次会频繁刷新。"],["点重置","条件恢复默认，并立即查询。"],["勾选","出现批量操作和已选数量。翻页后保留，可以跨页选。"],["翻页","回到表格顶部，已勾选的项还在。"],["刷新页面或分享链接","筛选条件和页码写在地址里，打开后还是同一个结果。"],["点客户名称","在抽屉里看详情，关闭后列表位置不变。"],["删除","先确认，默认选中“取消”。成功后提示“已删除”并刷新列表。"]],s=[["筛选后没有结果","“没有符合条件的结果”和“清除筛选”"],["从没有过数据","“暂无客户”和“新建客户”"],["名称很长","一行显示不下时省略，悬停看全名"],["列很多","横向滚动，操作列固定在右侧"],["字段没有值","显示 -"],["超过 10 页","分页里出现“前往”，可以直接跳页"]],r=`做一个查询列表页：

1. 先读 https://shanew923.github.io/design-system/docs/DESIGN.md 和 https://shanew923.github.io/design-system/docs/business/list-page.md
2. 按 https://shanew923.github.io/design-system/docs/usage/pattern/list-page.md 的区块搭建，不从空白开始
3. 把示例数据换成我的接口，查询时传 page、pageSize，返回 list、total
4. 改这些内容：
   - 对象名称：项目
   - 筛选条件：关键词、状态、负责人、创建时间
   - 列：名称、编号、状态、负责人、预算、创建时间、操作
5. 保留交互
   - 改状态标签，立即查询，回到第 1 页，清空已勾选的项。
   - 改筛选条件，点“查询”或按回车才查询。条件多，改一项查一次会频繁刷新。
   - 点重置，条件恢复默认，并立即查询。
   - 勾选，出现批量操作和已选数量。翻页后保留，可以跨页选。
   - 翻页，回到表格顶部，已勾选的项还在。
   - 刷新页面或分享链接，筛选条件和页码写在地址里，打开后还是同一个结果。
   - 点客户名称，在抽屉里看详情，关闭后列表位置不变。
   - 删除，先确认，默认选中“取消”。成功后提示“已删除”并刷新列表。
6. 做完检查正常、加载、空、出错四种状态，再切到暗色看一遍`,l={title:"查询列表 ListPage",id:e,states:i,tree:o,actions:a,edges:s,recipe:r,choices:[["筛选条件 3 个以上，经常组合查",t.jsx("b",{children:"查询列表"},"a"),"条件一次摆开，改完统一查询"],["筛选条件 1～2 个，主要切换常用范围",t.jsx("a",{className:"pg-doc-link",href:"#/pattern/basic-table",children:"基础表格"},"b"),"点了就查，表格能多显示几行"],["只有几条，不用筛选",t.jsx("a",{className:"pg-doc-link",href:"#/component/descriptions",children:"描述列表"},"c"),"不需要完整的列表功能"]]};function y(){return t.jsx(n,{guide:l})}export{y as ListPattern};
