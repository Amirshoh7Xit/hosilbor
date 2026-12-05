import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// npm run dev: sayt 5174 portda, /api so'rovlari 5173 dagi server.js ga ketadi
export default defineConfig({
  plugins: [react()],
  server: { port: 5174, proxy: { '/api': 'http://localhost:5173' } },
});
