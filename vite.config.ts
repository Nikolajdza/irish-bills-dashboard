/// <reference types="vitest/config" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
    // MUI ships .mjs files that import react-transition-group subpaths
    // without file extensions. Node's native ESM resolver rejects these.
    // Inlining MUI forces Vite to process those imports instead of Node,
    // at which point the alias below resolves the CJS build correctly.
    server: {
      deps: {
        inline: [/@mui\/material/, /@mui\/icons-material/],
      },
    },
    alias: {
      'react-transition-group': 'react-transition-group/cjs',
    },
  },
})
