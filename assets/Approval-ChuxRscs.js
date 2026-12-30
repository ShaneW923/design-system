import{j as i}from"./Story-0KeztqQK.js";import{PatternPage as e}from"./PatternPage-UYI15tl9.js";import"./DocPage-DJNgJnzv.js";import"./DocSite-DVMOpB3F.js";import"./document-D87Poor3.js";import"./follow-CnpPpc0A.js";import"./Copy-5lj3hepG.js";import"./Properties-BoZXd1sJ.js";import"./props-BjgCgTxl.js";import"./Fold-D4VMGyAy.js";import"./ExampleCode-BUmKzlrq.js";/* empty css               */import"./Article-CIubhS2l.js";/* empty css               */import"./PatternSwitch-B7DRPnfn.js";import"./index-NBUwBGqp.js";import"./index-Cv3f27m7.js";import"./index-BmIP9qj2.js";const t={title:"审批详情 Approval",example:"detail/ApprovalDetailPage.tsx",id:"",states:[["业务组件-详情查看--approval","审批","列表与详情并排。"],["业务组件-详情查看--approval-loading","加载","正在读取详情。"],["业务组件-详情查看--approval-empty","空","暂无详情。"],["业务组件-详情查看--approval-error","出错","加载失败后可以重试。"]],tree:[{name:"审批页面",link:"/business/page-container",find:".ds-approval-page",children:[{name:"申请列表",link:"/business/list-item",find:".ds-approval-list"},{name:"快捷视图",link:"/business/quick-filter-bar",find:".arco-tabs"},{name:"搜索框",link:"/component/field",find:".arco-input"},{name:"详情头部",link:"/business/detail-header",find:".ds-detail-header"},{name:"信息网格",link:"/business/info-grid",find:".ds-info-grid"},{name:"审批流",link:"/business/approval-flow",find:".ds-approval-flow"},{name:"详情标签",link:"/component/tabs",find:".ds-approval-content .arco-tabs-header"},{name:"审批操作",link:"/business/sticky-footer",find:".ds-approval-detail > div:last-child"}]}],actions:[["切换审批范围","左栏显示对应记录。"],["输入搜索词","按标题或申请人筛选。"],["选择申请","右侧切换到所选申请的内容。"],["查看审批记录","在详情中查看每一步处理情况。"],["同意申请","在待我审批中点击同意，自动选中下一条待处理申请。"],["驳回申请","先填写驳回理由，再确定是否提交。"]],edges:[["搜索无结果","左侧无匹配记录，右侧没有可处理的申请。"],["没有待办","列表显示空提示。"],["读取失败","显示重试入口。"],["申请较多","从左侧列表连续切换，右侧只呈现一条。"]],choices:[["连续审批多个申请","审批详情","左列表和右详情并排"],["只查看一条复杂记录","详情页","展开完整资料"]],recipe:`搭建审批详情
1. 先读 https://shanew923.github.io/design-system/docs/DESIGN.md 和 https://shanew923.github.io/design-system/docs/business/detail-page.md
2. 按 https://shanew923.github.io/design-system/docs/usage/pattern/approval.md 的区块搭建，不从空白开始
3. 替换审批列表、申请字段、审批流和意见校验，提交后更新当前队列。
4. 保留交互
   - 切换审批范围，左栏显示对应记录。
   - 输入搜索词，按标题或申请人筛选。
   - 选择申请，右侧切换到所选申请的内容。
   - 查看审批记录，在详情中查看每一步处理情况。
   - 同意申请，在待我审批中点击同意，自动选中下一条待处理申请。
   - 驳回申请，先填写驳回理由，再确定是否提交。
5. 逐项检查审批、加载、空、出错。验证搜索无结果时的显示，再检查窄屏和暗色。`};function w(){return i.jsx(e,{guide:t})}export{w as Page};
