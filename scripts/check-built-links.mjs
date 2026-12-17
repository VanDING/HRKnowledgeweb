#!/usr/bin/env node

import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";
import { parseFragment } from "parse5";
import { SITE_ORIGIN } from "../src/lib/site.mjs";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const distRoot = path.join(projectRoot, "dist");
const allowlistPath = path.join(projectRoot, "scripts", "link-check-allowlist.json");

async function loadAllowlist() {
  try {
    const values = JSON.parse(await readFile(allowlistPath, "utf8"));
    const known = new Map();
    for (const [target, record] of Object.entries(values)) {
      if (!target.startsWith("/") || !record.zh || !record.en || !Array.isArray(record.from) || !record.from.length)
        throw new TypeError("missing citation names or source routes for " + target);
      known.set(target, new Set(record.from));
    }
    return known;
  } catch (error) {
    if (error?.code === "ENOENT") return new Map();
    throw new Error(`Cannot read ${allowlistPath}: ${error.message}`);
  }
}

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const target = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(target)));
    else files.push(target);
  }
  return files;
}

function routeForFile(file) {
  const relative = path.relative(distRoot, file).split(path.sep).join("/");
  if (relative === "index.html") return "/";
  if (relative.endsWith("/index.html")) return `/${relative.slice(0, -"index.html".length)}`;
  return `/${relative}`;
}

const files = await walk(distRoot);
const htmlFiles = files.filter((file) => file.endsWith(".html"));
const routes = new Set(files.map(routeForFile));
const canonicalUrls = new Map();
const allowlist = await loadAllowlist();
const missing = new Map();
const gaps = new Map();
const ids = new Map();
const anchors = [];
let checked = 0;
let references = 0;

function checkPageMetadata(route, html) {
  const head = parseFragment(html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[1] ?? "");
  const tags = head.childNodes
    .filter((node) => node.tagName === "link" || node.tagName === "meta")
    .map((node) => Object.fromEntries(node.attrs.map(({ name, value }) => [name, value])));
  const canonical = tags.filter((tag) => tag.rel === "canonical").map((tag) => tag.href);
  const robots = tags.find((tag) => tag.name === "robots")?.content ?? "";
  if (route === "/") {
    for (const name of ["google-site-verification", "msvalidate.01"]) {
      const matches = tags.filter((tag) => tag.name === name);
      assert.ok(matches.length === 1 && matches[0].content?.trim(), "Homepage verification: " + name);
    }
  }
  if (route === "/404.html") {
    assert.match(robots, /\bnoindex\b/i, route);
    assert.equal(canonical.length, 0, route);
    return;
  }
  if (tags.some((tag) => tag["http-equiv"]?.toLowerCase() === "refresh")) return;
  const expected = new URL(route, SITE_ORIGIN).href;
  assert.doesNotMatch(robots, /\b(noindex|none|nosnippet)\b/i, route);
  assert.deepEqual(canonical, [expected], "Canonical URL: " + route);
  assert.equal(tags.find((tag) => tag.property === "og:url")?.content, expected, "og:url: " + route);
  const image = tags.find((tag) => tag.property === "og:image");
  assert.equal(new URL(image.content).origin, SITE_ORIGIN, "og:image: " + route);
  const schema = head.childNodes.find((tag) => tag.tagName === "script" &&
    tag.attrs.some(({ name, value }) => name === "type" && value === "application/ld+json"));
  const article = schema && JSON.parse(schema.childNodes[0].value);
  if (article) assert.equal(article.url, expected, "Structured data URL: " + route);
  canonicalUrls.set(expected, article?.dateModified ?? article?.datePublished);
}

async function checkDiscovery() {
  const read = (file) => readFile(path.join(distRoot, file), "utf8");
  const robots = await read("robots.txt");
  assert.match(robots, /^User-agent:\s*\*\s+Allow:\s*\/\s*$/im);
  assert.deepEqual([...robots.matchAll(/^Sitemap:\s*(\S+)/gim)].map((m) => m[1]),
    [SITE_ORIGIN + "/sitemap-index.xml"], "robots.txt sitemap");
  const listed = new Set();
  let dated = 0;
  const index = await read("sitemap-index.xml");
  for (const [, part] of index.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const url = new URL(part);
    assert.equal(url.origin, SITE_ORIGIN, part);
    assert.match(url.pathname, /^\/sitemap-\d+\.xml$/);
    const chunk = await read(url.pathname.slice(1));
    for (const [, entry] of chunk.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
      const page = entry.match(/<loc>([^<]+)<\/loc>/)?.[1];
      assert.ok(canonicalUrls.has(page), "Non-canonical sitemap URL: " + page);
      assert.ok(!listed.has(page), "Duplicate sitemap URL: " + page);
      const modified = entry.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1];
      assert.equal(modified?.slice(0, 10), canonicalUrls.get(page), "Sitemap lastmod: " + page);
      if (modified) dated++;
      listed.add(page);
    }
  }
  for (const url of canonicalUrls.keys()) assert.ok(listed.has(url), "Missing from sitemap: " + url);

  const llms = await read("llms.txt");
  assert.ok(llms.includes("Home: " + SITE_ORIGIN + "/"), "Missing home in llms.txt");
  for (const [link] of llms.matchAll(/https?:\/\/[^\s)]+/g)) {
    const url = new URL(link);
    if (url.hostname === "github.com") continue;
    assert.equal(url.origin, SITE_ORIGIN, "llms.txt: " + link);
    assert.ok(routes.has(decodeURIComponent(url.pathname)), "Missing llms.txt target: " + link);
  }
  console.log(`Discovery passed: ${listed.size} canonical URLs, ${dated} dates, sitemap, robots.txt and llms.txt.`);
}

function record(map, target, route) {
  const sources = map.get(target) || new Set();
  sources.add(route);
  map.set(target, sources);
}
for (const file of htmlFiles) {
  const route = routeForFile(file);
  const html = await readFile(file, "utf8");
  checkPageMetadata(route, html);
  const markup = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
  ids.set(route, new Set([...markup.matchAll(/\sid=["']([^"']+)["']/gi)].map((m) => m[1])));
  for (const [, target] of markup.matchAll(/\sdata-unavailable="([^"]+)"/gi)) {
    record(gaps, target, route);
    references++;
  }
  for (const [, raw] of markup.matchAll(/\shref=["']([^"']*)["']/gi)) {
    const href = raw.trim().replaceAll("&amp;", "&");
    if (!href || href === "#") {
      record(missing, href || "(empty href)", route);
      continue;
    }
    let url, pathname;
    try {
      url = new URL(href, SITE_ORIGIN + route);
      if (url.origin !== SITE_ORIGIN) continue;
      pathname = decodeURIComponent(url.pathname);
    } catch {
      record(missing, href, route);
      continue;
    }
    checked++;
    const target = routes.has(pathname) ? pathname : pathname + "/";
    if (!routes.has(target)) record(missing, pathname, route);
    else if (url.hash && target.endsWith("/")) anchors.push({ route, target, hash: url.hash });
  }
}
await checkDiscovery();
for (const { route, target, hash } of anchors) {
  let name;
  try {
    name = decodeURIComponent(hash.slice(1));
  } catch {
    name = "";
  }
  if (!ids.get(target)?.has(name)) record(missing, target + hash, route);
}

// A known content gap is allowed only as non-interactive text. No dead href is excused.
const unexpected = new Map();
for (const [target, origins] of gaps) {
  for (const origin of origins) {
    if (routes.has(target) || routes.has(target + "/") || !allowlist.get(target)?.has(origin))
      record(unexpected, target, origin);
  }
}
const stale = [...allowlist.keys()].filter((target) => routes.has(target) || routes.has(target + "/"));
for (const [type, failures] of [
  ["broken internal links", missing],
  ["new unresolved sources", unexpected],
]) {
  if (failures.size === 0) continue;
  console.error(`${failures.size} ${type}`);
  for (const [target, sources] of [...failures].slice(0, 30)) {
    console.error(`  ${target} <- ${[...sources].slice(0, 3).join(", ")}`);
  }
  process.exitCode = 1;
}
if (stale.length) console.warn("Resolved source gaps to remove from the list:", stale);
if (!process.exitCode) {
  console.log(
    `Built links passed: ${checked} internal links across ${htmlFiles.length} pages, including ${anchors.length} anchors.`,
  );
  console.log(
    `Non-clickable citations: ${references} references to ${gaps.size} known missing targets.`,
  );
}
