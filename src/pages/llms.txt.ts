import type { APIRoute } from "astro";
import { SITE_NAME } from "@lib/site.mjs";

export const GET: APIRoute = ({ site }) => {
  if (!site) throw new Error("llms.txt requires a configured site");
  const { origin } = site;
  return new Response(`# ${SITE_NAME} OS

> A professional HR knowledge base distilled from 63 books, official laws, research, and cases. Browse by domain, type, learning path or topic.

## About

This website is a comprehensive HR (Human Resources) knowledge operating system. It contains structured knowledge cards extracted from authoritative management literature, organized by domain, concept type, and learning path. The content covers the full spectrum of HR management: from organizational behavior and psychology foundations to strategic HRM, talent management, compensation, and emerging topics like DEIB, HR analytics, and AI in HR.

## Core Pages

- Home: ${origin}/
- Domains: ${origin}/domains/ (26 HR knowledge domains)
- Topics: ${origin}/topics/ (cross-domain thematic analysis)
- Learning Paths: ${origin}/paths/ (structured learning routes for HR professionals)
- Knowledge Types: ${origin}/types/ (8 card types: Concepts, Frameworks, Playbooks, Metrics, Templates, Cases, Evidence, References)
- Blog: ${origin}/blog/ (personal articles & insights)
- Search: ${origin}/search/ (filter by domain and type, with optional full-text search)

## Content Summary

### Coverage
- Current counts for individual domains are available at ${origin}/domains/
- A single card can belong to multiple domains.
- The search index at ${origin}/search/index.json contains public cards and guides.

### Language
- Primary: Chinese (Simplified)
- The interface supports English. English terms and summaries are available for selected entries.
- Articles retain their original language.

## Additional Resources
- Feed: ${origin}/feed.xml
- Sources: ${origin}/sources/ (books, mainland laws, Hong Kong ordinances, reports, studies, tools, and theories)

## Related
- GitHub: https://github.com/VanDING/HRKnowledgeweb
`);
};
