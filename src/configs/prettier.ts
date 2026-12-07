import type { Linter } from 'eslint'
import prettierRecommended from 'eslint-plugin-prettier/recommended'
import { defineConfig } from 'eslint/config'

/**
 * Reports Prettier differences as lint errors and fixes them with --fix.
 * Includes eslint-config-prettier, which turns off rules that conflict with Prettier,
 * so it must come last.
 */
export function prettier(): Linter.Config[] {
  return defineConfig(prettierRecommended)
}
