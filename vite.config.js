import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    // No desenvolvimento, /api/produtos vira http://localhost:8080/produtos
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        rewrite: (caminho) => caminho.replace(/^\/api/, ''),
      },
    },
  },
})
