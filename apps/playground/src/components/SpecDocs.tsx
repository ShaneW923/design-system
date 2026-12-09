/** 首批八个规格组件的展示内容；Internal 规格、实测与旧示例均保留。 */
import { useState } from 'react';
import {
  Button, Checkbox, DatePicker, Input, InputNumber, Pagination, Radio, Select, Space, Switch, Table, Tag, Tooltip,
} from '@ds/react-arco';
import { IconDelete, IconDownload, IconPlus, IconSearch } from '@ds/react-arco/icon';
import {
  buttonSpec, checkboxSpec, controlSizeOrder, controlSizes, fieldSpec, paginationSpec, switchSpec,
  tableDensities, tableDensityOrder, tableSpec, tagAccents, tagColorAlias, tagSpec,
} from '@ds/spec';
import { Demo, DocPage } from './DocPage';

const options = ['选项一', '选项二', '选项三'];

function ButtonStates() {
  const [loading, setLoading] = useState(true);
  return <Space wrap size={16}>
    <Button type="primary" disabled>主要按钮</Button><Button disabled>次要按钮</Button><Button type="text" disabled>文字按钮</Button>
    <Button type="primary" loading={loading}>保存</Button>
    <Button type="text" onClick={() => setLoading(!loading)}>{loading ? '结束加载' : '查看加载'}</Button>
  </Space>;
}

export function ButtonDoc() {
  return <DocPage category="通用" title="按钮 Button" desc={buttonSpec.description} spec={buttonSpec}>
    <Demo id="basic" title="基本用法" desc="按操作的重要程度选择样式，同一组操作只突出一个主要按钮。">
      <Space wrap size={16}>
        <Button type="primary">主要按钮</Button><Button>次要按钮</Button><Button type="outline">线框按钮</Button><Button type="dashed">虚线按钮</Button><Button type="text">文字按钮</Button>
      </Space>
    </Demo>
    <Demo id="sizes" title="尺寸" desc="四档高度 24 / 28 / 32 / 36，默认 32；同一行的操作使用相同尺寸。">
      <Space wrap size={16}>{controlSizeOrder.map((size) => <Button key={size} size={size} type="primary">{controlSizes[size].label} · {controlSizes[size].height}</Button>)}</Space>
    </Demo>
    <Demo id="states" title="禁用与加载" desc="禁用表示当前无法操作，加载表示正在处理。可以切换查看加载状态。"><ButtonStates /></Demo>
    <Demo id="icons" title="图标按钮" desc="文字前可配辅助图标；只有图标时，悬停或聚焦可查看操作名称。">
      <Space wrap size={16}><Button type="primary" icon={<IconPlus />}>新建</Button><Button icon={<IconDownload />}>下载</Button><Tooltip content="搜索"><Button icon={<IconSearch />} aria-label="搜索" /></Tooltip></Space>
    </Demo>
    <Demo id="danger" title="危险操作" desc="默认使用次要或线框危险按钮；实底危险按钮用于二次确认。">
      <Space wrap size={16}><Button status="danger" icon={<IconDelete />}>删除</Button><Button type="outline" status="danger">停用</Button><Button type="primary" status="danger">确认删除</Button></Space>
    </Demo>
    <Demo id="group" title="操作组合" desc="一组操作靠在一起，主要按钮统一放在最右侧。"><Space><Button>取消</Button><Button type="primary">保存</Button></Space></Demo>
  </DocPage>;
}

export function FieldDoc() {
  return <DocPage category="数据输入" title="输入类 Field" desc={fieldSpec.description} spec={fieldSpec}>
    <Demo id="basic" title="基本用法" desc="根据内容选择输入框、选择器、数字或日期控件；可以直接输入和选择。">
      <div className="pg-demo-row"><Input aria-label="名称" placeholder="请输入名称" style={{ width: 180 }} /><Select aria-label="类型" placeholder="请选择类型" options={options} style={{ width: 160 }} /><InputNumber aria-label="数量" placeholder="请输入数量" style={{ width: 140 }} /><DatePicker aria-label="日期" style={{ width: 180 }} /></div>
    </Demo>
    <Demo id="sizes" title="尺寸" desc="四种输入控件共用四档高度，同一行使用相同档位。">
      {controlSizeOrder.map((size) => <div className="pg-demo-row" key={size}>
        <span className="pg-muted" style={{ width: 80 }}>{controlSizes[size].label} · {controlSizes[size].height}</span>
        <Input size={size} placeholder="请输入名称" style={{ width: 160 }} /><Select size={size} placeholder="请选择类型" options={options} style={{ width: 140 }} /><InputNumber size={size} placeholder="数量" style={{ width: 100 }} /><DatePicker size={size} style={{ width: 160 }} />
      </div>)}
    </Demo>
    <Demo id="states" title="禁用状态" desc="禁用时保留内容，降低文字和控件的强调程度。">
      <div className="pg-demo-row"><Input disabled defaultValue="名称示例" style={{ width: 180 }} /><Select disabled defaultValue="选项一" options={options} style={{ width: 160 }} /><InputNumber disabled defaultValue={20} style={{ width: 140 }} /><DatePicker disabled defaultValue="2026-12-08" style={{ width: 180 }} /></div>
    </Demo>
    <Demo id="validation" title="错误与警告" desc="错误表示校验不通过，警告表示可以提交但需要注意；表单中配合具体的提示文字。">
      <div className="pg-demo-row"><Input status="error" defaultValue="校验错误" aria-label="错误示例" style={{ width: 220 }} /><Input status="warning" defaultValue="校验警告" aria-label="警告示例" style={{ width: 220 }} /></div>
    </Demo>
    <Demo id="textarea" title="多行与清除" desc="长文本使用多行输入，允许清除的输入框可快速重新填写。">
      <Space direction="vertical" style={{ width: '100%' }}><Input allowClear defaultValue="可清除的内容" style={{ width: 280 }} /><Input.TextArea placeholder="请输入备注" style={{ maxWidth: 480 }} /></Space>
    </Demo>
  </DocPage>;
}

function ChoiceSelection() {
  const [selected, setSelected] = useState<(string | number)[]>(['a']);
  return <Space direction="vertical" size={20}>
    <Checkbox indeterminate={selected.length > 0 && selected.length < 3} checked={selected.length === 3} onChange={(checked) => setSelected(checked ? ['a', 'b', 'c'] : [])}>全选</Checkbox>
    <Checkbox.Group value={selected} onChange={setSelected} options={[{ label: '选项 A', value: 'a' }, { label: '选项 B', value: 'b' }, { label: '选项 C', value: 'c' }]} />
  </Space>;
}

export function CheckboxDoc() {
  return <DocPage category="数据输入" title="复选框 / 单选框 Checkbox / Radio" desc={checkboxSpec.description} spec={checkboxSpec}>
    <Demo id="basic" title="基本用法" desc="多选用复选框，互斥选择用单选框；点击文字也能改变选项。">
      <Space direction="vertical" size={24}><Checkbox.Group defaultValue={['a']} options={[{ label: '选项 A', value: 'a' }, { label: '选项 B', value: 'b' }]} /><Radio.Group defaultValue="a" options={[{ label: '选项 A', value: 'a' }, { label: '选项 B', value: 'b' }]} /></Space>
    </Demo>
    <Demo id="indeterminate" title="全选与半选" desc="部分子项被选中时，全选项显示半选；可以切换子项查看变化。"><ChoiceSelection /></Demo>
    <Demo id="states" title="禁用状态" desc="禁用后仍需看清是否选中，选中与未选中保留不同的标记。">
      <Space direction="vertical" size={24}><Space wrap size={24}><Checkbox disabled>未选禁用</Checkbox><Checkbox disabled defaultChecked>选中禁用</Checkbox><Checkbox disabled indeterminate>半选禁用</Checkbox></Space><Space wrap size={24}><Radio disabled>未选禁用</Radio><Radio disabled checked>选中禁用</Radio></Space></Space>
    </Demo>
  </DocPage>;
}

export function SwitchDoc() {
  return <DocPage category="数据输入" title="开关 Switch" desc={switchSpec.description} spec={switchSpec} usage={[...switchSpec.rules!, '默认尺寸用于表单和设置页，小号用于表格行内。']}>
    <Demo id="basic" title="基本用法" desc="点击开关立即切换设置；旁边的文字描述开启时的状态。"><Space size={32}><Space><Switch aria-label="接收通知" defaultChecked />接收通知</Space><Space><Switch aria-label="自动更新" />自动更新</Space></Space></Demo>
    <Demo id="sizes" title="尺寸" desc="默认高度 24，小号高度 16；圆点与轨道保持完整。"><Space size={32}><Space><Switch defaultChecked />默认</Space><Space><Switch size="small" defaultChecked />小号</Space></Space></Demo>
    <Demo id="states" title="禁用状态" desc="开启与关闭都保留原有颜色，整体不透明度降为 45%。"><Space size={32}><Space><Switch disabled />关闭禁用</Space><Space><Switch disabled defaultChecked />开启禁用</Space></Space></Demo>
  </DocPage>;
}

const tagColor = (accent: string) => Object.keys(tagColorAlias).find((key) => tagColorAlias[key] === accent)!;
export function TagDoc() {
  return <DocPage category="数据展示" title="标签 Tag" desc={tagSpec.description} spec={tagSpec}>
    <Demo id="basic" title="基本用法" desc="用标签标记状态或关键词，默认浅底无边框。"><Space wrap size={12}><Tag>默认标签</Tag><Tag color="arcoblue">进行中</Tag><Tag color="green">已完成</Tag><Tag color="orange">待处理</Tag><Tag color="red">异常</Tag></Space></Demo>
    <Demo id="colors" title="颜色" desc="状态色保持固定含义，其他强调色用于分类。"><Space wrap size={12}>{tagAccents.map((accent) => <Tag key={accent.key} color={tagColor(accent.key)}>{accent.label}</Tag>)}</Space></Demo>
    <Demo id="bordered" title="描边" desc="需要更强的边界区分时增加描边，文字和浅底延续同一套颜色。"><Space wrap size={12}><Tag bordered>默认</Tag>{tagAccents.map((accent) => <Tag key={accent.key} bordered color={tagColor(accent.key)}>{accent.label}</Tag>)}</Space></Demo>
    <Demo id="sizes" title="尺寸" desc="四档高度 20 / 24 / 28 / 32；表格状态用小号，卡片和详情用默认档。"><Space wrap size={16}>{tagSpec.sizes.map((size) => <Tag key={size.size} size={size.size as 'small'} color="arcoblue">{size.label} · {size.values.height}</Tag>)}</Space></Demo>
    <Demo id="closable" title="可关闭标签" desc="已选项可通过关闭按钮移除；点击关闭查看效果。"><Space size={12}><Tag closable>已选项一</Tag><Tag closable>已选项二</Tag></Space></Demo>
  </DocPage>;
}

const tableData = [
  { key: '1', name: '{对象}名称一', status: '进行中', owner: '张三', amount: 12345.6 },
  { key: '2', name: '{对象}名称二', status: '已完成', owner: '李四', amount: 980 },
  { key: '3', name: '{对象}名称三', status: '待处理', owner: '王五', amount: 5600 },
];
const tableColumns = [
  { title: '名称', dataIndex: 'name', width: 180 },
  { title: '状态', dataIndex: 'status', width: 120, render: (status: string) => <Tag size="small" color={status === '已完成' ? 'green' : status === '待处理' ? 'orange' : 'arcoblue'}>{status}</Tag> },
  { title: '负责人', dataIndex: 'owner', width: 120 },
  { title: '金额', dataIndex: 'amount', width: 160, align: 'right' as const, sorter: (a: typeof tableData[number], b: typeof tableData[number]) => a.amount - b.amount, render: (amount: number) => `¥${amount.toLocaleString('zh-CN', { minimumFractionDigits: 2 })}` },
];

export function TableDoc() {
  return <DocPage category="数据展示" title="表格 Table" desc={tableSpec.description} spec={tableSpec}>
    <Demo id="basic" title="基本用法" desc="默认适中密度，仅保留横线；金额右对齐，可点击金额表头排序。"><Table columns={tableColumns} data={tableData} pagination={false} /></Demo>
    <Demo id="density" title="三档密度" desc="行高含 1px 分割线；紧凑 38、适中 46、宽松 54，默认适中。"><Space direction="vertical" size={24} style={{ width: '100%' }}>{tableDensityOrder.map((density) => <div key={density}><p className="pg-muted">{tableDensities[density].label} · {tableDensities[density].rowHeight}</p><Table density={density} columns={tableColumns} data={tableData.slice(0, 2)} pagination={false} /></div>)}</Space></Demo>
    <Demo id="selection" title="行选择" desc="勾选后整行显示浅品牌色；可以通过表头全选。"><Table columns={tableColumns} data={tableData} pagination={false} rowSelection={{ type: 'checkbox' }} /></Demo>
    <Demo id="stripe" title="斑马纹" desc="列多、需横向阅读的宽表使用斑马纹，并保留横线。"><Table stripe columns={tableColumns} data={tableData} pagination={false} /></Demo>
    <Demo id="borders" title="单元格分割线" desc="交叉对比、逐格查看时增加竖线。"><Table border={{ cell: true }} columns={tableColumns} data={tableData} pagination={false} /></Demo>
    <Demo id="fixed" title="固定列" desc="横向滚动时固定名称和操作列，保留定位信息。"><Table columns={[{ ...tableColumns[0], fixed: 'left' }, ...tableColumns.slice(1), { title: '备注', dataIndex: 'note', width: 300 }, { title: '操作', fixed: 'right', width: 100, render: () => <Button type="text" size="mini">编辑</Button> }]} data={tableData} scroll={{ x: 1000 }} pagination={false} /></Demo>
  </DocPage>;
}

const pagedRows = Array.from({ length: 500 }, (_, index) => ({ key: String(index), name: `{对象}名称 ${index + 1}`, owner: '张三' }));
export function PaginationDoc() {
  return <DocPage category="导航" title="分页 Pagination" desc={paginationSpec.description} spec={paginationSpec}>
    <Demo id="basic" title="基本用法" desc="统一高度 28，页码无边框，当前页使用浅品牌底。可以点击切换页码。"><Pagination total={160} defaultCurrent={2} /></Demo>
    <Demo id="table" title="表格下方" desc="与表格间距 16，总条数放最左；默认每页 20 条，超过 10 页显示跳转。"><Table columns={[{ title: '名称', dataIndex: 'name' }, { title: '负责人', dataIndex: 'owner' }]} data={pagedRows} pagination={{ sizeOptions: [10, 20, 50, 100] }} scroll={{ y: 200 }} /></Demo>
    <Demo id="short" title="少量数据" desc="页数不超过 10 页时隐藏跳转，只有一页也保留页码与前后翻页。"><Space direction="vertical" size={24}><Pagination total={60} /><Pagination total={10} /></Space></Demo>
    <Demo id="simple" title="简洁分页" desc="弹窗、抽屉、卡片里的小列表使用简洁分页，不显示每页条数和跳转。"><Pagination simple total={100} /></Demo>
  </DocPage>;
}

export function SizesDoc() {
  return <DocPage category="通用" title="控件尺寸 Sizes" desc="按钮和输入类共用四档高度；按场景选择，同一行保持一致。" usage={[
    '无特殊理由使用默认档 32，避免同一页面出现过多尺寸。',
    '同一行的按钮、输入框和选择器使用同一档，保持对齐。',
    '分页统一使用 28；标签、开关和表格按各自的尺寸规格选择。',
  ]} specification={<div className="pg-doc-table"><table className="pg-table"><thead><tr><th>档位</th><th>高度</th><th>使用场景</th></tr></thead><tbody>{controlSizeOrder.map((size) => <tr key={size}><td>{controlSizes[size].label}</td><td>{controlSizes[size].height}px</td><td>{controlSizes[size].usage}</td></tr>)}</tbody></table></div>}>
    <Demo id="basic" title="四档尺寸" desc="每档高度相差 4px，迷你 24、小 28、默认 32、大 36。">{controlSizeOrder.map((size) => <div className="pg-demo-row" key={size}><span className="pg-muted" style={{ width: 80 }}>{controlSizes[size].label} · {controlSizes[size].height}</span><Button size={size} type="primary">操作</Button><Input size={size} placeholder="请输入名称" style={{ width: 180 }} /><Select size={size} options={options} placeholder="请选择类型" style={{ width: 160 }} /></div>)}</Demo>
    <Demo id="alignment" title="同一行对齐" desc="筛选栏使用小号 28，输入与操作的高度保持一致。"><div className="pg-demo-row"><Input size="small" placeholder="搜索名称" style={{ width: 220 }} /><Select size="small" options={options} placeholder="请选择类型" style={{ width: 160 }} /><Button size="small" type="primary">查询</Button><Button size="small">重置</Button></div></Demo>
    <Demo id="exceptions" title="独立尺寸" desc="标签、开关与分页保留自己的尺寸，不套用按钮和输入类的四档高度。"><Space wrap size={24}><Tag size="small" color="green">小号标签 · 20</Tag><Space><Switch size="small" defaultChecked />小号开关 · 16</Space><Pagination total={60} /></Space></Demo>
  </DocPage>;
}
