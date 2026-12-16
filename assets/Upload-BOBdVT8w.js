import{j as t}from"./Story-D08SCmFM.js";import{U as o}from"./upload-I1OPv7Zz.js";import"./index-CZW8eI9H.js";import"./index-CCBOMJh2.js";import"./index-DHmEz4Yk.js";import"./index-Dsk85W17.js";import"./index-CkO2-C1y.js";import"./index-trnu2VHw.js";import"./image-preview-group-B4y9u62q.js";function a(){return t.jsx("div",{children:t.jsx(o,{style:{width:226},autoUpload:!1,accept:".xlsx",tip:"限选一个本地 .xlsx 文件",limit:1})})}const p=`import { Upload } from '@ds/react-arco';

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
