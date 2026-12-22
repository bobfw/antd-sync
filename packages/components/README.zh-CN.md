# formily-antd-sync

[![npm](https://img.shields.io/npm/v/formily-antd-sync.svg)](https://www.npmjs.com/package/formily-antd-sync)
[![downloads](https://img.shields.io/npm/dm/formily-antd-sync.svg)](https://www.npmjs.com/package/formily-antd-sync)
[![license](https://img.shields.io/npm/l/formily-antd-sync.svg)](https://github.com/bobfw/antd-sync/blob/master/LICENSE.md)

[English](https://github.com/bobfw/antd-sync/blob/master/README.md) | 简体中文

适配**最新版 Ant Design** 的 [Formily](https://github.com/alibaba/formily) 组件库，当前支持 **antd 6**。

官方的 [`@formily/antd`](https://github.com/alibaba/formily)（antd 4）和 [`@formily/antd-v5`](https://github.com/formilyjs/antd)（antd 5）都已停止维护。本包 API 与它们一致，可以直接替换，并且会跟进 antd 后续的每个大版本，故名 `sync`。

## 从 `@formily/antd` 或 `@formily/antd-v5` 迁移

**1. 给旧包名起别名。** 在 `package.json` 里按你现在用的包名加入下面的配置，代码里的 import 都不用改：

```json
{
  "dependencies": {
    "@formily/antd-v5": "npm:formily-antd-sync@latest"
  }
}
```

```json
{
  "dependencies": {
    "@formily/antd": "npm:formily-antd-sync@latest"
  }
}
```

**2. 升级 antd** 到本包要求的版本：

```bash
pnpm add antd@6 @ant-design/icons@6
```

antd 自身的变化请看 [antd v6 迁移指南](https://ant.design/docs/react/migration-v6-cn)。从 `@formily/antd` 迁移的话，请先看 [antd v5 迁移指南](https://5x.ant.design/docs/react/migration-v5-cn)。

**3. 注意以下差异：**

- **需要 React 18 及以上**，不再支持 React 16、17。
- **只能从包的根路径导入。** `@formily/antd-v5/esm/...`、`@formily/antd/lib/...` 这类深层路径已经无法解析，需要改成 `import { ... } from '@formily/antd-v5'`。
- **仅 ESM**，见下文[仅 ESM](#仅-esm)。

从 `@formily/antd`（antd 4）迁移的话，还要注意：

- **用 dayjs 替代了 moment。** `DatePicker`、`TimePicker` 的值是 dayjs 对象。
- **没有样式文件了。** 样式在运行时注入（CSS-in-JS），请删掉 `@formily/antd/esm/style`、`@formily/antd/dist/antd.css` 之类的样式引入，以及 `babel-plugin-import` 的样式配置。

除此之外，组件名、props、Schema 写法都保持不变。

## 版本策略

| formily-antd-sync | antd | React  | Formily |
| ----------------- | ---- | ------ | ------- |
| 当前版本          | 6.x  | 18、19 | 2.x     |

antd 发布新的大版本后，本包会以一个新的大版本跟进。旧版 antd 不会并行维护；如果需要停留在旧版 antd，请锁定本包的版本。

## 安装（新项目）

```bash
pnpm add formily-antd-sync antd @formily/core @formily/react dayjs
```

npm ≥ 7 和 pnpm 会自动安装其余的 peer 依赖（`@formily/*`、`@ant-design/icons`、`@ant-design/cssinjs`、`clsx`）。用 yarn 的话需要手动安装。

```tsx
import { createForm } from '@formily/core'
import { Field } from '@formily/react'
import { Form, FormItem, Input, Submit } from 'formily-antd-sync'

const form = createForm()

export default () => (
  <Form form={form} layout="vertical">
    <Field
      name="username"
      title="用户名"
      required
      decorator={[FormItem]}
      component={[Input]}
    />
    <Submit onSubmit={console.log}>提交</Submit>
  </Form>
)
```

组件和 API 请参考 [`@formily/antd-v5` 文档](https://antd5.formilyjs.org)，同样适用。

## 仅 ESM

本包只发布 ES Module，不提供 CommonJS 产物。

- Vite、webpack、Rspack、Next.js 等打包工具照常使用即可。
- `require()` 仅在 Node.js ≥ 22（`require(esm)`）下可用。
- 用 Jest 的话，要么开启 ESM 模式，要么在 `transformIgnorePatterns` 里放行本包。Vitest 无需配置。

## 开发

```bash
pnpm install
pnpm start       # 文档和示例：http://localhost:8000
pnpm test
pnpm build
```

## 许可证

[MIT](https://github.com/bobfw/antd-sync/blob/master/LICENSE.md)
