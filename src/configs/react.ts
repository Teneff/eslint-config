import type { Linter } from 'eslint'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig } from 'eslint/config'
import globals from 'globals'

export interface ReactOptions {
  /** Browser source files. Default: `src/**\/*.{ts,tsx}`. */
  files?: string[]
}

/** React (Vite): hooks rules, fast-refresh rules and browser globals. */
export function react({ files = ['src/**/*.{ts,tsx}'] }: ReactOptions = {}): Linter.Config[] {
  return defineConfig({
    name: 'teneff/react',
    files,
    extends: [reactHooks.configs.flat.recommended, reactRefresh.configs.vite],
    languageOptions: {
      globals: globals.browser,
    },
  })
}
