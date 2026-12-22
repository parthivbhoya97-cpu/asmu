import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { handleApologyRequest, handleHealthRequest } from './server/apologyHandler.js';

function apologyApiPlugin() {
  return {
    name: 'apology-api-dev-middleware',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (!req.url) return next();
        const url = req.url.split('?')[0];
        if (url === '/api/health' && req.method === 'GET') {
          return handleHealthRequest(req, res);
        }
        if (url === '/api/apology' && req.method === 'POST') {
          return handleApologyRequest(req, res);
        }
        next();
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), apologyApiPlugin()],
  server: {
    port: 5173,
    proxy: {
      // Optional standalone server override if running on 3001
    },
  },
});
