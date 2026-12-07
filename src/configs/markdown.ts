import markdownPlugin from '@eslint/markdown'
import type { Linter } from 'eslint'
import { defineConfig } from 'eslint/config'

/** Markdown (GitHub Flavored). */
export function markdown(): Linter.Config[] {
  return defineConfig({
    name: 'teneff/markdown',
    files: ['**/*.md'],
    plugins: { markdown: markdownPlugin },
    language: 'markdown/gfm',
    extends: ['markdown/recommended'],
  })
}
