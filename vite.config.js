import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/trail/',
  plugins: [react()],
  build: {
    outDir: 'docs',
    emptyOutDir: true
  }
});
