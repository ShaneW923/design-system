import{j as e,B as i}from"./Story-DSuaXLQp.js";import{ScenePage as s}from"./ScenePage-Bv4fkPV4.js";import{W as r}from"./WelcomeBar-CmpCa7dY.js";import"./props-DeTBMa4e.js";import"./Article-DO25C58e.js";import"./document-6KUBFwtr.js";import"./button-BgHMn4KV.js";import"./Probe-DsXWbGBu.js";import"./DocPage-C6xtFjEE.js";import"./follow-CnpPpc0A.js";import"./button-BrBf1PjM.js";import"./Properties-t2Qs4ATb.js";import"./WorkbenchCard-Dxl0ZBkX.js";function n({hour:o}){const t=new Date;return o!==void 0&&t.setHours(o),e.jsx(r,{name:"林一",now:t,hint:o===9?void 0:o===19?"请核对明天的安排":"今天有两项待办",actions:o===void 0?e.jsx(i,{href:"#/business/todo-list",children:"查看待办"}):void 0})}const d=`import { WelcomeBar } from '@ds/business';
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
`,m={title:"欢迎条 WelcomeBar",parts:["WelcomeBar","UserCard"],scenes:[{name:"个人工作台",note:"放在指标之前，以日期和称呼确认当前工作空间。",id:"业务组件-工作台--personal-page",find:".ds-wb-welcome",link:"/pattern/personal-workbench",width:1360}],hero:e.jsx("div",{className:"site-business-demo",children:e.jsx(n,{})}),code:d,anatomy:[{find:"h2",name:"问候",need:"必有",note:"根据时段和姓名生成"},{find:"p",name:"日期",need:"必有",note:"可附今日提醒"},{find:".ds-wb-welcome-actions",name:"常用动作",need:"可选",note:"提供直达入口"}],states:[{title:"上午问候",note:"上午时段只展示问候与日期。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(n,{hour:9})})},{title:"晚间提醒",note:"晚间问候后补充收尾提醒。",wide:!0,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(n,{hour:19})})}],fit:["个人工作台首屏","当天有明确的工作提醒"],unfit:["单项统计，用指标卡","需要逐项处理，用待办"],rules:[["保持中性底色","避免抢占下方数据的注意力"],["提示只写当日重点","避免重复待办列表"],["常用动作靠右","区分阅读和操作"]]};function W(){return e.jsx(s,{guide:m})}export{W as Page};
