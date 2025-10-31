import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
  server: {
    port: 2020,
    host: '0.0.0.0', // 🔥 Acepta conexiones desde fuera del contenedor
    strictPort: true,
    watch: {
      usePolling: true, // necesario en Docker
      interval: 1000,
      ignored: ['**/node_modules/**', '**/.next/**', '**/dist/**'],
    },
  },
})