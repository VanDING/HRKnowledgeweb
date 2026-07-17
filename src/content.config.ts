import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

/*
 * Content schemas for the wiki and views collections.
 * All fields are liberal (optional + nullable + any) because
 * content is authored externally in Obsidian and YAML formatting
 * varies widely: mixed-type arrays, date objects, null values, etc.
 * The schema primarily enables content queries in Astro pages,
 * type enforcement happens at the page/component level.
 */

const lazyField = () => z.any().optional().nullable();

const wikiEntrySchema = z.object({
  type: z.string().optional().nullable(),
  title: z.string().optional().nullable(),
  aliases: lazyField(),
  description: z.string().optional().nullable(),
  domains: lazyField(),
  tags: lazyField(),
  sources: lazyField(),
  status: z.enum(["draft", "review", "stable", "extracted"]).optional().nullable(),
  created: z.union([z.string(), z.date()]).optional().nullable(),
  updated: z.union([z.string(), z.date()]).optional().nullable(),
  has_misconceptions: z.boolean().optional().nullable(),
  has_evidence: z.boolean().optional().nullable(),
  related_concepts: lazyField(),
  related_frameworks: lazyField(),
  related_playbooks: lazyField(),
  related_metrics: lazyField(),
  related_templates: lazyField(),
  related_cases: lazyField(),
  related_evidence: lazyField(),
}).passthrough();

const viewEntrySchema = z.object({
  type: z.string().optional().nullable(),
  view_type: z.string().optional().nullable(),
  id: z.string().optional().nullable(),
  title: z.string().optional().nullable(),
  description: z.string().optional().nullable(),
  domain_slug: lazyField(),
  tags: lazyField(),
  views_related: lazyField(),
  wiki_related: lazyField(),
  action_owner: z.string().optional().nullable(),
  action_duration: z.string().optional().nullable(),
  action_output: z.string().optional().nullable(),
  created: z.union([z.string(), z.date()]).optional().nullable(),
  updated: z.union([z.string(), z.date()]).optional().nullable(),
}).passthrough();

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
  description: z.string().optional(),
  tags: z.array(z.string()).optional(),
  draft: z.boolean().optional(),
});

const blog = defineCollection({
  loader: glob({ pattern: "**/[^_]*.md", base: "./src/content/blog" }),
  schema: blogEntrySchema,
});

export const collections = { wiki, views, blog };
