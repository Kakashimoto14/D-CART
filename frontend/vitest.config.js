import { defineConfig } from "vitest/config";

export default defineConfig({
  define: { __SAMPLE_CATALOG__: "false" },
  test: {
    environment: "jsdom",
    setupFiles: "./src/test/setup.js",
    globals: true
  }
});
