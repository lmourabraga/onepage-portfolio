import path from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: process.env.VITE_BASE_PATH || './',
  plugins: [react()],
  resolve: {
    alias: [
      { find: /^@\/(.*)/, replacement: `${path.resolve(import.meta.dirname, 'src')}/$1` },
      { find: /^\.@\/?(.*)/, replacement: `${path.resolve(import.meta.dirname, 'src')}/$1` },
    ],
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
})
