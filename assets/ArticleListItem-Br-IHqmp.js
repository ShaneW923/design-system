import{r as s,j as e}from"./Story-0KeztqQK.js";import{ScenePage as u}from"./ScenePage-OSU9KGrB.js";import{A as m}from"./ListItemExamples-B2ymWyoD.js";import{A as a}from"./ArticleListItem-CTc93xUt.js";import"./props-BjgCgTxl.js";import"./Article-CIubhS2l.js";import"./DocSite-DVMOpB3F.js";import"./document-D87Poor3.js";import"./Copy-5lj3hepG.js";/* empty css               */import"./Probe-COY9AnFl.js";import"./DocPage-DJNgJnzv.js";import"./follow-CnpPpc0A.js";import"./button-DpUISKbH.js";import"./Fold-D4VMGyAy.js";import"./Guide-Duz-LDQy.js";/* empty css               */import"./Properties-BoZXd1sJ.js";import"./Person-CdNs1e9P.js";import"./StatusDot-CJ-mmpLF.js";import"./index-CCsKSGAq.js";import"./CardGrid-RJBl7StE.js";import"./OverflowTip-E1boOJAE.js";import"./ViewSwitch-CYqPU3XX.js";import"./index-DUmAxuMr.js";import"./index-NBUwBGqp.js";import"./ListView-DZNAqwNB.js";import"./EmptyValue-B5uukTwd.js";import"./modal-230hj-fW.js";import"./Combination-BKglUx6I.js";import"./useOverflowHidden-DZWNeFmJ.js";import"./index-C4wOwn1d.js";import"./index.es-BS8qIsF-.js";import"./index-Cdwk910x.js";import"./index-DLWFLj4q.js";import"./index-CK35PzkS.js";import"./InfoGrid-BNagkzy9.js";import"./index-CuMZxxsQ.js";import"./index-3hECcU6e.js";import"./index-DYuVZQo_.js";import"./index-CPlSl-UA.js";import"./index-DsT7okwU.js";import"./IconAction-DaeDoSEz.js";import"./index-BWSxdH3f.js";import"./index-Bup1azeT.js";import"./index-Czb5chkv.js";import"./index-F4mCCk4B.js";import"./index-CvKS7FgT.js";import"./index-DgzBzuNo.js";function n({readOnly:t=!1}){const[o,p]=s.useState(!1),[i,d]=s.useState(!1),[r,l]=s.useState(!1);function c(){p(f=>!f)}return e.jsxs(e.Fragment,{children:[e.jsx(a,{title:"版本更新",description:"本周新增批量处理。",person:"林一",time:"12 月 9 日",liked:o,likes:5+Number(o),favorites:2+Number(i),favorited:i,onFavorite:t?void 0:()=>d(!i),comments:1,onComment:t?void 0:()=>l(!r),onLike:t?void 0:c}),r&&e.jsx("p",{children:"林宁 · 已更新操作说明。"})]})}const v=`import { useState } from 'react';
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
`,x={title:"文章列表项 ArticleListItem",parts:["ArticleListItem"],scenes:[{name:"文章列表",note:"在内容列表逐篇展示摘要，读者可以结合作者和时间选择要看的文章。",id:"业务组件-列表--article-page",find:".ds-article-item",link:"/pattern/articles",width:1360}],hero:e.jsx("div",{className:"site-business-demo",children:e.jsx(n,{})}),code:v,anatomy:[{find:".ds-list-title",name:"标题",need:"必有",note:"指明文章主题"},{find:".ds-list-description",name:"摘要",need:"必有",note:"提供正文线索"},{find:".ds-article-footer",name:"署名和时间",need:"必有",note:"说明来源和时效"}],states:[{title:"有配图和没有配图",note:"没有配图时文字占满整行，不留空位。",wide:!1,children:e.jsx("div",{className:"site-business-demo",children:e.jsxs(e.Fragment,{children:[e.jsx(m,{}),e.jsx(m,{image:!1})]})})},{title:"长摘要",note:"长摘要限制行数，保留底部信息。",wide:!1,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(a,{title:"更新说明",description:"可以选择多条任务后统一修改负责人。".repeat(12),person:"陈二",time:"昨天"})})},{title:"只读文章",note:"保留互动数量，点赞、收藏和评论均不可操作。",wide:!1,children:e.jsx("div",{className:"site-business-demo",children:e.jsx(n,{readOnly:!0})})}],fit:["公告或知识库摘要","需要文章级点赞收藏"],unfit:["短消息，用通知","结构化字段，用组合列表项"],rules:[["标题与摘要分行","便于快速浏览"],["作者和时间放在底部","不打断正文"],["点赞与打开文章分开","避免误跳转"]]};function ce(){return e.jsx(u,{guide:x})}export{ce as Page};
