import type { Linter } from 'eslint'
import jsxA11y from 'eslint-plugin-jsx-a11y'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig } from 'eslint/config'
import globals from 'globals'

export interface ReactOptions {
  /** Browser source files. Default: `src/**\/*.{ts,tsx}`. */
  files?: string[]
}

/** React (Vite): hooks, fast-refresh and accessibility rules, and browser globals. */
export function react({ files = ['src/**/*.{ts,tsx}'] }: ReactOptions = {}): Linter.Config[] {
  return defineConfig({
    name: 'teneff/react',
    files,
    extends: [
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
      jsxA11y.flatConfigs.recommended,
    ],
    languageOptions: {
      globals: globals.browser,
    },
  })
}
