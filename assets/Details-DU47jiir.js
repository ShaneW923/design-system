import{j as i}from"./Story-0KeztqQK.js";import{PatternPage as e}from"./PatternPage-UYI15tl9.js";import"./DocPage-DJNgJnzv.js";import"./DocSite-DVMOpB3F.js";import"./document-D87Poor3.js";import"./follow-CnpPpc0A.js";import"./Copy-5lj3hepG.js";import"./Properties-BoZXd1sJ.js";import"./props-BjgCgTxl.js";import"./Fold-D4VMGyAy.js";import"./ExampleCode-BUmKzlrq.js";/* empty css               */import"./Article-CIubhS2l.js";/* empty css               */import"./PatternSwitch-B7DRPnfn.js";import"./index-NBUwBGqp.js";import"./index-Cv3f27m7.js";import"./index-BmIP9qj2.js";const s={title:"详情页 Details",example:"detail/DetailPage.tsx",id:"",states:[["业务组件-详情查看--page","详情","项目资料与动态。"],["业务组件-详情查看--progress","进度","展示当前阶段和处理提示。"],["业务组件-详情查看--page-loading","加载","正在读取详情。"],["业务组件-详情查看--page-empty","空","暂无详情。"],["业务组件-详情查看--page-error","出错","加载失败后可以重试。"]],tree:[{name:"详情页面",link:"/business/page-container",find:".ds-detail-page",children:[{name:"详情头部",link:"/business/detail-header",find:".ds-detail-header"},{name:"操作栏",link:"/business/action-bar",find:".ds-detail-actions"},{name:"步骤条",link:"/component/steps",find:".arco-steps"},{name:"信息分组",link:"/business/info-grid",find:".ds-info-section"},{name:"信息网格",link:"/business/info-grid",find:".ds-info-grid"},{name:"标签页",link:"/component/tabs",find:".arco-tabs-header"},{name:"动态与评论",link:"/business/activity-log",find:".ds-activity-discussion"}]}],actions:[["折叠分组","隐藏本组字段，标题仍可见。"],["切换标签","只切换当前内容区。"],["推进阶段","点击推进后进度向前一步，动态中留下记录。"],["编辑资料","打开编辑表单查看原有内容。"],["取消编辑","关闭表单，回到当前详情。"],["重新加载","错误示例中点击重试，重新读取详情。"]],edges:[["没有详情","显示暂无详情。"],["加载出错","可在原位置重试。"],["正在读取","显示占位，暂不展示旧字段。"]],choices:[["信息多、操作深或要分享地址","详情页","提供完整阅读空间"],["列表内快速查看三组以内字段","详情抽屉","保留原列表位置"],["连续处理多条申请","审批详情","可以直接切换记录"]],recipe:`搭建详情页
1. 先读 https://shanew923.github.io/design-system/docs/DESIGN.md 和 https://shanew923.github.io/design-system/docs/business/detail-page.md
2. 按 https://shanew923.github.io/design-system/docs/usage/pattern/details.md 的区块搭建，不从空白开始
3. 替换标题、关键字段、阶段和动态记录，按记录标识获取详情。
4. 保留交互
   - 折叠分组，隐藏本组字段，标题仍可见。
   - 切换标签，只切换当前内容区。
   - 推进阶段，点击推进后进度向前一步，动态中留下记录。
   - 编辑资料，打开编辑表单查看原有内容。
   - 取消编辑，关闭表单，回到当前详情。
   - 重新加载，错误示例中点击重试，重新读取详情。
5. 逐项检查详情、进度、加载、空、出错。验证没有详情时的显示，再检查窄屏和暗色。`};function P(){return i.jsx(e,{guide:s})}export{P as Page};
