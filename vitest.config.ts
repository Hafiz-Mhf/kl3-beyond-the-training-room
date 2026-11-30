import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { INCLUDE_WHY_KL3_SCENE } from './src/content/scenes.ts';

export default defineConfig({
  plugins: [react()],
  define: {
    __INCLUDE_WHY_KL3_SCENE__: JSON.stringify(INCLUDE_WHY_KL3_SCENE),
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./tests/unit/setup.ts'],
    include: ['tests/unit/**/*.test.{ts,tsx}'],
  },
});

