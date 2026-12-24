import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative asset URLs, so one build works at a domain's root (Netlify, Vercel)
// and under /<repo>/ (GitHub Pages). This holds while the site is a single page;
// with nested routes, switch to an absolute base.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    outDir: 'dist',
    // three.js is by far the biggest dependency; splitting it out lets the
    // rest of the page cache independently of the 3D layer.
    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three'],
        },
      },
    },
  },
});
