// Configuração do Vite (ferramenta de build e servidor de desenvolvimento).
// - plugin-react: ativa o JSX e o Fast Refresh do React.
// - server.proxy: em desenvolvimento, os pedidos a /api são reencaminhados
//   para a API Flask (backend), evitando problemas de CORS.
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:5000', // porta por omissão do Flask
        changeOrigin: true,
      },
    },
  },
})
