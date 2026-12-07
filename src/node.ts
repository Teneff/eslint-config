import type { Linter } from 'eslint'
import { defineConfig } from 'eslint/config'

import { jsonConfig } from './configs/json.ts'
import { markdown } from './configs/markdown.ts'
import { prettier } from './configs/prettier.ts'
import { typescript, type TypeScriptOptions } from './configs/typescript.ts'
import { vitest } from './configs/vitest.ts'
import { yaml } from './configs/yaml.ts'

export type NodeOptions = TypeScriptOptions

/**
 * Config for Node projects: TypeScript, Vitest, JSON, Markdown, YAML and Prettier.
 * Contains no global ignores.
 */
export default function node(options: NodeOptions): Linter.Config[] {
  return defineConfig(typescript(options), vitest(), jsonConfig(), markdown(), yaml(), prettier())
}
