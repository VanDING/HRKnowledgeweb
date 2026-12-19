import { library } from "@lib/library";
import { SITE_NAME } from "@lib/site.mjs";
import type { APIRoute } from "astro";
const cdata = (s: string) => s.replaceAll("]]>", "]]]]><![CDATA[>");
export const GET: APIRoute = async ({ site }) => {
  if (!site) throw new Error("RSS requires a configured site");
  const siteUrl = site.origin;
  const { cards } = await library();
  const items = cards
    .flatMap((item) => {
      const value = item.entry.data.created;
      if (!value || item.pending) return [];
      const created = new Date(value as string | Date).getTime();
      if (!Number.isFinite(created)) return [];
      return [
        {
          title: cdata(item.title),
          desc: cdata(item.description),
          url: new URL(item.url, site).href,
          created,
        },
      ];
    })
    .sort((a, b) => b.created - a.created || a.url.localeCompare(b.url))
    .slice(0, 100);

  const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/">
  <channel>
    <title>${SITE_NAME}</title>
    <description>${SITE_NAME} Operating System - 从经典管理著作、法规、研究与案例中构建的专业知识库</description>
    <link>${siteUrl}</link>
    <language>zh-cn</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${siteUrl}/feed.xml" rel="self" type="application/rss+xml"/>
    ${items
      .map(
        (item) => `
    <item>
      <title><![CDATA[${item.title}]]></title>
      <description><![CDATA[${item.desc}]]></description>
      <link>${item.url}</link>
      <guid>${item.url}</guid>
      <pubDate>${new Date(item.created).toUTCString()}</pubDate>
    </item>`,
      )
      .join("")}
  </channel>
</rss>`;

  return new Response(feed, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
    },
  });
};
