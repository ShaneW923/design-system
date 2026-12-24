import{r as s,j as e}from"./Story-DSuaXLQp.js";import{ScenePage as u}from"./ScenePage-Bv4fkPV4.js";import{A as n}from"./ListItemExamples-DO3wOPlY.js";import{A as a}from"./ArticleListItem-D3CIhbTB.js";import"./props-DeTBMa4e.js";import"./Article-DO25C58e.js";import"./document-6KUBFwtr.js";import"./button-BgHMn4KV.js";import"./Probe-DsXWbGBu.js";import"./DocPage-C6xtFjEE.js";import"./follow-CnpPpc0A.js";import"./button-BrBf1PjM.js";import"./Properties-t2Qs4ATb.js";import"./CardGrid-Bea0l5iX.js";import"./OverflowTip-BU2K9Anq.js";import"./ViewSwitch-DWOS6-mY.js";import"./index-FlHa3eOE.js";import"./index-DzmlCXiB.js";import"./ListView-RheSpmqW.js";import"./index-5q0QLq78.js";import"./index.es-BS8qIsF-.js";import"./index-Dq5QBmbp.js";import"./index-DEIxruv6.js";import"./index-CsQ0V_01.js";import"./index-Dw7uWXRp.js";import"./index-Bm9aYQJ8.js";import"./index-CQPbH4yF.js";import"./index-DEjYn6ld.js";import"./index-OqEbAYc-.js";import"./index-DMzfvk5R.js";function m({readOnly:t=!1}){const[o,d]=s.useState(!1),[i,l]=s.useState(!1),[r,p]=s.useState(!1);function c(){d(f=>!f)}return e.jsxs(e.Fragment,{children:[e.jsx(a,{title:"版本更新",description:"本周新增批量处理。",person:"林一",time:"12 月 9 日",liked:o,likes:5+Number(o),favorites:2+Number(i),favorited:i,onFavorite:t?void 0:()=>l(!i),comments:1,onComment:t?void 0:()=>p(!r),onLike:t?void 0:c}),r&&e.jsx("p",{children:"林宁 · 已更新操作说明。"})]})}const v=`import { useState } from 'react';
import { ArticleListItem } from '@ds/business';

export default function Example({ readOnly = false }) {
  const [liked, set] = useState(false);
  const [saved, save] = useState(false);
  const [show, showComments] = useState(false);
  function toggleLike() {
    set((previous) => !previous);
  }

  return (
    <>
      <ArticleListItem
        title="版本更新"
        description="本周新增批量处理。"
        person="林一"
        time="12 月 9 日"
        liked={liked}
        likes={5 + Number(liked)}
        favorites={2 + Number(saved)}
        favorited={saved}
        onFavorite={readOnly ? undefined : () => save(!saved)}
        comments={1}
        onComment={
          readOnly ? undefined : () => showComments(!show)
        }
        onLike={readOnly ? undefined : toggleLike}
      />
      {show && <p>林宁 · 已更新操作说明。</p>}
    </>
  );
}
`,x={title:"文章列表项 ArticleListItem",parts:["ArticleListItem"],scenes:[{name:"文章列表",note:"在内容列表逐篇展示摘要，读者可以结合作者和时间选择要看的文章。",id:"业务组件-列表--article-page",find:".ds-article-item",link:"/pattern/articles",width:1360}],hero:e.jsx("div",{className:"site-business-demo",children:e.jsx(m,{})}),code:v,anatomy:[{find:".ds-list-title",name:"标题",need:"必有",note:"指明文章主题"},{find:".ds-list-description",name:"摘要",need:"必有",note:"提供正文线索"},{find:".ds-article-footer",name:"署名和时间",need:"必有",note:"说明来源和时效"}],states:[{title:"有配图和没有配图",note:"没有配图时文字占满整行，不留空位。",wide:!1,children:e.jsx("div",{className:"site-business-demo",children:e.jsxs(e.Fragment,{children:[e.jsx(n,{}),e.jsx(n,{image:!1})]})})},{title:"长摘要",note:"长摘要限制行数，保留底部信息。",wide:!1,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(a,{title:"更新说明",description:"可以选择多条任务后统一修改负责人。".repeat(12),person:"陈二",time:"昨天"})})},{title:"只读文章",note:"保留互动数量，点赞、收藏和评论均不可操作。",wide:!1,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(m,{readOnly:!0})})}],fit:["公告或知识库摘要","需要文章级点赞收藏"],unfit:["短消息，用通知","结构化字段，用组合列表项"],rules:[["标题与摘要分行","便于快速浏览"],["作者和时间放在底部","不打断正文"],["点赞与打开文章分开","避免误跳转"]]};function V(){return e.jsx(u,{guide:x})}export{V as Page};
