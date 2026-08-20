# HRKnowledge content sync

`/Users/van/projects/HRKnowledge` is the authoritative content repository. The
Web project consumes its `wiki/` and `views/` trees; content should be corrected
upstream and then synchronized here.

## Routine workflow

```sh
npm run sync:content:dry-run
npm run sync:content
npm run verify
```

`sync:content:dry-run` reports drift without writing. `sync:content` copies only
changed files and updates `.content-sync-manifest.json` with the source commit
and SHA-256 hash of every managed file. `verify` then checks content drift,
builds the full static site, and audits built internal links.

Set `HR_KNOWLEDGE_ROOT=/absolute/path` when the source checkout is not the
default sibling directory.

## Deletion and local-change safety

The manifest defines which files are sync-managed. A source deletion removes a
Web copy only when its current hash still matches the previous manifest. A
locally edited stale file is reported as `protected` and is never deleted. A
protected file makes `sync:content:check` fail and aborts a write-mode sync so
it cannot disappear silently or fall out of manifest ownership.

## Web projections

- Standard wiki card types continue to publish at their existing top-level
  routes such as `/concepts/` and `/playbooks/`.
- `views/` publish below `/explore/`; historical renamed paths are resolved to
  canonical current views by the Web link resolver.
- `wiki/datasets/` remains in the synchronized content mirror but is
  intentionally not exposed as a standalone collection, routed, or indexed
  until those cards are ready for publication.
- Search indexes card titles, descriptions, aliases, tags, and views.

## Link audit policy

The build audit fails on every newly broken internal route. Source references
for which no destination card exists yet are recorded in
`scripts/link-check-allowlist.json`. Keep that list narrow: when an upstream card
is added or a reference is repaired, the audit reports the now-stale entry so it
can be removed.

Before committing a sync, confirm that the manifest records the expected source
commit, `source_dirty` is `false`, the content diff is plausible, and
`npm run verify` passes.
