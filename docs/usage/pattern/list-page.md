# 查询列表 ListPage

管理同一类对象：查询、浏览，对单条或多条执行操作

- 看效果：https://shanew923.github.io/design-system/#/pattern/list-page
- 场景规则：[list-page.md](../../business/list-page.md)

## 区块

从上到下、从外到内排列，每个区块链接到对应组件的用法。

- [页面容器](../business/page-container.md)：PageContainer
  - [页面标题和新建](../business/page-container.md)：标题旁只有一个主要按钮
  - [白色卡片](../component/card.md)：Card
    - [状态筛选](../component/tabs.md)：Tabs
    - [筛选栏](../component/field.md)：Input、Select、Button
    - [表格工具栏](../business/table-toolbar.md)：TableToolbar
    - [表格](../component/table.md)：Table
    - [分页](../component/pagination.md)：Pagination
- [弹窗表单](../business/modal-form.md)：点“新建客户”打开
- [抽屉详情](../business/detail-drawer.md)：点客户名称打开

## 状态

| 状态 | 说明 |
| --- | --- |
| 正常 | 有数据，可以查询、勾选和编辑。 |
| 加载 | 表格上显示加载图标，旧数据保留到新数据回来。 |
| 空 | 从没有过数据，给出“新建客户”。 |
| 出错 | 表格里显示“加载失败”和“重试”，筛选栏照常可用。 |

## 交互

| 操作 | 结果 |
| --- | --- |
| 改状态标签 | 立即查询，回到第 1 页，清空已勾选的项。 |
| 改筛选条件 | 点“查询”或按回车才查询。条件多，改一项查一次会频繁刷新。 |
| 点重置 | 条件恢复默认，并立即查询。 |
| 勾选 | 出现批量操作和已选数量。翻页后保留，可以跨页选。 |
| 翻页 | 回到表格顶部，已勾选的项还在。 |
| 刷新页面或分享链接 | 筛选条件和页码写在地址里，打开后还是同一个结果。 |
| 点客户名称 | 在抽屉里看详情，关闭后列表位置不变。 |
| 删除 | 先确认，默认选中“取消”。成功后提示“已删除”并刷新列表。 |

## 边界数据

| 情况 | 处理 |
| --- | --- |
| 筛选后没有结果 | “没有符合条件的结果”和“清除筛选” |
| 从没有过数据 | “暂无客户”和“新建客户” |
| 名称很长 | 一行显示不下时省略，悬停看全名 |
| 列很多 | 横向滚动，操作列固定在右侧 |
| 字段没有值 | 显示 - |
| 超过 10 页 | 分页里出现“前往”，可以直接跳页 |

## 什么时候换别的页面

| 情况 | 用 | 原因 |
| --- | --- | --- |
| 筛选条件 3 个以上，经常组合查 | 查询列表 | 条件一次摆开，改完统一查询 |
| 筛选条件 1～2 个，主要切换常用范围 | 基础表格 | 点了就查，表格能多显示几行 |
| 只有几条，不用筛选 | 描述列表 | 不需要完整的列表功能 |

## 接入时替换和检查

- 接上我的接口：request 收到页码和条件，返回 list、total
- 传入这些内容：
- 做完检查正常、加载、空、出错四种状态，再切到暗色看一遍

## 直接用模板

传入标题、列、筛选条件和接口就能得到完整的查询列表。上面的交互和四种状态由模板负责，不用重写。

```tsx
import { useEffect } from 'react';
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
  id: `D${1001 + i}`,
  name: `${types[i % 3]} ${i + 1} 号`,
  status: statuses[i % 3].value,
  type: types[i % 3],
  owner: owners[(i * 2) % 3],
  price: i % 9 ? 1200 + ((i * 379) % 8000) : undefined,
  boughtAt: `2026-0${1 + (i % 9)}-15`,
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
  const added = { status: 'idle', boughtAt: '2026-12-01', id: `D${nextId++}` };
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
```

## 属性

### ListTemplate

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `title`（必填） | `string` | - | 页面标题，与菜单名称一致 |
| `objectName`（必填） | `string` | - | 对象名称，用在「新建{对象}」「暂无{对象}」和删除确认里 |
| `unit` | `string` | `个` | 对象的量词，用在批量删除的确认里 |
| `rowKey` | `keyof T & string` | `id` | 数据里唯一标识一条记录的字段 |
| `nameKey` | `keyof T & string` | `name` | 名称字段。这一列不能隐藏，点名称查看详情，删除确认里也写它 |
| `columns`（必填） | `ListColumn<T>[]` | - | 表格的列，操作列由模板添加 |
| `request`（必填） | `(query: ListQuery) => Promise<{ list: T[]; total: number }>` | - | 查询数据，返回当前页的记录和总数。抛出错误时显示「加载失败」和「重试」。 条件、页码和排序变化时自动调用 |
| `statuses` | `ListStatus[]` | - | 状态选项，显示为表格上方的标签页，「全部」由模板添加 |
| `searchLabel` | `string` | - | 搜索框能搜的内容，如「设备名称或编号」；不传就不显示搜索框 |
| `filters` | `ListFilter[]` | `[]` | 筛选条件，常用的 2～4 个直接显示，其余设 more 收起 |
| `renderForm` | `(context: ListFormContext<T>) => ReactNode` | - | 新建和编辑的表单，一般是弹窗或抽屉。传了就显示「新建」和行内的「编辑」 |
| `renderDetail` | `(context: ListDetailContext<T>) => ReactNode` | - | 查看详情，一般是抽屉。传了以后名称可以点击 |
| `onCreate` | `(() => void) \| false` | - | 点「新建」时执行，用于跳转到表单页；不传就打开 renderForm。没有新建权限时传 false |
| `onEdit` | `((record: T) => void) \| false` | - | 点「编辑」时执行，用于跳转到表单页；不传就打开 renderForm。没有编辑权限时传 false |
| `onDelete` | `(keys: (string \| number)[]) => Promise<unknown>` | - | 删除记录，单条和批量共用，确认由模板负责；抛出错误时提示删除失败。不传就不显示删除 |
| `deleteNote` | `string` | `删除后不可恢复。` | 删除确认里写的后果 |
| `onExport` | `(query: ListQuery, keys?: (string \| number)[]) => void` | - | 导出。勾选后导出所选，keys 是勾选的记录；导出全部时没有 keys，按 query 的条件导出 |
| `rowActions` | `(record: T) => ReactNode` | - | 其他行内操作，放在编辑和删除之间，用迷你文字按钮，连同编辑和删除最多 3 个 |
| `batchActions` | `(keys: (string \| number)[]) => ReactNode` | - | 其他批量操作，放在导出和删除之间，用小号按钮 |
| `actionWidth` | `number` | `120` | 操作列的宽度，增加行内操作时调大 |
| `tableWidth` | `number` | - | 表格内容的最小宽度，超出时横向滚动；默认按各列宽度计算 |
| `reloadKey` | `unknown` | - | 值变化时重新查询，用于页面以外的操作改了数据 |
| `loading` | `boolean` | - | 额外的加载状态 |
| `syncUrl` | `boolean` | `true` | 把条件、页码和排序写进页面地址，刷新和分享时保留 |
| `urlPrefix` | `string` | `''` | 地址参数的前缀，一个页面有多个列表时用来区分 |
| `className` | `string` | - | 自定义类名 |
| `style` | `CSSProperties` | - | 自定义样式 |

### ListTemplate.columns

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `title`（必填） | `string` | - | 列名 |
| `dataIndex`（必填） | `string` | - | 对应数据里的字段 |
| `kind` | `status \| person \| money \| number` | - | 常见内容的写法：状态标签、头像加姓名、金额、数字。金额和数字自动右对齐。 其他内容用 render 自己写 |
| `sortable` | `boolean` | - | 可以按这一列排序，排序条件随查询一起传给 request |
| `defaultHidden` | `boolean` | - | 默认不显示，可以在列设置里打开 |

### ListTemplate.filters

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `key`（必填） | `string` | - | 条件的键，作为查询参数和地址参数的名称 |
| `label`（必填） | `string` | - | 条件名称，占位文字由它生成，如「请选择类型」 |
| `type` | `select \| input \| dateRange` | `select` | 控件类型：下拉选择、文字输入、日期范围 |
| `options` | `(string \| { label: string; value: string })[]` | - | 下拉选项 |
| `more` | `boolean` | - | 不常用的条件，收进「展开」 |
| `width` | `number` | `160` | 控件宽度，日期范围默认 240 |

### ListTemplate.statuses

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value`（必填） | `string` | - | 状态的值，与数据里的一致 |
| `label`（必填） | `string` | - | 显示的名称 |
| `color` | `string` | - | 标签颜色，如 green、red、orange、arcoblue、gray |

### ListTemplate.request

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `page`（必填） | `number` | - | 当前页码，从 1 开始 |
| `pageSize`（必填） | `number` | - | 每页条数 |
| `keyword`（必填） | `string` | - | 搜索框里的关键词，没有填写时是空字符串 |
| `status` | `string` | - | 选中的状态，选「全部」时没有值 |
| `filters`（必填） | `Record<string, string \| undefined>` | - | 其余筛选条件，键是条件的 key；日期范围拆成 {key}From 和 {key}To |
| `sortField` | `string` | - | 排序的列，没有排序时没有值 |
| `sortOrder` | `ascend \| descend` | - | 排序方向，ascend 升序，descend 降序 |

### ListTemplate.renderForm

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `visible`（必填） | `boolean` | - | 是否打开 |
| `record` | `T` | - | 正在编辑的记录，新建时没有值 |
| `onClose`（必填） | `() => void` | - | 关闭表单 |
| `onSaved`（必填） | `() => void` | - | 保存成功后调用，刷新列表 |

### ListTemplate.renderDetail

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `visible`（必填） | `boolean` | - | 是否打开 |
| `record`（必填） | `T` | - | 正在查看的记录 |
| `onClose`（必填） | `() => void` | - | 关闭详情 |
| `onPrev` | `() => void` | - | 看上一条，已是第一条时没有值 |
| `onNext` | `() => void` | - | 看下一条，已是最后一条时没有值 |
| `onEdit` | `() => void` | - | 编辑这一条，没有编辑功能时没有值 |
| `onDelete` | `() => void` | - | 删除这一条，会先确认；没有删除功能时没有值 |
