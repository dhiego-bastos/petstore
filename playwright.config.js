import { defineConfig } from '@playwright/test';
import { ENV } from './config/env.js';

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  workers: 1,
  use: {
    baseURL: ENV.BASE_URL,
    extraHTTPHeaders: {
      api_key: ENV.API_KEY
    }
  },
});
