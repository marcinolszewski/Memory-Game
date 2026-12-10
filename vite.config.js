import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // GitHub Pages serves the app from /Memory-Game/
  base: '/Memory-Game/',
  build: {
    // keep CRA's output folder so the gh-pages deploy script is unchanged
    outDir: 'build',
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/setupTests.js',
    css: { modules: { classNameStrategy: 'non-scoped' } },
  },
});
