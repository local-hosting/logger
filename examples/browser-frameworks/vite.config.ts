import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import vue from "@vitejs/plugin-vue";
import { svelte } from "@sveltejs/vite-plugin-svelte";

const exampleRoot = path.dirname(fileURLToPath(import.meta.url));
const pkgRoot = path.resolve(exampleRoot, "../..");

export default defineConfig({
  root: exampleRoot,
  /** Relative asset URLs so `docs/demo` works on GitHub Pages or any static host. */
  base: "./",
  plugins: [
    svelte(),
    vue(),
    react({ include: /\.(jsx|tsx)$/ }),
  ],
  resolve: {
    conditions: ["browser", "import", "module", "default"],
    alias: [
      {
        find: "@local-hosting/logger/browser",
        replacement: path.join(pkgRoot, "src/browser.ts"),
      },
      {
        find: "@local-hosting/logger/react",
        replacement: path.join(pkgRoot, "src/react/index.ts"),
      },
      {
        find: "@local-hosting/logger/vue",
        replacement: path.join(pkgRoot, "src/vue/index.ts"),
      },
      {
        find: "@local-hosting/logger/svelte",
        replacement: path.join(pkgRoot, "src/svelte/index.ts"),
      },
      {
        find: "@local-hosting/logger",
        replacement: path.join(pkgRoot, "src/index.ts"),
      },
    ],
  },
  build: {
    outDir: path.join(pkgRoot, "docs/demo"),
    emptyOutDir: true,
  },
  server: {
    port: 5179,
    strictPort: true,
  },
  preview: {
    port: 5179,
    strictPort: true,
  },
});
