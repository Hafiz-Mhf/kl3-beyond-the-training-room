import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { INCLUDE_WHY_KL3_SCENE } from './src/content/scenes.ts';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  define: {
    __INCLUDE_WHY_KL3_SCENE__: JSON.stringify(INCLUDE_WHY_KL3_SCENE),
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
});

