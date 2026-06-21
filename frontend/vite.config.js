/**
 * vite.config.js — Vite Build Tool Configuration
 *
 * Key setting: proxy
 *   Any request to /api/... from the React app gets forwarded
 *   to http://localhost:5000/api/... (the Express backend).
 *   This avoids CORS issues during development.
 *
 *   Example:
 *     Frontend calls: fetch('/api/nutrition/calculate')
 *     Vite forwards to: http://localhost:5000/api/nutrition/calculate
 */

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // Forward all /api requests to the Express backend
      '/api': {
        target:       'http://localhost:5000',
        changeOrigin: true
      }
    }
  }
});
