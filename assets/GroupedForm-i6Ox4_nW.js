import{j as e}from"./Story-qSltfjsK.js";import{PatternPage as i}from"./PatternPage-D6fFvle4.js";import"./DocPage-CM7g6hoX.js";import"./document-B5AMh8lQ.js";import"./follow-CnpPpc0A.js";import"./button-C8aN2o_-.js";import"./Properties-CVDrCsNt.js";import"./props-PI5dLeEb.js";import"./Fold-BRqWB6PB.js";import"./Article-DcA0LUAq.js";import"./PatternSwitch-CaY_oD4r.js";import"./index-CcLKug2y.js";import"./index-IvzEErQ6.js";import"./index-CPp0iz_L.js";const s={title:"分组表单 GroupedForm",id:"",states:[["业务组件-表单录入-分组表单--anchor","锚点","四组内容，左侧定位。"],["业务组件-表单录入-分组表单--sections","连续区块","在一张卡片内依次填写。"],["业务组件-表单录入-分组表单--tabs","标签页","切换独立分组。"],["业务组件-表单录入-分组表单--legacy","新建客户","含动态联系人。"],["业务组件-表单录入-分组表单--legacy-edit","编辑客户","回填已有信息。"]],tree:[{name:"页面容器",link:"/business/page-container",find:"#root>div",children:[{name:"页面标题",link:"/business/page-container",find:".arco-page-header"},{name:"分组导航",link:"/business/form-section",find:".ds-form-anchor"},{name:"项目信息",link:"/business/form-section",find:".ds-form-grid"},{name:"首个分组",link:"/business/form-section",find:".arco-card"},{name:"可编辑表格",link:"/business/editable-table",find:".ds-editable-table"},{name:"协作人员行",link:"/business/repeat-group",find:".ds-form-list-row"},{name:"附件上传",link:"/component/upload",find:".arco-upload"},{name:"吸底操作栏",link:"/business/sticky-footer",find:".ds-form-page>div:last-child"}]}],actions:[["切换分组","点击左侧锚点，定位到对应分组。"],["切换标签","在标签页布局中，点击「预算与成员」查看成员表格。"],["空表提交","未填内容直接点创建，校验必填字段并显示错误。"],["添加成员","在预算与成员中增加一行，填写成员资料。"],["增加协作人员","仅在协作人员组末尾新增一行。"],["复制协作人员","新增一行，带入原行信息。"]],edges:[["分组较多","左侧锚点用于快速定位。"],["分组相互独立","切换标签时保留已填写的内容。"],["必填字段为空","提交时显示错误，保留其他已填内容。"],["编辑已有客户","打开编辑示例，原有数据回填。"]],choices:[["连续填写两三组","分组表单","同卡分段便于对照"],["四组及以上","锚点布局","可以直接跳到目标组"],["各组独立","标签页","提交时一起校验"],["每组字段重复","嵌套表单","保留每组的子项"]],recipe:`搭建分组表单
1. 先读 https://shanew923.github.io/design-system/docs/DESIGN.md 和 https://shanew923.github.io/design-system/docs/business/form-page.md
2. 按 https://shanew923.github.io/design-system/docs/usage/pattern/grouped-form.md 的区块搭建，不从空白开始
3. 替换分组、字段、校验和保存接口，按组数选择布局。
4. 保留交互
   - 切换分组，点击左侧锚点，定位到对应分组。
   - 切换标签，在标签页布局中，点击「预算与成员」查看成员表格。
   - 空表提交，未填内容直接点创建，校验必填字段并显示错误。
   - 添加成员，在预算与成员中增加一行，填写成员资料。
   - 增加协作人员，仅在协作人员组末尾新增一行。
   - 复制协作人员，新增一行，带入原行信息。
5. 逐项检查锚点、连续区块、标签页、新建客户、编辑客户。验证分组较多时的定位，再检查窄屏和暗色。`};function h(){return e.jsx(i,{guide:s})}export{h as Page};
