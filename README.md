# @teneff/eslint-config

Shared [ESLint](https://eslint.org) flat config and [Prettier](https://prettier.io) config for TypeScript projects: Node services and React (Vite) apps.

| Files                               | Rules                                                                                                                                |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `**/*.{js,ts,tsx}`                  | `@eslint/js` recommended, `typescript-eslint` strict + stylistic (type-checked)                                                      |
| `**/*.js`                           | Type-checked rules turned off                                                                                                        |
| `**/*.test.{ts,tsx}`                | `@vitest/eslint-plugin` recommended                                                                                                  |
| `src/**/*.{ts,tsx}` (`/react` only) | `eslint-plugin-react-hooks` recommended, `eslint-plugin-react-refresh` (Vite), `eslint-plugin-jsx-a11y` recommended, browser globals |
| `**/*.json`                         | `@eslint/json` recommended (JSONC for `tsconfig*.json` and `.vscode/*.json`)                                                         |
| `**/*.md`                           | `@eslint/markdown` recommended (GitHub Flavored Markdown)                                                                            |
| `**/*.{yml,yaml}`                   | `eslint-plugin-yml` recommended, layout rules off; empty keys allowed in GitHub workflows                                            |
| All of the above                    | `eslint-plugin-prettier`: Prettier differences are lint errors, fixed by `--fix`                                                     |

## Install

```sh
pnpm add -D @teneff/eslint-config eslint prettier typescript \
  @ianvs/prettier-plugin-sort-imports prettier-plugin-packagejson
```

Requires Node.js 22.18 or later and ESLint 10.

`eslint-plugin-jsx-a11y` (used by the React config) declares ESLint 9 at most but works with ESLint 10. To silence pnpm's peer dependency warning, add this to `pnpm-workspace.yaml`:

```yaml
peerDependencyRules:
  allowedVersions:
    'eslint-plugin-jsx-a11y>eslint': '10'
```

## ESLint

There are two configs, each a function that returns an array of config objects:

- `@teneff/eslint-config/node`: TypeScript, Vitest, JSON, Markdown, YAML and Prettier
- `@teneff/eslint-config/react`: the same, plus React rules

They have no global ignores. Add your own with `globalIgnores`: at least build output, coverage and the lockfile (which would otherwise be linted as YAML).

### Node

```js
// eslint.config.js
import node from '@teneff/eslint-config/node'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig(
  globalIgnores(['coverage/', 'pnpm-lock.yaml']),
  node({ tsconfigRootDir: import.meta.dirname }),
)
```

### React

```js
// eslint.config.js
import react from '@teneff/eslint-config/react'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig(
  globalIgnores(['dist/', 'coverage/', 'pnpm-lock.yaml']),
  react({ tsconfigRootDir: import.meta.dirname }),
)
```

### Options

| Option            | Type                | Config  | Description                                                       |
| ----------------- | ------------------- | ------- | ----------------------------------------------------------------- |
| `tsconfigRootDir` | `string` (required) | both    | Directory containing `tsconfig.json`. Pass `import.meta.dirname`. |
| `files`           | `string[]`          | `react` | Files the React rules apply to. Default: `["src/**/*.{ts,tsx}"]`. |

### Overriding rules

Add config objects after the config:

```js
export default defineConfig(
  globalIgnores(['coverage/', 'pnpm-lock.yaml']),
  node({ tsconfigRootDir: import.meta.dirname }),
  {
    files: ['scripts/**/*.ts'],
    rules: { 'no-console': 'off' },
  },
)
```

### Building blocks

The parts are exported from `@teneff/eslint-config`, for projects that need a different combination. Keep `prettier()` last: it turns off rules that conflict with Prettier.

```js
import { json, markdown, prettier, react, typescript, vitest, yaml } from '@teneff/eslint-config'

export default defineConfig(
  typescript({ tsconfigRootDir: import.meta.dirname }),
  vitest({ files: ['**/*.spec.ts'] }),
  react({ files: ['web/**/*.tsx'] }),
  json(),
  markdown(),
  yaml(),
  prettier(),
)
```

Every config object has a `name` starting with `teneff/`, so you can inspect the result with `npx @eslint/config-inspector`.

## Prettier

The package ships `prettierrc.json`:

- No semicolons, single quotes, trailing commas everywhere
- 100-character lines, 2-space indentation, LF line endings
- Imports sorted with [`@ianvs/prettier-plugin-sort-imports`](https://github.com/IanVS/prettier-plugin-sort-imports): Node built-ins, then packages, then a blank line, then relative imports
- `package.json` sorted with [`prettier-plugin-packagejson`](https://github.com/matzkoh/prettier-plugin-packagejson)

Reference it from a `.prettierrc` file containing only a string:

```json
"@teneff/eslint-config/prettierrc.json"
```

or from `package.json`:

```json
{
  "prettier": "@teneff/eslint-config/prettierrc.json"
}
```

Prettier loads plugins from your project, not from this package, so both plugins must be installed in your project (see [Install](#install)).

To change an option, use a JavaScript config instead:

```js
// prettier.config.js
import config from '@teneff/eslint-config/prettierrc.json' with { type: 'json' }

export default { ...config, printWidth: 120 }
```

Add a `.prettierignore` for files Prettier shouldn't format. `eslint-plugin-prettier` reads it too:

```text
pnpm-lock.yaml
dist/
coverage/
```

## VS Code

ESLint fixes both lint errors and formatting, so let it run on save instead of a formatter:

```jsonc
// .vscode/settings.json
{
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": "always",
  },
  "editor.formatOnSave": false,
  "eslint.validate": [
    "javascript",
    "typescript",
    "typescriptreact",
    "json",
    "jsonc",
    "markdown",
    "yaml",
  ],
}
```

## Development

```sh
pnpm install
pnpm check   # typecheck, lint, test
pnpm build   # compile src/ to dist/
```

The tests in `test/` lint the files in `test/fixture/` and check which rules each one breaks.

## License

MIT
