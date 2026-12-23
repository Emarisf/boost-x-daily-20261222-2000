import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR?.trim() || "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
const source = join(botDir, "POSTS.json");
const destination = join(outputDir, "POSTS.json");

try {
  mkdirSync(outputDir, { recursive: true });
  copyFileSync(source, destination);
} catch (error) {
  console.error(
    `failed to copy POSTS.json from ${source} to ${destination}: ${error instanceof Error ? error.message : String(error)}`,
  );
  process.exit(1);
}
