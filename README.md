# DaltonUI · dalton-ui

基于 React 19 和 Ant Design 6 的组件库，包名为 **`dalton-ui`**。提供基础组件、八组明暗主题和自定义日期时间范围选择器；仓库同时保留组件文档站与后台页面样例。

## 在其他项目中使用

当前通过本地安装包使用，尚未发布到 npm。先在本仓库执行：

```sh
npm ci
npm pack
```

`npm pack` 会自动检查类型、构建组件库，并生成 `dalton-ui-0.1.0.tgz`。在另一个 **React 19** 项目中安装：

```sh
npm install "D:/repo/03_pers-proj/DaltUI/dalton-ui-0.1.0.tgz"
```

Ant Design 和图标依赖随包安装；React、React DOM 由宿主项目提供。包提供 ESM 模块与 TypeScript 类型，适用于 Vite 等支持 ESM 的 React 构建工具。

```tsx
import { Button, DaltUIProvider, Input, Space } from "dalton-ui";
import "dalton-ui/style.css";

export default function App() {
  return (
    <DaltUIProvider preferences={{ themeId: "forest", radius: 6 }}>
      <Space>
        <Input placeholder="项目名称" />
        <Button type="primary">保存</Button>
      </Space>
    </DaltUIProvider>
  );
}
```

在应用入口导入一次 `dalton-ui/style.css`，用 `DaltUIProvider` 包住需要统一风格的界面。基础组件的属性、事件和类型沿用 Ant Design，例如 `ButtonProps`、`TableProps<T>` 也从 `dalton-ui` 导入。

## 公共 API

| 导出                                                    | 用途                                               |
| ------------------------------------------------------- | -------------------------------------------------- |
| Ant Design 基础组件与类型                               | Button、Input、Form、Table、Modal 等，保持原有 API |
| `DaltUIProvider`                                        | 统一主题、上下文与自定义组件的日期偏好             |
| `DateTimeRangePicker`                                   | 受控的日期时间范围组件                             |
| `createDaltTheme`、`themePresets`、`defaultPreferences` | 主题生成、预设与默认偏好                           |
| `ThemeId`、`Preferences`、`DateTimeRange` 等            | TypeScript 类型                                    |

`DaltUIProvider` 的 `preferences` 支持 `themeId`、`radius`、`reduceMotion`，以及自定义范围选择器的 `dateFormat`、`weekStartsOn`。可用主题为 `clay`、`forest`、`blue`、`violet` 及其 `-dark` 版本；圆角为 `2`、`6`、`12`。`theme` 接收 Ant Design ThemeConfig，覆盖 token 或单个组件配置时保留其他默认设置；`locale`、`componentSize` 等 ConfigProvider 属性透传，`className` / `style` 配置容器。

四套 `-dark` 主题采用 Soft dark 配色：较浅的灰色背景、柔和的文字与边框，以及低饱和的橙、绿、蓝、紫点缀。组件、浮层、自定义日期范围选择器与展示站共享同一套主题。

默认使用暗夜蓝（`blue-dark`）、6px 圆角、周一起始和年/月/日（`YYYY/MM/DD`），减少动画开关默认关闭。首次访问、偏好回退和“恢复默认”均采用这组设置；浏览器中已保存的有效偏好仍会优先使用。

Provider 支持嵌套和同页多份独立主题。主题变量与背景限定在各自容器中；Provider 不读写 localStorage，不在 html、body 上设置全局主题，也不更改全局日期语言。偏好持久化与系统减少动画由宿主项目控制。基础日期组件的语言通过 `locale` 配置。

消息、通知和命令式弹窗在 Provider 内通过 `App.useApp()` 获取当前主题：

```tsx
import { App, Button } from "dalton-ui";

export function SaveButton() {
  const { message } = App.useApp();
  return <Button onClick={() => message.success("已保存")}>保存</Button>;
}
```

自定义范围组件：

```tsx
import { useState } from "react";
import { DateTimeRangePicker, type DateTimeRange } from "dalton-ui";

export function TimeFilter() {
  const [value, setValue] = useState<DateTimeRange>({ from: "", to: "" });
  return <DateTimeRangePicker value={value} onChange={setValue} />;
}
```

`from` / `to` 使用本地时间字符串 `YYYY-MM-DDTHH:mm`，空字符串表示未设置边界。组件支持 `defaultOpen`、`timeZone`、`dateFormat` 和 `weekStartsOn`；组件上的日期配置优先于 Provider。

页面布局、业务演示、Recharts 图表和演示数据目前属于展示应用，没有作为公共组件 API 导出。

## 运行

需要 Node.js 22.12+。

```sh
npm ci
npm run dev
```

打开终端显示的本地地址（默认 `http://127.0.0.1:5173`）。

```sh
npm run build       # 组件库 JS、CSS 与类型声明 → dist/
npm run build:site  # 文档站与后台样例 → dist-site/
npm run preview     # 预览 dist-site/
npm test            # 数据模型、主题、Provider 与服务端渲染测试
npm run test:e2e    # 组件目录与完整用户操作回归
npm run test:package # 在独立项目安装打包产物，验证类型、构建、SSR 与浏览器交互
npm pack            # 自动构建并生成可安装的 .tgz 文件
```

浏览器测试自动检测 Windows Chrome / Edge 和 macOS Chrome，也可设置 `PLAYWRIGHT_CHROME_PATH`。其他环境使用 Playwright Chromium（需先运行 `npx playwright install chromium`）。独立安装测试需要 npm registry 访问或完整缓存；临时消费项目默认保留在系统临时目录，可通过 `DALTUI_TEST_ROOT` 指定已有目录。

更新组件后，执行 `npm version patch --no-git-tag-version` 递增版本，再执行 `npm pack`，在使用方安装新的 `.tgz`。安装后的包不会随本仓库源码变化自动更新。

## 内容

- 留白首页：组件库、页面样例、零三三个缩略图入口；零三仅展示侧边栏。
- 全局设置：首页头部固定，分割线上的按钮打开背后的设置层，下方内容层向下移开；展开和收起按钮保持原位。支持两行八组主题配色（第一行浅色、第二行暗色）、三档圆角、减少动画及恢复默认，设置即时应用到组件库、全部页面样例及首页缩略图，并保存在当前浏览器；后台「项目设置」也可打开。页面背景、文字、弹窗、图表和装饰色跟随明暗主题，状态色保持一致语义。
- 组件库：87 个栏目、209 个交互示例、12 类图表，支持搜索、示例代码查看与复制。
- 设计规范：统一主题、色彩、排版、尺寸与交互规则。
- 后台样例：经营概览、客户管理、商机看板、项目设置。
- 模拟数据：32 位客户、8 个商机；浏览器本地保存，可恢复初始状态。

## 结构

```text
src/lib/           公共组件、Provider、主题、日期工具与导出
src/app/           展示站路由与偏好持久化
src/catalog/       组件目录、演示、参数摘要
src/components/    共用品牌、页头与指标
src/domain/        类型、数据校验、筛选、导出、本地存储
src/pages/         首页、组件站与后台页面
public/previews/   首页缩略图
tests/fixtures/    独立安装验证的消费项目
```

使用 React 19、Ant Design 6、Vite 8 和 Recharts 3。版本由 lockfile 固定。

新增公共组件放在 `src/lib/` 并从 `src/lib/index.ts` 导出；库内相对导入使用 `.js` 后缀，使生成的声明支持 TypeScript NodeNext。展示站通过 `dalton-ui` 别名引用同一份源码。

参考项目为本地 Tunpla UI 3.7.0。详细来源和业务边界见 [迁移说明](docs/迁移说明.md)。当前按私有包使用，保留 `private: true`，没有后端、公共 npm 发布或自动部署配置。
