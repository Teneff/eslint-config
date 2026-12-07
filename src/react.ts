import type { Linter } from 'eslint'
import { defineConfig } from 'eslint/config'

import { jsonConfig } from './configs/json.ts'
import { markdown } from './configs/markdown.ts'
import { prettier } from './configs/prettier.ts'
import { react as reactConfig, type ReactOptions } from './configs/react.ts'
import { typescript, type TypeScriptOptions } from './configs/typescript.ts'
import { vitest } from './configs/vitest.ts'
import { yaml } from './configs/yaml.ts'

export interface ReactPresetOptions extends TypeScriptOptions, ReactOptions {}

/**
 * Config for React (Vite) projects: the Node config plus React rules for `files`
 * (default `src/**\/*.{ts,tsx}`). Contains no global ignores.
 */
export default function react({ files, ...options }: ReactPresetOptions): Linter.Config[] {
  return defineConfig(
    typescript(options),
    vitest(),
    reactConfig({ files }),
    jsonConfig(),
    markdown(),
    yaml(),
    prettier(),
  )
}
