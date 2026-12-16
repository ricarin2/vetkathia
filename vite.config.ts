import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath, URL } from 'node:url'

// https://vite.dev/config/
export default defineConfig({
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  plugins: [react(), tailwindcss()],
  define: {
    // Casos de ejemplo visibles solo en las vistas previas de Vercel o con VITE_SHOW_PREVIEW_CASES=true.
    __VETKATHIA_PREVIEW__: JSON.stringify(
      process.env.VERCEL_ENV === 'preview' || process.env.VITE_SHOW_PREVIEW_CASES === 'true',
    ),
  },
})
