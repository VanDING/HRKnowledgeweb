import type { APIRoute } from "astro";

export const GET: APIRoute = ({ site }) => {
  if (!site) throw new Error("robots.txt requires a configured site");
  return new Response(`User-agent: *
Allow: /

# Crawl delay for polite crawling
Crawl-Delay: 2

# Sitemaps
Sitemap: ${site.origin}/sitemap-index.xml
`);
};
