import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";
import { wikiEntrySchema, viewEntrySchema } from "./lib/collection-schemas";

const wiki = defineCollection({
  loader: glob({ pattern: "**/[^_]*.md", base: "./src/content/wiki" }),
  schema: wikiEntrySchema,
});

const views = defineCollection({
  loader: glob({ pattern: "**/[^_]*.md", base: "./src/content/views" }),
  schema: viewEntrySchema,
});

const blogEntrySchema = z.object({
  title: z.string(),
  date: z.date(),
  updated: z.date().optional(),
  description: z.string().optional(),
  tags: z.array(z.string()).optional(),
  draft: z.boolean().optional(),
});

const blog = defineCollection({
  loader: glob({ pattern: "**/[^_]*.md", base: "./src/content/blog" }),
  schema: blogEntrySchema,
});

export const collections = { wiki, views, blog };
