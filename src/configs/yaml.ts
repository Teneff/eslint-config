import type { Linter } from 'eslint'
import yml from 'eslint-plugin-yml'
import { defineConfig } from 'eslint/config'

/** YAML. Layout rules are off: Prettier formats it. */
export function yaml(): Linter.Config[] {
  return defineConfig(yml.configs['flat/recommended'], yml.configs['flat/prettier'], {
    // Triggers without options are written as empty keys (`pull_request:`).
    name: 'teneff/yaml/github-workflows',
    files: ['.github/workflows/*.{yml,yaml}'],
    rules: { 'yml/no-empty-mapping-value': 'off' },
  })
}
