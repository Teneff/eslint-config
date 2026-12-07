import { defineConfig, globalIgnores } from 'eslint/config'

import node from './src/node.ts'

export default defineConfig(
  globalIgnores(['dist/', 'coverage/', 'pnpm-lock.yaml', 'test/fixture/']),
  node({ tsconfigRootDir: import.meta.dirname }),
)
