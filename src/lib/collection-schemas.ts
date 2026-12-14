import { z } from "astro/zod";
import { CARD_STATUSES } from "./status.ts";

// Keep metadata accepted by sync and Astro aligned. Fields not used for
// validation are passed through for Obsidian-specific annotations.
const lazyField = () => z.any().optional().nullable();

export const wikiEntrySchema = z.object({
  type: z.string().optional().nullable(),
  title: z.string().optional().nullable(),
  title_zh: z.string().nullish(),
  title_en: z.string().nullish(),
  description_zh: z.string().nullish(),
  description_en: z.string().nullish(),
  language: z.string().nullish(),
  aliases: lazyField(),
  description: z.string().optional().nullable(),
  domains: lazyField(),
  tags: lazyField(),
  sources: lazyField(),
  status: z.enum(CARD_STATUSES).optional().nullable(),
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

export const viewEntrySchema = z.object({
  title_zh: z.string().nullish(),
  title_en: z.string().nullish(),
  description_zh: z.string().nullish(),
  description_en: z.string().nullish(),
  language: z.string().nullish(),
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
