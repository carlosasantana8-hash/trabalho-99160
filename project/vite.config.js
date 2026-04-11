import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()], // Plugin para suporte ao React
  server: {
    proxy: {
      '/api': { // Proxy para rotas que começam com /api
        target: 'http://localhost:3000', // Redireciona para o servidor backend na porta 3000
        changeOrigin: true, // Altera a origem da requisição para evitar problemas de CORS
      },
    },
  },
})
