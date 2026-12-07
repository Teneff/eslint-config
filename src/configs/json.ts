import json from '@eslint/json'
import type { Linter } from 'eslint'
import { defineConfig } from 'eslint/config'

/** Files that allow comments. */
const JSONC_FILES = ['**/tsconfig*.json', '.vscode/*.json']

/** JSON, with JSONC for tsconfig and VS Code settings. */
export function jsonConfig(): Linter.Config[] {
  return defineConfig(
    {
      name: 'teneff/json',
      files: ['**/*.json'],
      ignores: JSONC_FILES,
      plugins: { json },
      language: 'json/json',
      extends: ['json/recommended'],
    },
    {
      name: 'teneff/jsonc',
      files: JSONC_FILES,
      plugins: { json },
      language: 'json/jsonc',
      extends: ['json/recommended'],
    },
  )
}
