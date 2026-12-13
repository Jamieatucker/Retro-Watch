/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub project Pages: https://<user>.github.io/Retro-Watch/
// Local/dev keeps relative assets for file:// and vite preview flexibility.
const base = process.env.GITHUB_PAGES === 'true' ? '/Retro-Watch/' : './';

export default defineConfig({
  plugins: [react()],
  base,
  // Single-thread @ffmpeg/core does not need COOP/COEP. Those headers are only
  // required for core-mt (SharedArrayBuffer) and complicate CDN + font loads.
  optimizeDeps: {
    exclude: ['@ffmpeg/ffmpeg', '@ffmpeg/util'],
  },
  test: {
    environment: 'node',
    include: ['tests/**/*.{test,spec}.ts'],
  },
});
