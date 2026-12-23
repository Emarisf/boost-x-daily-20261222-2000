import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const POSTS_FILE_NAME = "POSTS.json";
const DEFAULT_BOT_DIR = "/bot";
const DEFAULT_OUTPUT_DIR = "/output";

function main(): void {
  const botDir = process.env.MAKEFUN_BOT_DIR || DEFAULT_BOT_DIR;
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || DEFAULT_OUTPUT_DIR;
  const sourcePath = join(botDir, POSTS_FILE_NAME);
  const destinationPath = join(outputDir, POSTS_FILE_NAME);

  mkdirSync(outputDir, { recursive: true });
  copyFileSync(sourcePath, destinationPath);
}

try {
  main();
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`Failed to copy ${POSTS_FILE_NAME}: ${message}`);
  process.exit(1);
}
