import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Dirección pública del sitio: de aquí salen la URL canónica y la imagen para compartir
  site: 'https://jbd-oceanic-services-ocese-joaokiller360s-projects.vercel.app',
  server: { port: 2020 },
  devToolbar: { enabled: false },
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  vite: { plugins: [tailwindcss()] },
});
