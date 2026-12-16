import{j as t}from"./Story-BkPn2XHg.js";import{U as o}from"./upload-CeESPuPh.js";import"./index-CXSoDnJb.js";import"./index-DekB6QnZ.js";import"./index-DNaxCEE3.js";import"./index-DBjEadFr.js";import"./index-xglGlTmw.js";import"./index-DDgTFdrl.js";import"./image-preview-group-DaHFxNkq.js";function a(){return t.jsx("div",{children:t.jsx(o,{style:{width:226},autoUpload:!1,accept:".xlsx",tip:"限选一个本地 .xlsx 文件",limit:1})})}const p=`import { Upload } from '@ds/react-arco';

export default function Example() {
  return (
    <div>
      <Upload
        style={{ width: 226 }}
        autoUpload={false}
        accept=".xlsx"
        tip="限选一个本地 .xlsx 文件"
        limit={1}
      />
    </div>
  );
}
`,u={name:"Upload",source:"import { Upload } from '@ds/react-arco';",sample:'<Upload style={{width:226}} autoUpload={false} accept=".xlsx" tip="限选一个本地 .xlsx 文件" limit={1} />',preview:t.jsx(a,{}),code:p,note:"先查看已选文件，不自动发送。",groups:[{prop:"listType",title:"文件列表",items:[["附件","<Upload autoUpload={false} />",t.jsx(o,{autoUpload:!1})],["图片",'<Upload listType="picture-card" autoUpload={false} />',t.jsx(o,{listType:"picture-card",autoUpload:!1})]]}]};export{u as default};
