import{j as t,aM as a}from"./Story-DSuaXLQp.js";import{U as i}from"./upload-CzAQwF0T.js";import"./index-z4O74vO7.js";import"./index-s34Q39AQ.js";import"./index-DTvi_It3.js";import"./index-BzzjlyvS.js";import"./index-BIIIwKqz.js";import"./index-Dw7uWXRp.js";import"./image-preview-group-DgwZ02HC.js";import"./index-CfiXYlpc.js";function o(){return t.jsx("div",{style:{width:"100%",maxWidth:320},children:t.jsx(i,{style:{width:"100%",maxWidth:320},autoUpload:!1,accept:".xlsx",tip:"限选一个本地 .xlsx 文件",limit:1})})}const l=`import { Upload } from '@ds/react-arco';

export default function Example() {
  return (
    <div style={{ width: '100%', maxWidth: 320 }}>
      <Upload
        style={{ width: '100%', maxWidth: 320 }}
        autoUpload={false}
        accept=".xlsx"
        tip="限选一个本地 .xlsx 文件"
        limit={1}
      />
    </div>
  );
}
`,p=[{uid:"alpine",name:"雪山晨光.webp",status:"done",url:a("alpine")},{uid:"coast",name:"碧海礁岸.webp",status:"done",url:a("coast")}],U={name:"Upload",source:"import { Upload } from '@ds/react-arco';",sample:'<Upload style={{width:"100%",maxWidth:320}} autoUpload={false} accept=".xlsx" tip="限选一个本地 .xlsx 文件" limit={1} />',preview:t.jsx(o,{}),code:l,note:"先查看已选文件，不自动发送。",groups:[{interactive:!0,minWidth:292,prop:"listType",title:"文件列表",items:["text","picture-card"].map(e=>[e==="text"?"附件列表":"图片卡片",`<Upload listType="${e}" defaultFileList={files} autoUpload={false} accept="image/*" imagePreview />`,t.jsx("div",{children:t.jsx(i,{style:e==="text"?{width:"100%"}:void 0,listType:e,defaultFileList:p,accept:"image/*",imagePreview:!0,autoUpload:!1})})])}]};export{U as default};
