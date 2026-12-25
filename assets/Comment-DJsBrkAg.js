import{j as e,aK as o,aL as i}from"./Story-BymA7jlQ.js";import{u as n,a as m,C as s}from"./CommentExamples-BxqOmX1D.js";import"./index-BWOhD90a.js";import"./index-C0qK5ob3.js";import"./index-tOPzimAi.js";import"./index-W2bWa8KS.js";function r(){const{actions:a,replies:t}=n("林宁",83,3);return e.jsx(m,{className:"comment-example",style:{maxWidth:320},avatar:e.jsx(o,{size:32,children:e.jsx("img",{alt:"",src:i[1]})}),author:"林宁",datetime:"昨天 16:20",content:"上海仓的 8 笔订单几点揽收？",actions:a,children:t})}const c=`import { useState } from 'react';
import { Avatar, Button, Comment } from '@ds/react-arco';

export default function Example() {
  const [liked, setLiked] = useState(false);
  return (
    <Comment
      avatar={<Avatar size={32}>林</Avatar>}
      author="林宁"
      datetime="昨天 16:20"
      content="上海仓的 8 笔订单几点揽收？"
      actions={[
        <Button key="like" type="text" size="mini" aria-pressed={liked} onClick={() => setLiked(!liked)}>
          {liked ? '已赞' : '点赞'}
        </Button>,
        <Button key="reply" type="text" size="mini">
          回复
        </Button>,
      ]}
    />
  );
}
`,p=[["时间靠左 · 操作靠左",{datetime:"left",actions:"left"}],["时间靠右 · 操作靠左",{datetime:"right",actions:"left"}],["时间靠左 · 操作靠右",{datetime:"left",actions:"right"}],["时间靠右 · 操作靠右",{datetime:"right",actions:"right"}]],C={name:"Comment",source:"import { Comment } from '@ds/react-arco';",preview:e.jsx(r,{}),code:c,note:"用 actions 放置点赞、收藏和回复。回复内容嵌套在原评论下，保留头像、姓名和时间。",skip:["基础评论","右对齐"],groups:[{minWidth:284,interactive:!0,prop:"align",title:"时间与操作区对齐",items:p.map(([a,t])=>[a,`<Comment avatar={photo} author="林宁"
  datetime="昨天 16:20" content={content}
  actions={actions} align={{
    datetime: "${t.datetime}", actions: "${t.actions}"
  }} />`,e.jsx(s,{align:t})])}]};export{C as default};
