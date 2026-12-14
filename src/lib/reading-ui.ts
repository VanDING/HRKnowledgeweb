// Body text can be switched without rebuilding its links, tables or diagrams.
const reader = document.querySelector<HTMLElement>(".reading-page")!;
const body = reader.querySelector<HTMLElement>(".card-body");
const button = reader.querySelector<HTMLButtonElement>("#reader-original");
const note = reader.querySelector<HTMLElement>("#reader-language");
const fragments = Array.from(reader.querySelectorAll<HTMLElement>("[data-reading-en]"), el => ({
  el,
  en: el.dataset.readingEn!,
  zh: el.textContent || "",
  raw: el.dataset.origin === "en" ? el.dataset.readingEn! : el.dataset.origin ?? el.textContent ?? "",
}));
const contents = reader.querySelectorAll<HTMLAnchorElement>(".contents a");
let original = false;
const language = () => document.documentElement.dataset.lang === "en" ? "en" : "zh";
const anchorLine = () => (document.querySelector(".nav-bar")?.getBoundingClientRect().bottom || 0) + 25;
let anchor: { block: Element; y: number } | undefined;
function rememberLocation() {
  anchor = undefined;
  if (!body || window.scrollY < 100) return;
  const line = anchorLine();
  const block = Array.from(body.children).find(el => el.getBoundingClientRect().bottom > line);
  if (block && block.getBoundingClientRect().top < window.innerHeight)
    anchor = {block, y: block.getBoundingClientRect().top};
}

function showReading(){
  const lang = language();
  const en = lang === "en";
  const changed = fragments.some(f => f.raw !== f[lang]);
  if (button && note) {
    button.hidden = !changed;
    button.setAttribute("aria-pressed", String(original));
    button.textContent = original ? (en ? "Read in English" : "返回中文") : (en ? "View original" : "查看原文");
    note.textContent = original || !changed ? (en ? "Original text" : "原文")
      : (en ? "Includes machine translation" : "含机器译文");
  }
  if (body) body.lang = original ? body.dataset.sourceLang || "" : en ? "en" : "zh-CN";
  for (const f of fragments) {
    const value = original ? f.raw : f[lang];
    if (f.el.textContent !== value) f.el.textContent = value;
  }
  for (const link of contents) {
    const heading = document.getElementById(link.hash.slice(1));
    if (heading?.closest(".card-body")) link.textContent = heading.textContent;
  }
  if (anchor) {
    const delta = anchor.block.getBoundingClientRect().top - anchor.y;
    if (Math.abs(delta) > 1) window.scrollBy({top:delta,behavior:"instant"});
    anchor = undefined;
  }
  document.dispatchEvent(new Event("library:reading"));
}
button?.addEventListener("click", ()=>{
  rememberLocation();
  original = !original;
  showReading();
});
document.addEventListener("library:before-language",rememberLocation);
document.addEventListener("library:language",()=>{
  original = false;
  showReading();
});
showReading();
