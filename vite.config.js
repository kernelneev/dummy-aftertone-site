import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';

const pages = ['index', 'download', 'changelog', 'privacy', 'terms'];

export default defineConfig({
  root: '.',
  server: {
    host: true,
    port: 5173,
    cors: true,
  },
  plugins: [react()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: Object.fromEntries(
        pages.map((page) => [page, path.resolve(__dirname, `${page}.html`)])
      ),
    },
  },
});
