import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import quotes from "../data/reading/quotes.json";
import glossary from "../data/reading/terms.json";
import { hasHan } from "./labels";

type Locale = "zh" | "en";
type Dictionary = Record<string, string>;
const terms: Dictionary = glossary;
const embedded: Dictionary = quotes;
const dictionaries = new Map<Locale, Dictionary>();

export function editedTranslation(text: string) {
  return Object.hasOwn(terms, text) ? terms[text] : undefined;
}

// Match the entire quoted clause, never substrings of proper names or acronyms.
export function localChinese(text: string) {
  if (!hasHan(text)) return text;
  // Some source paragraphs contain whole passages in both languages.
  const reading = dictionary("zh")[passageKey(text)];
  if (reading) return reading;
  return text
    .replace(/[“"‘]([A-Za-z0-9][^"”’\n\u3400-\u9fff]{3,520})["”’]/g, (match, phrase: string) =>
      Object.hasOwn(embedded, phrase) ? "“" + embedded[phrase] + "”" : match)
    .replace(/(——|[：，])\s*([A-Za-z][a-zA-Z' ,.-]{22,})(?=[。；，]|$)/g, (match, prefix: string, phrase: string) =>
      Object.hasOwn(embedded, phrase.trim()) ? prefix + embedded[phrase.trim()].replace(/。$/, "") : match);
}

// Server only. Ship the two readings of this page, never the whole corpus.
// Each key is bound to the source text, so editing a paragraph invalidates its translation.
export function passageKey(text: string) {
  return createHash("sha256").update(normalize(text)).digest("hex").slice(0, 20);
}
export const normalize = (value: string) => value.replace(/\s+/gu, " ").trim();

function dictionary(lang: Locale) {
  let table = dictionaries.get(lang);
  if (!table) {
    const path = resolve("src/data/reading", lang + ".json");
    table = JSON.parse(readFileSync(path, "utf8")) as Dictionary;
    dictionaries.set(lang, table);
  }
  return table;
}

export function translate(text: string, lang: Locale) {
  const key = normalize(text);
  if (!key) return "";
  if (hasHan(key) === (lang === "zh")) return key;
  const edited = editedTranslation(key);
  if (edited) return edited;
  if (lang === "en" && /^误区\s*\d+$/.test(key)) return key.replace(/^误区\s*/, "Misconception ");
  return dictionary(lang)[passageKey(key)] || "";
}

export function english(text: string) {
  return text ? translate(text, "en") : "";
}
