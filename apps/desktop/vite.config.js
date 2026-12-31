import { defineConfig } from "vite";
import { sveltekit } from "@sveltejs/kit/vite";
import adapter from "@sveltejs/adapter-static";
import { vitePreprocess } from "@sveltejs/vite-plugin-svelte";
import process from "node:process";
const host = process.env.TAURI_DEV_HOST;

// Prevent Tailwind CSS v4 from parsing layerchart's .svelte virtual CSS
// modules (they contain Svelte syntax like `Snippet` that Lightning CSS rejects).
const skipLayerchartStyles = {
  name: "skip-layerchart-styles",
  enforce: "pre",
  transform(_code, id) {
    if (id.includes("/layerchart/") && id.includes("?svelte&type=style&lang.css")) {
      return { code: _code };
    }
  },
};

// https://vite.dev/config/
export default defineConfig(() => ({
<<<<<<< HEAD:apps/desktop/vite.config.js
  plugins: [
    sveltekit({
      preprocess: vitePreprocess(),
      adapter: adapter({
        fallback: "index.html",
      }),
    }),
  ],
=======
  plugins: [skipLayerchartStyles, tailwindcss(), sveltekit()],

  // @lucide/svelte and @humanspeak/svelte-motion ship .svelte files in
  // node_modules; esbuild can't pre-bundle them (no loader for .svelte),
  // so they must go through the normal plugin pipeline instead.
  optimizeDeps: {
    exclude: ["@lucide/svelte", "@humanspeak/svelte-motion", "layerchart"],
  },
>>>>>>> 3b5e17d1aebd9451f81a8c7e0814b08f8c3db71b:mobile/vite.config.js

  // Vite options tailored for Tauri development and only applied in `tauri dev` or `tauri build`
  //
  // 1. prevent Vite from obscuring rust errors
  clearScreen: false,
  // 2. tauri expects a fixed port, fail if that port is not available
  server: {
    port: 1420,
    strictPort: true,
    host: host || "127.0.0.1",
    hmr: host
      ? {
          protocol: "ws",
          host,
          port: 1421,
        }
      : undefined,
    watch: {
      // 3. tell Vite to ignore watching `src-tauri`
      ignored: ["**/src-tauri/**"],
    },
  },
}));
