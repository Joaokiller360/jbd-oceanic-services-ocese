import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react({
    // Add this option
    jsx: { transformReactJSX: false },
  })],
  server: {
    proxy: {
      '/api': {
        base: '/', // Ajusta la base según tu configuración
        target: 'http://localhost:5173',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ''),
      },
    },
  },
})
