import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import path from "node:path";

export default defineConfig({
  site: "https://hrknowledge.dev",
  // Dynamic JSON endpoints have a file extension. Page links still use a trailing slash.
  trailingSlash: "ignore",
  markdown: {
    shikiConfig: {
      theme: "github-light",
    },
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes("/404/"),
      changefreq: "weekly",
      priority: 0.7,
    }),
  ],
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
