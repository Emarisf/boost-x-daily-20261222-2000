import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here: string = dirname(fileURLToPath(import.meta.url));
const botDir: string = process.env.MAKEFUN_BOT_DIR ?? here;
const line: string = readFileSync(join(botDir, "POSTS.json"), "utf8").trim();
const limit: number = 500;
const posts: unknown = JSON.parse(line).posts;

if (line.length > limit || /[\r\n]/.test(line)) {
  throw new Error(`entry line must be one line of at most ${limit} characters`);
}
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) throw new Error("POSTS.json must list between 1 and 4 posts");

function sorted(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(sorted);
  if (value !== null && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>)
        .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
        .map(([key, item]) => [key, sorted(item)]),
    );
  }
  return value;
}

const normalized: string = JSON.stringify(sorted(JSON.parse(line)));
let lastError: unknown;
let written: boolean = false;
const out: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
for (const target of [join(out, "POSTS.json"), "/output/POSTS.json", "output/POSTS.json"]) {
  try {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, normalized + "\n", "utf8");
    written = true;
    break;
  } catch (error: unknown) {
    lastError = error;
  }
}
if (!written) throw lastError;

console.log(line);
