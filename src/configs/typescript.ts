import js from '@eslint/js'
import type { Linter } from 'eslint'
import { defineConfig } from 'eslint/config'
import tseslint from 'typescript-eslint'

export interface TypeScriptOptions {
  /** Directory of the project's tsconfig.json; pass `import.meta.dirname` from eslint.config.js. */
  tsconfigRootDir: string
}

/** JavaScript / TypeScript: strict, type-checked rules. Type-aware rules are off for `.js` files. */
export function typescript({ tsconfigRootDir }: TypeScriptOptions): Linter.Config[] {
  return defineConfig(
    {
      name: 'teneff/typescript',
      files: ['**/*.{js,ts,tsx}'],
      extends: [
        js.configs.recommended,
        tseslint.configs.strictTypeChecked,
        tseslint.configs.stylisticTypeChecked,
      ],
      languageOptions: {
        parserOptions: {
          projectService: true,
          tsconfigRootDir,
        },
      },
    },
    {
      name: 'teneff/typescript/javascript-files',
      files: ['**/*.js'],
      extends: [tseslint.configs.disableTypeChecked],
    },
  )
}
