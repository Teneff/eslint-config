import path from 'node:path'
import { ESLint, type Linter } from 'eslint'
import { describe, expect, it } from 'vitest'

import node from '../src/node.ts'
import react, { type ReactPresetOptions } from '../src/react.ts'

const cwd = path.join(import.meta.dirname, 'fixture')

/** Lints a fixture file and returns the IDs of the rules it breaks. */
async function ruleIds(
  file: string,
  config: Linter.Config[] = node({ tsconfigRootDir: cwd }),
): Promise<(string | null)[]> {
  const eslint = new ESLint({
    cwd,
    overrideConfigFile: true,
    overrideConfig: config,
  })
  const [result] = await eslint.lintFiles([file])
  return result?.messages.map((message) => message.ruleId) ?? []
}

describe('node', () => {
  it('passes a clean TypeScript file', async () => {
    expect(await ruleIds('src/clean.ts')).toEqual([])
  })

  it('applies type-checked TypeScript rules', async () => {
    expect(await ruleIds('src/floating-promise.ts')).toEqual([
      '@typescript-eslint/no-floating-promises',
    ])
  })

  it('turns type-checked rules off for .js files', async () => {
    expect(await ruleIds('src/script.js')).toEqual([])
  })

  it('reports Prettier differences', async () => {
    expect(await ruleIds('src/unformatted.ts')).toEqual(['prettier/prettier'])
  })

  it('applies Vitest rules to test files', async () => {
    expect(await ruleIds('src/sum.test.ts')).toEqual(['vitest/no-identical-title'])
  })

  it('lints JSON, and tsconfig as JSONC', async () => {
    expect(await ruleIds('duplicate-key.json')).toEqual(['json/no-duplicate-keys'])
    expect(await ruleIds('tsconfig.json')).toEqual([])
  })

  it('lints Markdown', async () => {
    expect(await ruleIds('README.md')).toEqual(['markdown/no-empty-links'])
  })

  it('lints YAML, allowing empty triggers in GitHub workflows', async () => {
    expect(await ruleIds('config.yml')).toEqual(['yml/no-empty-mapping-value'])
    expect(await ruleIds('.github/workflows/ci.yml')).toEqual([])
  })

  it('leaves React rules off', async () => {
    expect(await ruleIds('src/App.tsx')).toEqual([])
    expect(await ruleIds('src/Image.tsx')).toEqual([])
  })
})

/** The React config, with options. */
function reactConfig(options: Partial<ReactPresetOptions> = {}): Linter.Config[] {
  return react({ tsconfigRootDir: cwd, ...options })
}

describe('react', () => {
  it('applies React rules to src/', async () => {
    expect(await ruleIds('src/App.tsx', reactConfig())).toEqual(['react-hooks/rules-of-hooks'])
  })

  it('applies accessibility rules', async () => {
    expect(await ruleIds('src/Image.tsx', reactConfig())).toEqual(['jsx-a11y/alt-text'])
  })

  it('applies React rules to custom files', async () => {
    expect(await ruleIds('src/App.tsx', reactConfig({ files: ['other/**'] }))).toEqual([])
  })

  it('includes the Node config', async () => {
    expect(await ruleIds('src/floating-promise.ts', reactConfig())).toEqual([
      '@typescript-eslint/no-floating-promises',
    ])
    expect(await ruleIds('config.yml', reactConfig())).toEqual(['yml/no-empty-mapping-value'])
  })
})
