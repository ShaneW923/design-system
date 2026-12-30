import{j as e,B as i}from"./Story-0KeztqQK.js";import{ScenePage as r}from"./ScenePage-OSU9KGrB.js";import{W as s}from"./WelcomeBar-CW54z-Bx.js";import"./props-BjgCgTxl.js";import"./Article-CIubhS2l.js";import"./DocSite-DVMOpB3F.js";import"./document-D87Poor3.js";import"./Copy-5lj3hepG.js";/* empty css               */import"./Probe-COY9AnFl.js";import"./DocPage-DJNgJnzv.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Fold-D4VMGyAy.js";import"./Guide-Duz-LDQy.js";/* empty css               */import"./Properties-BoZXd1sJ.js";import"./WorkbenchCard-RNT2DFo7.js";import"./TableCard-C7HWHODC.js";import"./index-BigMI-x9.js";function t({hour:o}){const n=new Date;return o!==void 0&&n.setHours(o),e.jsx(s,{name:"林一",now:n,hint:o===9?void 0:o===19?"请核对明天的安排":"今天有两项待办",actions:o===void 0?e.jsx(i,{href:"#/business/todo-list",children:"查看待办"}):void 0})}const m=`import { WelcomeBar } from '@ds/business';
import { Button } from '@ds/react-arco';
export default function Example({ hour }: { hour?: number }) {
  const now = new Date();
  if (hour !== undefined) now.setHours(hour);
  return (
    <WelcomeBar
      name="林一"
      now={now}
      hint={
        hour === 9
          ? undefined
          : hour === 19
            ? '请核对明天的安排'
            : '今天有两项待办'
      }
      actions={
        hour === undefined ? (
          <Button href="#/business/todo-list">查看待办</Button>
        ) : undefined
      }
    />
  );
}
`,d={title:"欢迎条 WelcomeBar",parts:["WelcomeBar","UserCard"],scenes:[{name:"个人工作台",note:"放在指标之前，以日期和称呼确认当前工作空间。",id:"业务组件-工作台--personal-page",find:".ds-wb-welcome",link:"/pattern/personal-workbench",width:1360}],hero:e.jsx("div",{className:"site-business-demo",children:e.jsx(t,{})}),code:m,anatomy:[{find:"h2",name:"问候",need:"必有",note:"根据时段和姓名生成"},{find:"p",name:"日期",need:"必有",note:"可附今日提醒"},{find:".ds-wb-welcome-actions",name:"常用动作",need:"可选",note:"提供直达入口"}],states:[{title:"上午问候",note:"上午时段只展示问候与日期。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(t,{hour:9})})},{title:"晚间提醒",note:"晚间问候后补充收尾提醒。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(t,{hour:19})})}],fit:["个人工作台首屏","当天有明确的工作提醒"],unfit:["单项统计，用指标卡","需要逐项处理，用待办"],rules:[["保持中性底色","避免抢占下方数据的注意力"],["提示只写当日重点","避免重复待办列表"],["常用动作靠右","区分阅读和操作"]]};function H(){return e.jsx(r,{guide:d})}export{H as Page};
