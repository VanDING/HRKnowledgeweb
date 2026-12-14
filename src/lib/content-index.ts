import { getCollection } from "astro:content";
import { createContentLinkResolver, type ContentLinkResolver } from "./content";

interface ContentIndex {
  resolveContentLink: ContentLinkResolver;
  wikiByPath: Map<string, any>;
  viewsByPath: Map<string, any>;
}

let cachedIndex: Promise<ContentIndex> | undefined;

function entrySlug(entry: any): string {
  return ((((entry as any).slug || (entry as any).id || "") as string).replace(/\.md$/, ""));
}

export function getContentIndex(): Promise<ContentIndex> {
  if (!cachedIndex || import.meta.env.DEV) {
    cachedIndex = Promise.all([
      getCollection("wiki"),
      getCollection("views"),
    ]).then(([wikiEntries, viewEntries]) => ({
      resolveContentLink: createContentLinkResolver(wikiEntries, viewEntries),
      wikiByPath: new Map(wikiEntries.map((entry) => [`wiki/${entrySlug(entry)}.md`, entry])),
      viewsByPath: new Map(viewEntries.map((entry) => [`views/${entrySlug(entry)}.md`, entry])),
    }));
  }
  return cachedIndex;
}
