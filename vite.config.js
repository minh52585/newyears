import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// https://vite.dev/config/
// Set base to './' for GitHub Pages compatibility (relative paths).
// If deploying to a subfolder like /repo-name/, change base to '/repo-name/'
export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
});
