import { getCollection } from "astro:content";
import { TYPE_TO_DIR, CARD_TYPE_MAP, CARD_TYPES } from "@lib/domains";

export async function GET() {
  const allEntries = await getCollection("wiki");

  const searchIndex = allEntries
    .filter((e) => e.data.type && TYPE_TO_DIR[e.data.type as string])
    .map((e) => {
      const slug = ((e as any).slug || (e as any).id || "") as string;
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
        domains: domains.slice(0, 3),
        sources: e.data.sources
          ? (Array.isArray(e.data.sources) ? e.data.sources : [e.data.sources]).filter(Boolean).slice(0, 2)
          : [],
        status: e.data.status || "",
      };
    });

  return new Response(JSON.stringify(searchIndex), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
