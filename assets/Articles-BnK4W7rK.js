import{j as i}from"./Story-0KeztqQK.js";import{PatternPage as t}from"./PatternPage-UYI15tl9.js";import"./DocPage-DJNgJnzv.js";import"./DocSite-DVMOpB3F.js";import"./document-D87Poor3.js";import"./follow-CnpPpc0A.js";import"./Copy-5lj3hepG.js";import"./Properties-BoZXd1sJ.js";import"./props-BjgCgTxl.js";import"./Fold-D4VMGyAy.js";import"./ExampleCode-BUmKzlrq.js";/* empty css               */import"./Article-CIubhS2l.js";/* empty css               */import"./PatternSwitch-B7DRPnfn.js";import"./index-NBUwBGqp.js";import"./index-Cv3f27m7.js";import"./index-BmIP9qj2.js";const e={title:"文章列表 Articles",example:"list/ArticleListPage.tsx",id:"",states:[["业务组件-列表--article-page","正常","公告和知识文档。"],["业务组件-列表--articles-empty","空","还没有文档。"],["业务组件-列表--articles-loading","加载","等待文档。"],["业务组件-列表--articles-error","出错","列表请求失败。"]],tree:[{name:"页面容器",link:"/business/page-container",find:".ds-list-page",children:[{name:"标题与操作",link:"/business/page-container",find:".ds-text-title-large"},{name:"关键词搜索",link:"/component/field",find:".arco-input-inner-wrapper"},{name:"快捷视图",link:"/business/quick-filter-bar",find:".arco-tabs"},{name:"记录列表",link:"/business/list-item",find:".ds-list-view"},{name:"首篇文档",link:"/business/article-list-item",find:".ds-article-item"},{name:"互动区",link:"/business/article-list-item",find:".ds-article-footer"},{name:"分页",link:"/component/pagination",find:".arco-pagination"}]}],actions:[["点文章标题","打开正文。"],["切换分类","更新文章列表。"],["点赞","点击后计数变化，再点取消。"],["搜索文档","输入标题片段筛选文章。"],["关闭正文","返回当前分类的列表。"],["翻页","在全部分类下切换下一批文档。"]],edges:[["没有配图","正文使用完整宽度。"],["没有文档","显示空状态。"],["读取失败","列表里可以重试。"],["加载中","保留分类，等待正文摘要。"]],choices:[["阅读公告或知识文档","文章列表","摘要帮助读者选择正文"],["字段分组且有多个操作","组合列表","便于处理单条记录"]],recipe:`搭建文章列表
1. 先读 https://shanew923.github.io/design-system/docs/DESIGN.md 和 https://shanew923.github.io/design-system/docs/business/list-items.md
2. 按 https://shanew923.github.io/design-system/docs/usage/pattern/articles.md 的区块搭建，不从空白开始
3. 替换标题、分类、正文、配图和收藏接口。
4. 保留交互
   - 点文章标题，打开正文。
   - 切换分类，更新文章列表。
   - 点赞，点击后计数变化，再点取消。
   - 搜索文档，输入标题片段筛选文章。
   - 关闭正文，返回当前分类的列表。
   - 翻页，在全部分类下切换下一批文档。
5. 逐项检查正常、空、加载、出错。验证没有配图时的显示，再检查窄屏和暗色。`};function y(){return i.jsx(t,{guide:e})}export{y as Page};
