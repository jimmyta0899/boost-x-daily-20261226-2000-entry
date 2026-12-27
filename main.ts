import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir: string = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const statusPattern: RegExp = /^https:\/\/x\.com\/[^/\s]+\/status\/\d+$/;

try {
  const sourcePath: string = join(botDir, "POSTS.json");
  const parsed: unknown = JSON.parse(readFileSync(sourcePath, "utf8"));
  if (typeof parsed !== "object" || parsed === null || !("posts" in parsed)) {
    throw new Error("POSTS.json must be an object with a posts array");
  }
  const posts: unknown = (parsed as { posts: unknown }).posts;
  if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
    throw new Error("posts must contain between 1 and 4 entries");
  }
  for (const entry of posts) {
    if (typeof entry !== "string" || !statusPattern.test(entry)) {
      throw new Error(`invalid post URL: ${String(entry)}`);
    }
  }
  mkdirSync(outputDir, { recursive: true });
  copyFileSync(sourcePath, join(outputDir, "POSTS.json"));
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
}
