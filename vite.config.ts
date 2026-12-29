import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base برای GitHub Pages: نام ریپو را اینجا بگذارید (مثلاً '/edler/')
export default defineConfig({
  base: process.env.VITE_BASE ?? '/edler/',
  plugins: [react()],
  build: {
    target: 'es2020',
    chunkSizeWarningLimit: 1800,
    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three', '@react-three/fiber', '@react-three/drei'],
          motion: ['framer-motion', 'gsap'],
        },
      },
    },
  },
});
