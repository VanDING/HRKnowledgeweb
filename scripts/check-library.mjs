import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { load } from "js-yaml";
import { SITE_NAME, SITE_ORIGIN } from "../src/lib/site.mjs";
import { makeSearch } from "../src/lib/search.ts";
import { CARD_TYPES, DOMAINS, DOMAIN_BY_SLUG, VIEW_TYPES, resolveDomain } from "../src/lib/domains.ts";

const root = fileURLToPath(new URL("../", import.meta.url));
const read = (file) => readFileSync(root + file, "utf8");
const home = read("dist/index.html");
assert.ok(home.includes("HUMAN RESOURCES <span>KNOWLEDGE</span>"), "Homepage heading");
assert.ok(home.includes(`<meta property="og:site_name" content="${SITE_NAME}">`), "Site name");
assert.ok(read("dist/llms.txt").startsWith(`# ${SITE_NAME} OS`), "llms.txt site name");
const items = JSON.parse(read("dist/search/index.json"));
const search = makeSearch(items);
const cards = items.filter((item) => item.dir !== "explore");
const byURL = new Map(items.map((item) => [item.url, item]));
assert.ok(cards.length > 0 && items.length > cards.length, "Missing cards or guides");
assert.equal(byURL.size, items.length, "Duplicate route");
assert.equal(new Set(items.map((item) => item.id)).size, items.length, "Duplicate ID");
const han = /\p{Script=Han}/u;
for (const item of items) {
  assert.notEqual(item.status, "draft", "Draft in public index: " + item.id);
  assert.match(item.title, han, "Missing Chinese title: " + item.id);
  if (!item.pending) assert.match(item.description, han, "Missing Chinese synopsis: " + item.id);
  assert.ok(
    item.domains.length && item.domains.every((d) => DOMAIN_BY_SLUG.has(d)),
    "Check domain: " + item.id,
  );
  assert.ok(existsSync(root + "dist" + item.url + "index.html"), "Missing search target: " + item.id);
  assert.ok(!("body" in item || "entry" in item), "Body leaked into metadata index");
}
for (const guide of items.filter((i) => i.dir === "explore")) {
  assert.ok(guide.en && guide.descriptionEn, "Missing English guide label or summary: " + guide.id);
  if (guide.type === "domain") {
    const domain = DOMAIN_BY_SLUG.get(guide.domains[0]);
    assert.equal(guide.title, domain.zh, "Guide title and domain disagree: " + guide.id);
    assert.ok(read("dist/domains/" + domain.slug + "/index.html").includes('href="' + guide.url + '"'),
      "Guide unreachable from its domain: " + guide.url);
  }
}
const recruiting = items.find((i) => i.type === "domain" && i.title === "人才获取与配置");
assert.equal(recruiting?.domains[0], "talent-acquisition", "Recruiting guide misclassified");
const redirects = [
  ["/explore/domains/talent-acquisition/", "/explore/domains/talent/"],
  ["/explore/domains/performance-compensation/", "/explore/topics/compensation-linkage/"],
  ["/concepts/cmap-职业映射数据库/", "/concepts/cmap-occupation-mapping-database/"],
];
for (const [old, current] of redirects) {
  if (byURL.has(old) || !byURL.has(current)) continue;
  const html = read("dist" + old + "index.html");
  assert.ok(html.includes("url=" + current + '"'), "Wrong legacy redirect: " + old);
}
// These filenames are shared by several types. Verify the actual links in the body.
for (const [id, target] of [
  ["playbooks/offboarding-process", "/templates/exit-interview-form/"],
  ["playbooks/onboarding-process", "/playbooks/new-hire-orientation/"],
  ["playbooks/employee-relations-incident", "/playbooks/grievance-procedure/"],
]) {
  const body = read("dist/" + id + "/index.html").split('class="card-body"')[1]?.split("</article>")[0];
  assert.ok(body?.includes('href="' + target + '"'), "Wrong relative link from " + id);
}
for (const [id, resource] of [
  ["employee-silence", "/evidence/hao-2022-employee-silence/"],
  ["trust-in-leadership", "/evidence/legood-2020-trust-leadership/"],
  ["exit-interview-form", "/templates/exit-interview-form/"],
]) {
  const url = "/concepts/" + id + "/";
  if (!byURL.get(url)?.pending) continue;
  const html = read("dist" + url + "index.html").split("</article>")[0];
  assert.ok(html.includes('class="synopsis"') && html.includes('href="' + resource + '"'),
    "Incomplete page lacks its summary or resource: " + url);
}
for (const d of DOMAINS) {
  assert.equal(resolveDomain(d.slug), d.slug);
  const page = read("dist/domains/" + d.slug + "/index.html");
  const scoped = cards.filter((item) => item.domains.includes(d.slug));
  assert.equal(search("", d.slug, "wiki").length, scoped.length);
  for (const { type } of CARD_TYPES) {
    const total = scoped.filter((item) => item.type === type).length;
    if (!total) continue;
    assert.ok(
      page.replaceAll("&amp;", "&").includes("domain=" + d.slug + "&type=" + type + '"'),
      "Lost domain on " + d.slug + "/" + type,
    );
    assert.equal(search("", d.slug, type).length, total);
  }
}
for (const { type } of [...CARD_TYPES, ...VIEW_TYPES]) {
  const text = JSON.parse(read("dist/search/body/" + type + ".json"));
  const ids = items.filter((item) => item.type === type).map((item) => item.id);
  assert.deepEqual(Object.keys(text).sort(), ids.sort(), "Full-text coverage: " + type);
}
for (const q of ["招聘", "薪酬", "绩效管理", "反馈", "心理安全"]) {
  const found = new Set(search(q, "", "").map((hit) => hit.item.id));
  const titles = items.filter((item) => item.title.includes(q));
  assert.ok(titles.length > 0);
  for (const item of titles) assert.ok(found.has(item.id), q + " missed " + item.id);
}
assert.equal(search("performance management", "", "concept")[0].item.title, "绩效管理");
assert.ok(search("offer接受率", "", "evidence").length, "Findings not indexed");
assert.equal(
  search("示例全文检索词", "", "", { [cards[0].id]: "示例全文检索词" })[0].item.id,
  cards[0].id,
);
const evidence = cards.filter((c) => c.type === "evidence");
for (const row of evidence) {
  assert.ok(
    row.sources.length && row.methodology && row.findings.length,
    "Incomplete evidence: " + row.id,
  );
}
const rss = read("dist/feed.xml");
assert.ok(rss.includes(`<title>${SITE_NAME}</title>`), "RSS channel name");
assert.equal(rss.match(/<link>(.*?)<\/link>/)?.[1], SITE_ORIGIN, "RSS channel URL");
assert.equal(rss.match(/<atom:link href="([^"]+)"/)?.[1], SITE_ORIGIN + "/feed.xml", "RSS self URL");
const entries = [...rss.matchAll(/<item>([\s\S]*?)<\/item>/g)];
const seen = new Set();
let last = Infinity;
assert.ok(entries.length && entries.length <= 100, "Invalid feed length");
for (const [, entry] of entries) {
  const url = new URL(entry.match(/<link>(.*?)<\/link>/)[1]);
  assert.equal(url.origin, SITE_ORIGIN);
  assert.equal(entry.match(/<guid>(.*?)<\/guid>/)?.[1], url.href, "RSS GUID: " + url);
  const item = byURL.get(decodeURIComponent(url.pathname));
  assert.ok(item && !item.pending && !seen.has(item.id), "Invalid feed link: " + url);
  seen.add(item.id);
  const date = Date.parse(entry.match(/<pubDate>(.*?)<\/pubDate>/)[1]);
  const metadata = load(read("src/content/wiki/" + item.id + ".md").split(/^---\s*$/m)[1]);
  assert.equal(date, new Date(metadata.created).getTime(), "Feed date: " + item.id);
  assert.ok(date <= last, "Feed dates are out of order");
  last = date;
}
console.log(
  `Library passed: ${cards.length} cards, ${items.length - cards.length} guides, ${DOMAINS.length} domains, ${evidence.length} evidence cards, ${evidence.flatMap((i) => i.findings).length} findings, ${seen.size} RSS links.`,
);
