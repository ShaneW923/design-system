import{j as i}from"./Story-qSltfjsK.js";import{PatternPage as t}from"./PatternPage-D6fFvle4.js";import"./DocPage-CM7g6hoX.js";import"./document-B5AMh8lQ.js";import"./follow-CnpPpc0A.js";import"./button-C8aN2o_-.js";import"./Properties-CVDrCsNt.js";import"./props-PI5dLeEb.js";import"./Fold-BRqWB6PB.js";import"./Article-DcA0LUAq.js";import"./PatternSwitch-CaY_oD4r.js";import"./index-CcLKug2y.js";import"./index-IvzEErQ6.js";import"./index-CPp0iz_L.js";const e={title:"文章列表 Articles",id:"",states:[["业务组件-列表--article-page","正常","公告和知识文档。"],["业务组件-列表--articles-empty","空","还没有文档。"],["业务组件-列表--articles-loading","加载","等待文档。"],["业务组件-列表--articles-error","出错","列表请求失败。"]],tree:[{name:"页面容器",link:"/business/page-container",find:".ds-list-page",children:[{name:"标题与操作",link:"/business/page-container",find:".ds-text-title-large"},{name:"关键词搜索",link:"/component/field",find:".arco-input-inner-wrapper"},{name:"快捷视图",link:"/business/quick-filter-bar",find:".arco-tabs"},{name:"记录列表",link:"/business/list-item",find:".ds-list-view"},{name:"首篇文档",link:"/business/article-list-item",find:".ds-article-item"},{name:"互动区",link:"/business/article-list-item",find:".ds-article-footer"},{name:"分页",link:"/component/pagination",find:".arco-pagination"}]}],actions:[["点文章标题","打开正文。"],["切换分类","更新文章列表。"],["点赞","点击后计数变化，再点取消。"],["搜索文档","输入标题片段筛选文章。"],["关闭正文","返回当前分类的列表。"],["翻页","在全部分类下切换下一批文档。"]],edges:[["没有配图","正文使用完整宽度。"],["没有文档","显示空状态。"],["读取失败","列表里可以重试。"],["加载中","保留分类，等待正文摘要。"]],choices:[["阅读公告或知识文档","文章列表","摘要帮助读者选择正文"],["字段分组且有多个操作","组合列表","便于处理单条记录"]],recipe:`搭建文章列表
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
5. 逐项检查正常、空、加载、出错。验证没有配图时的显示，再检查窄屏和暗色。`};function h(){return i.jsx(t,{guide:e})}export{h as Page};
