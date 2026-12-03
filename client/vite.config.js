import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// VITE_BASE lo fija el workflow de GitHub Pages (/<repo>/). En local queda en '/'.
export default defineConfig({
  base: process.env.VITE_BASE || '/',
  plugins: [react()],
  build: {
    outDir: 'build',
    chunkSizeWarningLimit: 1500,
  },
});
