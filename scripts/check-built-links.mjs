#!/usr/bin/env node

import { access, readdir, readFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const distRoot = path.join(projectRoot, "dist");
const allowlistPath = path.join(projectRoot, "scripts", "link-check-allowlist.json");

async function loadAllowlist() {
  try {
    const values = JSON.parse(await readFile(allowlistPath, "utf8"));
    if (!Array.isArray(values) || values.some((value) => typeof value !== "string")) {
      throw new TypeError("expected an array of route strings");
    }
    return new Set(values);
  } catch (error) {
    if (error?.code === "ENOENT") return new Set();
    throw new Error(`Cannot read ${allowlistPath}: ${error.message}`);
  }
}

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const target = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await walk(target));
    else files.push(target);
  }
  return files;
}

async function exists(target) {
  try {
    await access(target);
    return true;
  } catch {
    return false;
  }
}

function routeForFile(file) {
  const relative = path.relative(distRoot, file).split(path.sep).join("/");
  if (relative === "index.html") return "/";
  if (relative.endsWith("/index.html")) return `/${relative.slice(0, -"index.html".length)}`;
  return `/${relative}`;
}

async function resolvesToBuiltFile(pathname) {
  let decoded;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    return false;
  }
  const relative = decoded.replace(/^\/+/, "");
  const direct = path.join(distRoot, relative);
  const candidates = decoded.endsWith("/")
    ? [path.join(direct, "index.html")]
    : [direct, `${direct}.html`, path.join(direct, "index.html")];
  for (const candidate of candidates) {
    if (await exists(candidate)) return true;
  }
  return false;
}

const files = await walk(distRoot);
const htmlFiles = files.filter((file) => file.endsWith(".html"));
const missing = new Map();
const allowlist = await loadAllowlist();
let checked = 0;

for (const file of htmlFiles) {
  const route = routeForFile(file);
  const html = await readFile(file, "utf8");
  const staticHtml = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
  const hrefs = [...staticHtml.matchAll(/\bhref=["']([^"']+)["']/gi)].map((match) => match[1]);
  for (const href of hrefs) {
    if (!href || href.startsWith("#") || /^(mailto:|tel:|data:|javascript:)/i.test(href)) continue;
    let url;
    try {
      url = new URL(href, `https://local.invalid${route}`);
    } catch {
      continue;
    }
    if (url.origin !== "https://local.invalid") continue;
    checked += 1;
    if (await resolvesToBuiltFile(url.pathname)) continue;
    const sources = missing.get(url.pathname) || new Set();
    sources.add(route);
    missing.set(url.pathname, sources);
  }
}

const unexpected = new Map([...missing].filter(([target]) => !allowlist.has(target)));
const knownSourceGaps = new Map([...missing].filter(([target]) => allowlist.has(target)));
const staleAllowlist = [...allowlist].filter((target) => !missing.has(target));

if (unexpected.size > 0) {
  console.error(`broken internal routes: ${unexpected.size} unexpected, ${knownSourceGaps.size} known source gaps (${checked} links checked)`);
  for (const [target, sources] of [...unexpected.entries()].slice(0, 100)) {
    console.error(`  ${target} <- ${[...sources].slice(0, 3).join(", ")}`);
  }
  if (unexpected.size > 100) console.error(`  ... and ${unexpected.size - 100} more`);
  process.exit(1);
}

if (staleAllowlist.length > 0) {
  console.warn(`link allowlist has ${staleAllowlist.length} resolved route(s); remove them from scripts/link-check-allowlist.json`);
  for (const target of staleAllowlist) console.warn(`  ${target}`);
}

console.log(
  `built-link check passed: ${checked} internal links across ${htmlFiles.length} pages` +
  (knownSourceGaps.size ? `; ${knownSourceGaps.size} known source gaps allowlisted` : "")
);
