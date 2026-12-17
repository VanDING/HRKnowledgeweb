import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { readFileSync } from "node:fs";
import path from "node:path";
import { SITE_ORIGIN } from "./src/lib/site.mjs";

const modified = new Map<string, string>();

export default defineConfig({
  site: SITE_ORIGIN,
  // Dynamic JSON endpoints have a file extension. Page links still use a trailing slash.
  trailingSlash: "ignore",
  markdown: {
    shikiConfig: {
      theme: "github-light",
    },
  },
  integrations: [
    {
      name: "article-sitemap-dates",
      hooks: {
        // Reuse the dates published on the pages. Deploy times are not content updates.
        "astro:build:done"({ assets }) {
          modified.clear();
          for (const files of assets.values()) {
            for (const file of files) {
              if (!file.pathname.endsWith("/index.html")) continue;
              const html = readFileSync(file, "utf8");
              const json = html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)?.[1];
              if (!json) continue;
              const { url, dateModified, datePublished } = JSON.parse(json);
              const date = dateModified ?? datePublished;
              if (url && date && Number.isFinite(Date.parse(date))) {
                modified.set(url, date);
              }
            }
          }
        },
      },
    },
    sitemap({
      filter: (page) => !page.includes("/404/"),
      serialize: (item) => ({ ...item, lastmod: modified.get(item.url) }),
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
