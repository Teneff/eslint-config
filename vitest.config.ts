import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    include: ['test/*.test.ts'],
    // Type-aware linting starts a TypeScript program per fixture.
    testTimeout: 30_000,
  },
})
