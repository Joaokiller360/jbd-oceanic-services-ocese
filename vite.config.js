import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import path from 'path'
import { fileURLToPath } from 'url'

// Necesario para usar __dirname en ES modules
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react({
      jsx: { transformReactJSX: false },
    }),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
  server: {
    port: 2020,
    host: true, // 👈 necesario para Docker
    strictPort: true,
    watch: {
      usePolling: true, // 👈 necesario para Docker
      interval: 1000,   // 👈 reduce carga de CPU
      ignored: ['**/node_modules/**', '**/.next/**', '**/dist/**']
    }
  },
})