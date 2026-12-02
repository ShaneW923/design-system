# Design System

面向 B 端企业产品的设计规范 + React / Arco 组件套件。规范写成数据，自动生成组件库主题和给开发 / AI 读的文档。

- **在线查看**：https://shanew923.github.io/design-system/ （Storybook）
- **给开发和 AI 的入口**：[docs/design/DESIGN.md](docs/design/DESIGN.md)

## 三层

| 层 | 是什么 | 文档 | Storybook |
| --- | --- | --- | --- |
| 基础规范 | 视觉（颜色、字体、间距、圆角、阴影）+ 交互 + 文案，所有层都要遵守 | [docs/design/foundations/](docs/design/foundations/README.md) | 基础规范 |
| 基础组件 | 不带业务含义的控件：尺寸、各状态颜色、用法 | [docs/design/components/](docs/design/components/README.md) | 基础组件 |
| 业务组件 | 用基础组件拼出的 B 端场景：查询列表、表单录入、详情查看（持续更新中） | [docs/design/business/](docs/design/business/README.md) | 业务组件 |

核心原则：**设计只定义一次，实现按技术栈分别完成。** 规范数据与组件库解耦，组件库相关的部分只放在套件这一层翻译；用别的组件库时，按 [adapt-your-library.md](docs/design/adapt-your-library.md) 映射 [tokens](docs/design/tokens/)。

## 目录

```
packages/
  spec/          规范数据（纯 TS，不依赖任何框架）
  build/         spec → Arco 主题 CSS、DESIGN.md 自动章节、tokens.css / tokens.json
  kits/react-arco/   React + Arco 套件
  business/      业务组件（@ds/business）
apps/playground/ Storybook
docs/design/     给开发 / AI 的文档（入口 DESIGN.md）
```

## 命令

```bash
pnpm install
pnpm dev         # 生成 token 并启动 Storybook（http://localhost:6006）
pnpm tokens      # 改完 spec 后重新生成 token 和自动文档
pnpm build       # 打包静态 Storybook 到 apps/playground/storybook-static
pnpm typecheck
```

推送到 main 后，GitHub Actions 会自动重新发布在线 Storybook。
