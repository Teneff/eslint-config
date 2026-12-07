import vitestPlugin from '@vitest/eslint-plugin'
import type { Linter } from 'eslint'
import { defineConfig } from 'eslint/config'

export interface VitestOptions {
  /** Test files. Default: `**\/*.test.{ts,tsx}`. */
  files?: string[]
}

/** Vitest rules for test files. */
export function vitest({ files = ['**/*.test.{ts,tsx}'] }: VitestOptions = {}): Linter.Config[] {
  return defineConfig({
    name: 'teneff/vitest',
    files,
    extends: [vitestPlugin.configs.recommended],
  })
}
