# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

## Products API

A standalone product catalog API is served by
[json-server](https://github.com/typicode/json-server) from `db.json`. It runs
independently of the React app — the app does not consume it.

```bash
npm run server   # http://localhost:3001
```

The API is documented in [`openapi.yaml`](./openapi.yaml) (OpenAPI 3.0). Paste it
into the [Swagger Editor](https://editor.swagger.io/) to browse it, or view it
with any OpenAPI tool. It covers the `products` CRUD routes plus json-server's
pagination (`_page`/`_limit`), search (`q`, `name_like`), filtering, and sorting
query parameters.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `oxlint-tsgolint` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.
