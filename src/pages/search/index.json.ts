import { library } from "@lib/library";
export async function GET() {
  const { all } = await library();
  // Never send Markdown bodies or private frontmatter to the default search.
  return Response.json(
    all.map(({ entry, original, aliases, ...item }) => ({
      ...item,
      aliases: [
        ...new Set([...aliases, original].filter((v) => v && v !== item.title && v !== item.en)),
      ],
      headings: Array.from((entry.body || "").matchAll(/^#{2,3} +(.+)$/gm), (m) => m[1]).join(" "),
    })),
  );
}
