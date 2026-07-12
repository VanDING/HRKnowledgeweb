import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import path from "node:path";

export default defineConfig({
  site: "https://hrknowledge.dev",
  markdown: {
    shikiConfig: {
      theme: "github-light",
    },
  },
  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: {
        "@": path.resolve(import.meta.dirname!, "./src"),
        "@components": path.resolve(import.meta.dirname!, "./src/components"),
        "@layouts": path.resolve(import.meta.dirname!, "./src/layouts"),
        "@lib": path.resolve(import.meta.dirname!, "./src/lib"),
        "@styles": path.resolve(import.meta.dirname!, "./src/styles"),
      },
    },
  },
});
