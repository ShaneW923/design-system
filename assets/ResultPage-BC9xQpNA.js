import{j as s}from"./Story-0KeztqQK.js";import{PatternPage as e}from"./PatternPage-UYI15tl9.js";import"./DocPage-DJNgJnzv.js";import"./DocSite-DVMOpB3F.js";import"./document-D87Poor3.js";import"./follow-CnpPpc0A.js";import"./Copy-5lj3hepG.js";import"./Properties-BoZXd1sJ.js";import"./props-BjgCgTxl.js";import"./Fold-D4VMGyAy.js";import"./ExampleCode-BUmKzlrq.js";/* empty css               */import"./Article-CIubhS2l.js";/* empty css               */import"./PatternSwitch-B7DRPnfn.js";import"./index-NBUwBGqp.js";import"./index-Cv3f27m7.js";import"./index-BmIP9qj2.js";const i={title:"结果页 ResultPage",id:"",states:[["业务组件-应用框架--forbidden","403","当前身份没有访问权限。"],["业务组件-应用框架--not-found","404","当前地址不存在。"],["业务组件-应用框架--failure","500","首次请求失败，可以重试。"]],tree:[{name:"整体外壳",link:"/business/app-shell",find:".ds-app-shell",children:[{name:"顶栏",link:"/business/top-bar",find:".ds-shell-topbar"},{name:"搜索入口",link:"/business/top-bar",find:".ds-shell-search"},{name:"个人菜单",link:"/business/user-menu",find:".ds-shell-user-trigger"},{name:"侧边导航",link:"/business/side-nav",find:".ds-shell-sidenav"},{name:"结果",link:"/component/result",find:".ds-shell-result"},{name:"返回操作",link:"/component/button",find:".ds-shell-result .arco-btn"}]}],actions:[["返回首页","从结果页回到可访问页面。"],["重试","重新加载失败的页面。"],["收起侧栏","保留图标，为结果区域留出宽度。"],["展开侧栏","再次点击展开，显示模块名称。"],["打开搜索","从顶栏搜索其他入口。"],["退出搜索","按退出键收起搜索结果。"]],edges:[["没有权限时","显示拒绝访问说明。"],["地址不存在时","提供返回入口。"],["服务出错","在原页提供重试入口。"]],choices:[["整页无法继续访问","结果页","解释原因并提供恢复动作"],["只有一张卡片失败","工作台卡片","保留其余可用内容"]],recipe:`搭建结果页
1. 先读 https://shanew923.github.io/design-system/docs/DESIGN.md 和 https://shanew923.github.io/design-system/docs/business/app-shell.md
2. 按 https://shanew923.github.io/design-system/docs/usage/pattern/result-page.md 的区块搭建，不从空白开始
3. 替换错误原因、返回目标与重试请求，区分权限不足和地址错误。
4. 保留交互
   - 返回首页，从结果页回到可访问页面。
   - 重试，重新加载失败的页面。
   - 收起侧栏，保留图标，为结果区域留出宽度。
   - 展开侧栏，再次点击展开，显示模块名称。
   - 打开搜索，从顶栏搜索其他入口。
   - 退出搜索，按退出键收起搜索结果。
5. 逐项检查403、404、500。验证没有权限时的显示，再检查窄屏和暗色。`};function j(){return s.jsx(e,{guide:i})}export{j as Page};
