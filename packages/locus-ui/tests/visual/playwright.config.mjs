import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: ".",
  testMatch: "controls.spec.mjs",
  outputDir: "../../test-results/visual",
  snapshotPathTemplate: "{testDir}/baselines/{platform}/{arg}{ext}",
  updateSnapshots: "none",
  fullyParallel: true,
  workers: 2,
  reporter: "list",
  use: {
    channel: "chrome",
    deviceScaleFactor: 1,
    reducedMotion: "reduce",
    locale: "en-US",
  },
  expect: {
    toHaveScreenshot: {
      animations: "disabled",
      caret: "hide",
      // Chrome can rasterize a few edge pixels differently on rounded focus rings.
      maxDiffPixels: 5,
    },
  },
});
