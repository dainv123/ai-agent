import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import path from 'node:path';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    include: ['app/**/*.test.ts', 'app/**/*.test.tsx', 'lib/**/*.test.ts'],
    exclude: ['tests/**', 'node_modules/**'],
  },
  resolve: { alias: { '@': path.resolve(__dirname, '.') } },
});
