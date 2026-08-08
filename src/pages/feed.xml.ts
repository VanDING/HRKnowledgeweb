import { getCollection } from "astro:content";
import { TYPE_TO_DIR } from "@lib/domains";
import type { APIRoute } from "astro";

export const GET: APIRoute = async () => {
  const siteUrl = "https://hrknowledge.dev";

  // Collect wiki entries with valid dates
  const entries = await getCollection("wiki");
  const items = entries
    .filter((e) => {
      const slug = ((e as any).slug || (e as any).id || "") as string;
      return slug.trim() && e.data.type && TYPE_TO_DIR[e.data.type as string];
    })
    .map((entry) => {
      const fullSlug = ((entry as any).slug || (entry as any).id || "") as string;
      const dir = TYPE_TO_DIR[entry.data.type as string];
      const cleanSlug = fullSlug.split("/").pop() || fullSlug;
      const title = entry.data.title || cleanSlug;
      const desc = entry.data.description || "";
      const created = entry.data.created
        ? typeof entry.data.created === "string" ? entry.data.created : new Date(entry.data.created as Date).toISOString()
        : new Date().toISOString();
      const url = `${siteUrl}${dir}/${cleanSlug}/`;
      return { title, desc, created, url };
    })
    .sort((a, b) => new Date(b.created).getTime() - new Date(a.created).getTime())
    .slice(0, 100); // latest 100 items

  const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/">
  <channel>
    <title>Human Resource Knowledge</title>
   <description>Human Resource Knowledge Operating System - 从经典管理著作、法规、研究与案例中构建的专业知识库</description>
    <link>${siteUrl}</link>
    <language>zh-cn</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${siteUrl}/feed.xml" rel="self" type="application/rss+xml"/>
    ${items.map((item) => `
    <item>
      <title><![CDATA[${item.title}]]></title>
      <description><![CDATA[${item.desc}]]></description>
      <link>${item.url}</link>
      <guid>${item.url}</guid>
      <pubDate>${new Date(item.created).toUTCString()}</pubDate>
    </item>`).join("")}
  </channel>
</rss>`;

  return new Response(feed, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
    },
  });
};
