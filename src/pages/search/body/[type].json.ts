import { article } from "@lib/article";
import { getContentIndex } from "@lib/content-index";
import { localizeArticle } from "@lib/reading";
import { library, cleanText } from "@lib/library";
import { CARD_TYPES, VIEW_TYPES } from "@lib/domains";
export const getStaticPaths = () =>
  [...CARD_TYPES, ...VIEW_TYPES].map(({ type }) => ({ params: { type } }));
export async function GET({ params }: { params: Record<string, string> }) {
  const { all, byUrl } = await library();
  const { resolveContentLink } = await getContentIndex();
  const entries = all.filter((item) => item.type === params.type);
  return Response.json(
    Object.fromEntries(entries.map(({id, entry}) => {
      const body=entry.body || "";
      const {html}=article(body,resolveContentLink,entry.collection+"/"+entry.id);
      const {translatedText}=localizeArticle(html,byUrl);
      // Keep the original searchable and add translated passages only for opt-in full-text search.
      return [id, [cleanText(body), ...translatedText].join("\n")];
    })),
  );
}
