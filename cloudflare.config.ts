import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "spatius-docs-preview",
    compatibilityDate: "2026-12-02",
    workersDev: true,
    previewUrls: true,
    assets: { htmlHandling: "drop-trailing-slash" },
  },
});
