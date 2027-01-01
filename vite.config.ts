import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base برای GitHub Pages: نام ریپو را اینجا بگذارید (مثلاً '/adler/')
export default defineConfig({
  base: process.env.VITE_BASE ?? '/adler/',
  plugins: [react()],
  build: {
    target: 'es2020',
    chunkSizeWarningLimit: 1800,
  },
});
