import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// base: '/newyears/' cho GitHub Pages (repo name)
export default defineConfig({
  plugins: [react()],
  base: '/newyears/',
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
});
