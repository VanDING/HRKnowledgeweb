import { makeSearch, PAGE_SIZE, type Document as SearchDoc } from "./search";
import { DOMAIN_BY_SLUG, CARD_TYPE_MAP, VIEW_TYPE_MAP } from "./domains";
const get = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const input = get<HTMLInputElement>("search-input"),
  type = get<HTMLSelectElement>("type-filter");
const domain = get<HTMLSelectElement>("domain-filter"),
  full = get<HTMLInputElement>("include-body");
const results = get("results"),
  count = get("result-count"),
  pager = get("pager"),
  empty = get("empty-state");
const english = () => document.documentElement.dataset.lang === "en";
const tr = (zh: string, en: string) => (english() ? en : zh);
const filterButtons = document.querySelectorAll<HTMLButtonElement>("#filter-bar [data-type]");
function syncButtons() {
  for (const button of filterButtons) {
    const active = type.value === button.dataset.type;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  }
}
const bodies = new Map<string, Promise<Record<string, string>>>();
let returnY: number | undefined;
let search: ReturnType<typeof makeSearch>,
  page = 1,
  version = 0,
  timer = 0;
function restore() {
  returnY = history.state?.listY;
  const p = new URLSearchParams(location.search);
  input.value = p.get("q") || "";
  for (const [key, select] of [
    ["domain", domain],
    ["type", type],
  ] as const) {
    select.value = p.get(key) || "";
    if (select.selectedIndex === -1) select.selectedIndex = 0;
  }
  full.checked = p.get("body") === "1";
  page = Math.max(1, parseInt(p.get("page") || "1", 10) || 1);
}
function url(n: number) {
  const params = new URLSearchParams();
  if (input.value.trim()) params.set("q", input.value.trim());
  if (type.value) params.set("type", type.value);
  if (domain.value) params.set("domain", domain.value);
  if (full.checked) params.set("body", "1");
  if (n > 1) params.set("page", String(n));
  return location.pathname + (params.size ? "?" + params : "");
}
function element(tag: string, text = "", css = "") {
  const el = document.createElement(tag);
  el.textContent = text;
  el.className = css;
  return el;
}
function highlighted(tag: string, value: string, q: string, css = "") {
  const el = element(tag, "", css);
  const pos = q ? value.toLowerCase().indexOf(q.toLowerCase()) : -1;
  if (pos < 0) el.textContent = value;
  else
    el.append(
      value.slice(0, pos),
      element("mark", value.slice(pos, pos + q.length)),
      value.slice(pos + q.length),
    );
  return el;
}
async function loadJson(path: string) {
  const response = await fetch(path);
  if (!response.ok) throw new Error(String(response.status));
  return response.json();
}
async function render() {
  syncButtons();
  if (!search) return;
  const id = ++version,
    q = input.value.trim();
  let text: Record<string, string> = {};
  if (q && full.checked) {
    count.textContent = tr("正在检索正文…", "Searching full text…");
    const keys =
      type.value === "wiki"
        ? Object.keys(CARD_TYPE_MAP)
        : type.value
          ? [type.value]
          : Object.keys({ ...CARD_TYPE_MAP, ...VIEW_TYPE_MAP });
    try {
      const parts = await Promise.all(
        keys.map((k) => {
          if (!bodies.has(k))
            bodies.set(
              k,
              loadJson("/search/body/" + k + ".json").catch((e) => {
                bodies.delete(k);
                throw e;
              }),
            );
          return bodies.get(k)!;
        }),
      );
      if (id !== version) return;
      text = Object.assign({}, ...parts);
    } catch {
      if (id === version) {
        results.replaceChildren();
        pager.replaceChildren();
        empty.hidden = true;
        count.textContent = tr(
          "正文加载失败，请重试或取消「包含正文」。",
          "Could not load full text. Try again or disable full text.",
        );
      }
      return;
    }
  }
  const hits = search(q, domain.value, type.value, text);
  const total = hits.length,
    pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  page = Math.min(page, pages);
  history.replaceState(history.state, "", url(page));
  count.textContent = tr(
    `共 ${total.toLocaleString("zh-CN")} 项`,
    `${total.toLocaleString("en")} ${total === 1 ? "result" : "results"}`,
  );
  empty.hidden = total > 0;
  results.replaceChildren();
  let order = (page - 1) * PAGE_SIZE;
  for (const { item, excerpt } of hits.slice(order, page * PAGE_SIZE)) {
    const row = document.createElement("a");
    row.href = item.url;
    row.className = "showcase-row entry-line";
    if (domain.value && item.dir !== "explore" && item.domains[0] !== domain.value)
      row.search = "?domain=" + domain.value;
    row.dataset.number = String(++order).padStart(2, "0");
    const info = CARD_TYPE_MAP[item.type] || VIEW_TYPE_MAP[item.type];
    const labels = [
      tr(info.labelZh, info.label),
      ...item.domains
        .slice(0, 2)
        .map((s) => DOMAIN_BY_SLUG.get(s))
        .map((d) => (d ? tr(d.zh, d.en) : "")),
    ];
    const block = element("div");
    block.append(element("small", labels.filter(Boolean).join(" · "), "meta-tag"));
    block.append(highlighted("h3", tr(item.title, item.en || item.title), q));
    const summary = tr(item.description, item.descriptionEn);
    const matchesLocale = english() ? !/\p{Script=Han}/u.test(excerpt) : /\p{Script=Han}/u.test(excerpt);
    const shown = item.pending ? tr("正文待补充", "Content pending") : (matchesLocale && excerpt) || summary;
    if (shown) block.append(highlighted("p", shown, q));
    if (item.sources[0] && item.sources[0] !== shown)
      block.append(element("div", item.sources[0], "byline"));
    row.append(element("span", row.dataset.number, "num"), block, element("span", "→", "arrow"));
    results.append(row);
  }
  pager.replaceChildren();
  if (returnY !== undefined) {
    const top = returnY;
    returnY = undefined;
    requestAnimationFrame(() => window.scrollTo(0, top));
  }
  if (pages <= 1) return;
  function link(n: number, label: string) {
    const a = document.createElement("a");
    a.href = url(n);
    a.textContent = label;
    if (n === page) a.setAttribute("aria-current", "page");
    a.onclick = (e) => {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      page = n;
      history.pushState(null, "", url(n));
      render();
      count.scrollIntoView({ block: "start" });
    };
    pager.append(a);
  }
  if (page > 1) link(page - 1, tr("上一页", "Previous"));
  pager.append(element("span", page + " / " + pages));
  if (page < pages) link(page + 1, tr("下一页", "Next"));
}
function change() {
  window.clearTimeout(timer);
  returnY = undefined;
  page = 1;
  render();
}
results.addEventListener("click", (e) => {
  if ((e.target as HTMLElement).closest("a")) history.replaceState({ listY: window.scrollY }, "");
});
restore();
input.addEventListener("input", (e) => {
  if (e.isComposing) return;
  window.clearTimeout(timer);
  timer = window.setTimeout(change, 150);
});
input.addEventListener("compositionend", change);
input.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !e.isComposing) {
    input.value = "";
    change();
  }
});
get("find").onsubmit = (e) => {
  e.preventDefault();
  change();
};
for (const button of filterButtons) {
  button.onclick = () => {
    type.value = button.dataset.type || "";
    change();
  };
}
for (const control of [type, domain, full]) control.onchange = change;
get("reset").onclick = () => {
  input.value = type.value = domain.value = "";
  full.checked = false;
  change();
  input.focus();
};
window.addEventListener("popstate", () => {
  restore();
  render();
});
document.addEventListener("library:language", render);
loadJson("/search/index.json")
  .then((data: SearchDoc[]) => {
    search = makeSearch(data);
    render();
  })
  .catch(() => {
    count.textContent = tr(
      "索引加载失败，请刷新页面重试。",
      "Could not load the index. Reload to retry.",
    );
  });
