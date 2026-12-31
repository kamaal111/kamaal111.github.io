import { defineConfig } from '@playwright/test';

export default defineConfig({
  testMatch: '**/*.visual.ts',
  snapshotPathTemplate: '{testDir}/snapshots/{arg}{ext}',
  outputDir: '../test-results',
  workers: 1,
  updateSnapshots: 'none',
});
