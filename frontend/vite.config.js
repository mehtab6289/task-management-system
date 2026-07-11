import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite config with a dev-server proxy so /api calls go straight to backend
// without CORS headaches during local development.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
    },
  },
});
