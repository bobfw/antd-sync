# formily-antd-sync

[![npm](https://img.shields.io/npm/v/formily-antd-sync.svg)](https://www.npmjs.com/package/formily-antd-sync)
[![downloads](https://img.shields.io/npm/dm/formily-antd-sync.svg)](https://www.npmjs.com/package/formily-antd-sync)
[![license](https://img.shields.io/npm/l/formily-antd-sync.svg)](https://github.com/bobfw/antd-sync/blob/master/LICENSE.md)

English | [简体中文](https://github.com/bobfw/antd-sync/blob/master/README.zh-CN.md)

[Formily](https://github.com/alibaba/formily) components for the **latest Ant Design**. It currently supports **antd 6**.

The official [`@formily/antd`](https://github.com/alibaba/formily) (antd 4) and [`@formily/antd-v5`](https://github.com/formilyjs/antd) (antd 5) are no longer maintained. This package is a drop-in replacement with the same API, and it keeps up with each new antd major version. That is where the name `sync` comes from.

## Migrating from `@formily/antd` or `@formily/antd-v5`

**1. Alias the old package name.** Add this to `package.json`, using the name you depend on today. Your imports stay unchanged:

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

**2. Upgrade antd** to the version this package requires:

```bash
pnpm add antd@6 @ant-design/icons@6
```

For the changes in antd itself, see the [antd v6 migration guide](https://ant.design/docs/react/migration-v6). Coming from `@formily/antd`, read the [antd v5 migration guide](https://5x.ant.design/docs/react/migration-v5) first.

**3. Check these differences:**

- **React 18 or later is required.** React 16 and 17 are no longer supported.
- **Import from the package root only.** Deep imports such as `@formily/antd-v5/esm/...` or `@formily/antd/lib/...` no longer resolve. Change them to `import { ... } from '@formily/antd-v5'`.
- **ESM only.** See [ESM only](#esm-only) below.

Coming from `@formily/antd` (antd 4), also:

- **dayjs replaces moment.** `DatePicker` and `TimePicker` values are dayjs objects.
- **No style files.** Styles are injected at runtime (CSS-in-JS). Remove imports such as `@formily/antd/esm/style` or `@formily/antd/dist/antd.css`, and the `babel-plugin-import` style config.

Everything else, including component names, props and schema usage, stays the same.

## Version policy

| formily-antd-sync | antd | React  | Formily |
| ----------------- | ---- | ------ | ------- |
| current           | 6.x  | 18, 19 | 2.x     |

When a new antd major version ships, this package moves to it in a new major release. Older antd versions are not maintained in parallel, so pin the version of this package if you need to stay on an older antd.

## Install (new projects)

```bash
pnpm add formily-antd-sync antd @formily/core @formily/react dayjs
```

npm ≥ 7 and pnpm install the remaining peer dependencies (`@formily/*`, `@ant-design/icons`, `@ant-design/cssinjs`, `clsx`) for you. With yarn, add them yourself.

```tsx
import { createForm } from '@formily/core'
import { Field } from '@formily/react'
import { Form, FormItem, Input, Submit } from 'formily-antd-sync'

const form = createForm()

export default () => (
  <Form form={form} layout="vertical">
    <Field
      name="username"
      title="Username"
      required
      decorator={[FormItem]}
      component={[Input]}
    />
    <Submit onSubmit={console.log}>Submit</Submit>
  </Form>
)
```

For components and their APIs, see the [`@formily/antd-v5` documentation](https://antd5.formilyjs.org). It still applies.

## ESM only

The package ships ES modules only, with no CommonJS build.

- Bundlers (Vite, webpack, Rspack, Next.js and so on) work as usual.
- `require()` works only on Node.js ≥ 22, through `require(esm)`.
- With Jest, either run it in ESM mode or add the package to `transformIgnorePatterns` exceptions. Vitest needs no setup.

## Development

```bash
pnpm install
pnpm start       # docs and demos at http://localhost:8000
pnpm test
pnpm build
```

## License

[MIT](https://github.com/bobfw/antd-sync/blob/master/LICENSE.md)
