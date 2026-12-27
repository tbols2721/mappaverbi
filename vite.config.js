import { defineConfig } from 'vite'

export default defineConfig({
  base: './',
  esbuild: { jsx: 'automatic' },
  build: {
    target: 'es2022', reportCompressedSize: false,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.endsWith('/coast.json')) return 'coast'
          if (id.includes('/src/people/')) return 'witnesses'
        }
      }
    }
  }
})
