import { getCollection } from "astro:content";
import { TYPE_TO_DIR, CARD_TYPE_MAP, VIEW_TYPE_MAP } from "@lib/domains";
import { safeStrings } from "@lib/content";

function entrySlug(entry: any): string {
  return (((entry as any).slug || (entry as any).id || "") as string).replace(/\.md$/, "");
}

export async function GET() {
  const [allEntries, allViews] = await Promise.all([
    getCollection("wiki"),
    getCollection("views"),
  ]);

  const wikiIndex = allEntries
    .filter((e) => e.data.type && TYPE_TO_DIR[e.data.type as string])
    .map((e) => {
      const slug = entrySlug(e);
      const cleanSlug = slug.split("/").pop() || slug;
      const dir = TYPE_TO_DIR[e.data.type as string];
      const domains = e.data.domains
        ? (Array.isArray(e.data.domains) ? e.data.domains : [e.data.domains]).filter(Boolean)
        : [];
      return {
        id: `${dir}/${cleanSlug}`,
        title: e.data.title || cleanSlug,
        description: (e.data.description || "").slice(0, 300),
        type: e.data.type,
        typeLabel: CARD_TYPE_MAP[e.data.type as string]?.label || (e.data.type as string),
        symbol: CARD_TYPE_MAP[e.data.type as string]?.symbol || "◈",
        dir,
        slug: cleanSlug,
        url: `/${dir}/${cleanSlug}/`,
        domains: safeStrings(domains).slice(0, 3),
        sources: safeStrings(e.data.sources).slice(0, 2),
        aliases: safeStrings(e.data.aliases),
        tags: safeStrings(e.data.tags),
        status: e.data.status || "",
      };
    });

  const viewIndex = allViews
    .filter((e) => e.data.view_type && entrySlug(e))
    .map((e) => {
      const slug = entrySlug(e);
      const viewType = e.data.view_type as string;
      const info = VIEW_TYPE_MAP[viewType] || {
        label: viewType === "domain" ? "Domain View" : viewType,
        symbol: viewType === "domain" ? "◉" : "◈",
      };
      return {
        id: `view/${slug}`,
        title: e.data.title || slug.split("/").pop() || slug,
        description: e.data.description || (e.data as any).topic_narrative || "",
        type: viewType,
        typeLabel: info.label,
        symbol: info.symbol,
        dir: "explore",
        slug,
        url: `/explore/${slug}/`,
        domains: safeStrings(e.data.domain_slug).slice(0, 3),
        sources: [],
        aliases: [],
        tags: safeStrings(e.data.tags),
        status: (e.data as any).status || "",
      };
    });

  const searchIndex = [...wikiIndex, ...viewIndex];

  return new Response(JSON.stringify(searchIndex), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "public, max-age=0, must-revalidate",
    },
  });
}
