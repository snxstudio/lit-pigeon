import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  use: {
    baseURL: 'http://localhost:4173',
    viewport: { width: 1400, height: 900 },
  },
  webServer: {
    command: 'vite build && vite preview',
    url: 'http://localhost:4173/playground/',
  },
});
