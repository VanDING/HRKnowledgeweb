// Check the exact bytes that the sync script is about to copy, before writing anything.
import { readFileSync } from "node:fs";
import { load } from "js-yaml";
import { wikiEntrySchema, viewEntrySchema } from "../src/lib/collection-schemas.ts";

const headers = JSON.parse(readFileSync(0, "utf8"));
let problems = 0;
for (const [key, header] of Object.entries(headers)) {
  try {
    const data = load(header, { filename: key }) ?? {};
    const schema = key.startsWith("wiki/") ? wikiEntrySchema : viewEntrySchema;
    const result = schema.safeParse(data);
    if (!result.success) {
      for (const issue of result.error.issues) {
        const field = issue.path.join(".") || "(header)";
        const value = JSON.stringify(data[field])?.slice(0, 100) ?? "missing";
        console.error(`  ${key} — ${field}: ${issue.message} (received ${value})`);
      }
      problems++;
    }
  } catch (error) {
    console.error(`  ${key} — ${error.message.split("\n")[0]}`);
    problems++;
  }
}
if (problems) {
  console.error(`Invalid source metadata in ${problems} file(s). No files written.`);
  process.exitCode = 1;
}
