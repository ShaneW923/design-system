import{j as e,aK as o,aL as m}from"./Story-DSuaXLQp.js";import{u as n,a as s,C as i}from"./CommentExamples-BpaXFjbd.js";import"./index-CyIXZ-Af.js";import"./index-Dq5QBmbp.js";import"./index-Bm9aYQJ8.js";import"./index-DMzfvk5R.js";function r(){const{actions:a,replies:t}=n("林宁",83,3);return e.jsx(s,{className:"comment-example",style:{maxWidth:320},avatar:e.jsx(o,{size:32,children:e.jsx("img",{alt:"",src:m[1]})}),author:"林宁",datetime:"昨天 16:20",content:"上海仓的 8 笔订单几点揽收？",actions:a,children:t})}const c=`import { Avatar, Comment } from '@ds/react-arco';
import { avatars } from '../../../../playground/src/utils/demoAvatars';
import { useCommentActions } from '../../../../playground/src/stories/components/demos/CommentExamples';

export default function Example() {
  const { actions, replies } = useCommentActions('林宁', 83, 3);
  return (
    <Comment
      className="comment-example"
      style={{ maxWidth: 320 }}
      avatar={
        <Avatar size={32}>
          <img alt="" src={avatars[1]} />
        </Avatar>
      }
      author="林宁"
      datetime="昨天 16:20"
      content="上海仓的 8 笔订单几点揽收？"
      actions={actions}
    >
      {replies}
    </Comment>
  );
}
`,p=[["时间靠左 · 操作靠左",{datetime:"left",actions:"left"}],["时间靠右 · 操作靠左",{datetime:"right",actions:"left"}],["时间靠左 · 操作靠右",{datetime:"left",actions:"right"}],["时间靠右 · 操作靠右",{datetime:"right",actions:"right"}]],f={name:"Comment",source:"import { Comment } from '@ds/react-arco';",sample:'<Comment avatar={photo} author="林宁" datetime="昨天 16:20" content={content} actions={actions} />',preview:e.jsx(r,{}),code:c,note:"用 actions 放置点赞、收藏和回复。回复内容嵌套在原评论下，保留头像、姓名和时间。",groups:[{minWidth:284,interactive:!0,prop:"align",title:"时间与操作区对齐",items:p.map(([a,t])=>[a,`<Comment avatar={photo} author="林宁"
  datetime="昨天 16:20" content={content}
  actions={actions} align={{
    datetime: "${t.datetime}", actions: "${t.actions}"
  }} />`,e.jsx(i,{align:t})])}]};export{f as default};
