#!/usr/bin/env node

import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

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
const allowlist = await loadAllowlist();
const missing = new Map();
const gaps = new Map();
const ids = new Map();
const anchors = [];
let checked = 0;
let references = 0;

function record(map, target, route) {
  const sources = map.get(target) || new Set();
  sources.add(route);
  map.set(target, sources);
}
for (const file of htmlFiles) {
  const route = routeForFile(file);
  const html = await readFile(file, "utf8");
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
      url = new URL(href, "https://hrknowledge.dev" + route);
      if (url.origin !== "https://hrknowledge.dev") continue;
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
