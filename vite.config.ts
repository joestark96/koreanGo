import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

export default defineConfig({
  base: './',
  plugins: [react()],
  optimizeDeps: {
    exclude: ['@ionic/react', '@ionic/react-router', 'ionicons']
  },
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        landing: resolve(__dirname, 'landing.html')
      }
    }
  },
  server: {
    port: 5174,
    host: true,
    proxy: {
      '/api/tts': {
        target: 'https://ottsy.weilbyte.dev',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/tts/, '/api/generation')
      }
    }
  }
});
