# 组合列表 Contracts

合同信息按首行、关键内容和备注分组，适合逐条查看与处理

- 看效果：https://shanew923.github.io/design-system/#/pattern/contracts
- 场景规则：[list-items.md](../../business/list-items.md)

## 区块

从上到下、从外到内排列，每个区块链接到对应组件的用法。

- [页面容器](../business/page-container.md)
  - [标题与操作](../business/page-container.md)
  - [快捷筛选](../business/quick-filter-bar.md)
  - [快捷视图](../business/quick-filter-bar.md)
  - [记录列表](../business/list-item.md)
  - [首条合同](../business/composite-list-item.md)
  - [合同首行](../business/composite-list-item.md)
  - [合同尾行](../business/composite-list-item.md)
  - [分页](../component/pagination.md)

## 状态

| 状态 | 说明 |
| --- | --- |
| 正常 | 浏览合同。 |
| 空 | 尚无合同。 |
| 加载 | 正在读取记录。 |
| 出错 | 请求失败，可重试。 |

## 交互

| 操作 | 结果 |
| --- | --- |
| 勾选合同 | 出现已选数量和批量入口。 |
| 打开标题 | 在抽屉查看对应合同。 |
| 标记合同 | 点击星标，再点一次取消。 |
| 切换阶段 | 选择待签署，只看该阶段的合同。 |
| 搜索合同 | 输入名称缩小范围。 |
| 关闭详情 | 回到原合同列表。 |

## 边界数据

| 情况 | 处理 |
| --- | --- |
| 记录较多 | 按页显示合同。 |
| 没有合同 | 提供新建入口。 |
| 读取失败 | 在列表内显示重试入口。 |
| 首次加载 | 保留顶部操作和分类入口。 |

## 什么时候换别的页面

| 情况 | 用 | 原因 |
| --- | --- | --- |
| 单条记录包含多组信息 | 组合列表 | 并排处理同一记录的字段 |
| 需要对比多条记录 | 基础表格 | 同列字段便于核对 |
| 摘要阅读为主 | 文章列表 | 正文优先 |

## 接入时替换和检查

- 替换合同编号、组合列、批量操作和详情数据。
- 逐项检查正常、空、加载、出错。验证记录较多时的显示，再检查窄屏和暗色。
