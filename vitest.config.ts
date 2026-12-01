import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import vue from "@vitejs/plugin-vue";
import { svelte } from "@sveltejs/vite-plugin-svelte";

const rootDir = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [react(), vue(), svelte()],
  resolve: {
    alias: [
      {
        find: "@local-hosting/logger/browser",
        replacement: path.join(rootDir, "src/browser.ts"),
      },
      {
        find: "@local-hosting/logger/react",
        replacement: path.join(rootDir, "src/react/index.ts"),
      },
      {
        find: "@local-hosting/logger/vue",
        replacement: path.join(rootDir, "src/vue/index.ts"),
      },
      {
        find: "@local-hosting/logger/svelte",
        replacement: path.join(rootDir, "src/svelte/index.ts"),
      },
      {
        find: "@local-hosting/logger",
        replacement: path.join(rootDir, "src/index.ts"),
      },
    ],
  },
  test: {
    include: ["test/**/*.test.ts", "test/**/*.test.tsx"],
    environment: "node",
    environmentMatchGlobs: [
      ["test/**/*.integration.test.{ts,tsx}", "jsdom"],
      ["test/vue-adapter.integration.test.ts", "jsdom"],
      ["test/svelte-adapter.integration.test.ts", "jsdom"],
    ],
  },
});
