# HRKnowledge content sync

The sibling checkout `../HRKnowledge` is the authoritative content repository. The
Web project consumes its `wiki/` and `views/` trees. Correct the source upstream
before synchronizing it here.

## Frontend development

Run `npm ci` and `npm run dev` in the Web repository. Use `npm run verify:web`
to build the checked-in content and check TypeScript, links, domain filters,
index coverage, evidence and RSS. Run `npm run check:snapshot` to check the
local wiki and view files against the recorded SHA-256 hashes and the metadata
schemas. Both commands work without an upstream checkout and neither copies
source content.

## Routine workflow

```sh
npm run sync:content:dry-run
npm run sync:content
npm run verify
```

`sync:content:dry-run` reports drift without writing. Each mode skips temporary
files and backup suffixes including `.bak-*`. The preflight parses YAML and
validates wiki and view metadata against the same schemas as the Astro build.
It reports all offending fields before writing anything.

`sync:content` copies only changed files and updates `.content-sync-manifest.json` with the source commit
and SHA-256 hash of every managed file. `verify` checks the content mirror before running `verify:web`.

Set `HR_KNOWLEDGE_ROOT=/absolute/path` when the source checkout is not the
default sibling directory.

## Deletion and local-change safety

The manifest defines which files are sync-managed. A source deletion removes a
Web copy only when its current hash still matches the previous manifest. A
locally edited stale file is reported as `protected` and is never deleted. A
protected file makes `sync:content:check` fail and aborts a write-mode sync so
it cannot disappear silently or fall out of manifest ownership.

## Web projections

- The Web copy maps top-level YAML `status: draft` to `status: stable` for
  wiki and view Markdown files before validation and hashing. The upstream
  editing status, article body, missing statuses and blog visibility are
  independent. Snapshot checks still verify the actual Web files.
- Standard wiki card types continue to publish at their existing top-level
  routes such as `/concepts/` and `/playbooks/`.
- `views/` publish below `/explore/`. Historical paths are resolved to
  canonical current views by the Web link resolver.
- `wiki/datasets/` remains in the synchronized content mirror but is
  intentionally not exposed as a standalone collection, routed, or indexed
  until those cards are ready for publication.
- Chinese headings and summaries prefer explicit frontmatter, then the original
  metadata and editorial translations in `src/data/`. Keep translations in
  the Web layer when the source is a managed mirror.
- Search includes titles, aliases, headings, citations, findings, methods and tags.
  Body text is fetched by type only when full-text search is selected.

## Link audit policy

All broken internal links, empty links and missing page anchors fail the audit.
Unpublished targets must render as plain text with `data-unavailable`.
Only these non-interactive references can be listed in
`scripts/link-check-allowlist.json`. Each entry names its known referring pages and
display labels. A new occurrence on a different page or a missing reference
to a published route fails the audit. Optional related reading is displayed
separately and never counted as an exact match.

Before committing a sync, confirm that the manifest records the expected source
commit, `source_dirty` is `false`, the content diff is plausible, and
`npm run verify` passes.
