import{j as e}from"./Story-qSltfjsK.js";import{PatternPage as t}from"./PatternPage-D6fFvle4.js";import"./DocPage-CM7g6hoX.js";import"./document-B5AMh8lQ.js";import"./follow-CnpPpc0A.js";import"./button-C8aN2o_-.js";import"./Properties-CVDrCsNt.js";import"./props-PI5dLeEb.js";import"./Fold-BRqWB6PB.js";import"./Article-DcA0LUAq.js";import"./PatternSwitch-CaY_oD4r.js";import"./index-CcLKug2y.js";import"./index-IvzEErQ6.js";import"./index-CPp0iz_L.js";const s=`import { useEffect } from 'react';
import { Form, Input, Message, Modal, Select, Tag } from '@ds/react-arco';
import { DetailDrawer, ListTemplate, Person } from '@ds/business';
import type { ListColumn, ListFilter, ListFormContext, ListQuery, ListStatus } from '@ds/business';

interface Device {
  id: string;
  name: string;
  status: string;
  type: string;
  owner: string;
  price?: number;
  boughtAt: string;
}

const types = ['笔记本', '显示器', '打印机'];
const owners = ['林一', '陈二', '周三'];

const statuses: ListStatus[] = [
  { value: 'using', label: '使用中', color: 'arcoblue' },
  { value: 'idle', label: '闲置', color: 'gray' },
  { value: 'repair', label: '维修中', color: 'orange' },
];

const filters: ListFilter[] = [
  { key: 'type', label: '类型', options: types },
  { key: 'owner', label: '负责人', options: owners },
  { key: 'bought', label: '购买日期', type: 'dateRange', more: true },
];

const columns: ListColumn<Device>[] = [
  { title: '设备名称', dataIndex: 'name', width: 220, ellipsis: true },
  { title: '设备编号', dataIndex: 'id', width: 120 },
  { title: '状态', dataIndex: 'status', width: 100, kind: 'status' },
  { title: '类型', dataIndex: 'type', width: 100 },
  { title: '负责人', dataIndex: 'owner', width: 120, kind: 'person' },
  { title: '购买价格', dataIndex: 'price', width: 140, kind: 'money', sortable: true },
  { title: '购买日期', dataIndex: 'boughtAt', width: 130, sortable: true },
];

// 以下三个函数换成你的接口。这里用一份内存数据代替，保证示例能直接运行
let devices: Device[] = Array.from({ length: 46 }, (_, i) => ({
  id: \`D\${1001 + i}\`,
  name: \`\${types[i % 3]} \${i + 1} 号\`,
  status: statuses[i % 3].value,
  type: types[i % 3],
  owner: owners[(i * 2) % 3],
  price: i % 9 ? 1200 + ((i * 379) % 8000) : undefined,
  boughtAt: \`2026-0\${1 + (i % 9)}-15\`,
}));

async function queryDevices({ page, pageSize, keyword, status, filters, sortField, sortOrder }: ListQuery) {
  const { type, owner, boughtFrom, boughtTo } = filters;
  const found = devices.filter(
    (d) =>
      (d.name + d.id).includes(keyword) &&
      (!status || d.status === status) &&
      (!type || d.type === type) &&
      (!owner || d.owner === owner) &&
      (!boughtFrom || d.boughtAt >= boughtFrom) &&
      (!boughtTo || d.boughtAt <= boughtTo),
  );
  if (sortField) {
    const value = (d: Device) => d[sortField as 'price' | 'boughtAt'] ?? '';
    found.sort((a, b) => (value(a) > value(b) ? 1 : -1) * (sortOrder === 'ascend' ? 1 : -1));
  }
  return { list: found.slice((page - 1) * pageSize, page * pageSize), total: found.length };
}

let nextId = 1001 + devices.length;
async function saveDevice(values: Partial<Device>, id?: string) {
  const added = { status: 'idle', boughtAt: '2026-12-01', id: \`D\${nextId++}\` };
  if (id) devices = devices.map((d) => (d.id === id ? { ...d, ...values } : d));
  else devices = [{ ...added, ...values } as Device, ...devices];
}

async function deleteDevices(ids: (string | number)[]) {
  devices = devices.filter((d) => !ids.includes(d.id));
}

function DeviceForm({ visible, record, onClose, onSaved }: ListFormContext<Device>) {
  const [form] = Form.useForm();
  useEffect(() => {
    if (!visible) return;
    form.resetFields();
    if (record) form.setFieldsValue(record);
  }, [visible, record, form]);

  async function submit() {
    // 没填对时，错误显示在字段下方
    const values = await form.validate().catch(() => null);
    if (!values) return;
    try {
      await saveDevice(values, record?.id);
    } catch {
      // 失败时弹窗不关闭，填写的内容保留
      Message.error('保存失败，请稍后重试');
      return;
    }
    Message.success('已保存');
    onClose();
    onSaved();
  }

  return (
    <Modal title={record ? '编辑设备' : '新建设备'} visible={visible} okText="保存" onOk={submit} onCancel={onClose}>
      <Form form={form} layout="vertical">
        <Form.Item label="设备名称" field="name" rules={[{ required: true }]}>
          <Input placeholder="请输入设备名称" maxLength={50} />
        </Form.Item>
        <Form.Item label="类型" field="type" rules={[{ required: true }]}>
          <Select placeholder="请选择类型" options={types} />
        </Form.Item>
        <Form.Item label="负责人" field="owner" rules={[{ required: true }]}>
          <Select placeholder="请选择负责人" options={owners} />
        </Form.Item>
      </Form>
    </Modal>
  );
}

function StatusTag({ value }: { value: string }) {
  const status = statuses.find((s) => s.value === value);
  return <Tag color={status?.color}>{status?.label}</Tag>;
}

export function DeviceList() {
  return (
    <ListTemplate<Device>
      title="设备管理"
      objectName="设备"
      unit="台"
      columns={columns}
      statuses={statuses}
      searchLabel="设备名称或编号"
      filters={filters}
      request={queryDevices}
      onDelete={deleteDevices}
      renderForm={(form) => <DeviceForm {...form} />}
      renderDetail={({ record, ...detail }) => (
        <DetailDrawer
          {...detail}
          discussion={false}
          record={{
            id: record.id,
            title: record.name,
            status: <StatusTag value={record.status} />,
            fields: [
              { label: '设备编号', value: record.id },
              { label: '类型', value: record.type },
              { label: '负责人', value: <Person name={record.owner} /> },
              { label: '购买日期', value: record.boughtAt },
            ],
          }}
        />
      )}
    />
  );
}
`,i="业务组件-查询列表--",o=[["default","正常","有数据，可以查询、勾选和编辑。"],["loading","加载","表格上显示加载图标，旧数据保留到新数据回来。"],["empty","空","从没有过数据，给出“新建客户”。"],["load-error","出错","表格里显示“加载失败”和“重试”，筛选栏照常可用。"]],r=[{name:"页面容器",note:"PageContainer",link:"/business/page-container",find:"body",children:[{name:"页面标题和新建",link:"/business/page-container",find:".ds-text-title-large",note:"标题旁只有一个主要按钮"},{name:"白色卡片",note:"Card",link:"/component/card",find:".arco-card",children:[{name:"状态筛选",note:"Tabs",link:"/component/tabs",find:".arco-tabs"},{name:"筛选栏",note:"Input、Select、Button",link:"/component/field",find:"#filter"},{name:"表格工具栏",note:"TableToolbar",link:"/business/table-toolbar",find:"#toolbar"},{name:"表格",note:"Table",link:"/component/table",find:".arco-table-container"},{name:"分页",note:"Pagination",link:"/component/pagination",find:".arco-pagination"}]}]},{name:"弹窗表单",note:"点“新建客户”打开",find:".ds-text-title-large + * button, #root .arco-btn-primary",link:"/business/modal-form"},{name:"抽屉详情",note:"点客户名称打开",find:"tbody .arco-link",link:"/business/detail-drawer"}],a=[["改状态标签","立即查询，回到第 1 页，清空已勾选的项。"],["改筛选条件","点“查询”或按回车才查询。条件多，改一项查一次会频繁刷新。"],["点重置","条件恢复默认，并立即查询。"],["勾选","出现批量操作和已选数量。翻页后保留，可以跨页选。"],["翻页","回到表格顶部，已勾选的项还在。"],["刷新页面或分享链接","筛选条件和页码写在地址里，打开后还是同一个结果。"],["点客户名称","在抽屉里看详情，关闭后列表位置不变。"],["删除","先确认，默认选中“取消”。成功后提示“已删除”并刷新列表。"]],n=[["筛选后没有结果","“没有符合条件的结果”和“清除筛选”"],["从没有过数据","“暂无客户”和“新建客户”"],["名称很长","一行显示不下时省略，悬停看全名"],["列很多","横向滚动，操作列固定在右侧"],["字段没有值","显示 -"],["超过 10 页","分页里出现“前往”，可以直接跳页"]],l=`做一个查询列表页：

1. 先读 https://shanew923.github.io/design-system/docs/DESIGN.md 和 https://shanew923.github.io/design-system/docs/business/list-page.md
2. 用 @ds/business 的 ListTemplate，写法和属性见 https://shanew923.github.io/design-system/docs/usage/pattern/list-page.md ，不从空白开始
3. 接上我的接口：request 收到页码和条件，返回 list、total
4. 传入这些内容：
   - 对象名称：项目
   - 筛选条件：关键词、状态、负责人、创建时间
   - 列：名称、编号、状态、负责人、预算、创建时间、操作
5. 保留交互，模板已经做好，不要重写
   - 改状态标签，立即查询，回到第 1 页，清空已勾选的项。
   - 改筛选条件，点“查询”或按回车才查询。条件多，改一项查一次会频繁刷新。
   - 点重置，条件恢复默认，并立即查询。
   - 勾选，出现批量操作和已选数量。翻页后保留，可以跨页选。
   - 翻页，回到表格顶部，已勾选的项还在。
   - 刷新页面或分享链接，筛选条件和页码写在地址里，打开后还是同一个结果。
   - 点客户名称，在抽屉里看详情，关闭后列表位置不变。
   - 删除，先确认，默认选中“取消”。成功后提示“已删除”并刷新列表。
6. 做完检查正常、加载、空、出错四种状态，再切到暗色看一遍`,d={title:"查询列表 ListPage",id:i,states:o,tree:r,actions:a,edges:n,recipe:l,template:{note:"传入标题、列、筛选条件和接口就能得到完整的查询列表。上面的交互和四种状态由模板负责，不用重写。",code:s,parts:["ListTemplate","ListTemplate.columns","ListTemplate.filters","ListTemplate.statuses","ListTemplate.request","ListTemplate.renderForm","ListTemplate.renderDetail"]},choices:[["筛选条件 3 个以上，经常组合查",e.jsx("b",{children:"查询列表"},"a"),"条件一次摆开，改完统一查询"],["筛选条件 1～2 个，主要切换常用范围",e.jsx("a",{className:"pg-doc-link",href:"#/pattern/basic-table",children:"基础表格"},"b"),"点了就查，表格能多显示几行"],["只有几条，不用筛选",e.jsx("a",{className:"pg-doc-link",href:"#/component/descriptions",children:"描述列表"},"c"),"不需要完整的列表功能"]]};function k(){return e.jsx(t,{guide:d})}export{k as ListPattern};
