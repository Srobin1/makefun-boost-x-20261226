// Boost X entry for boost-x-daily-20261226-2000.
// Copies POSTS.json to the output directory as posts.json.
// Node 22, standard library only, no network.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

const raw = readFileSync(join(botDir, "POSTS.json"), "utf8");
const data = JSON.parse(raw) as { posts: string[] };
if (!Array.isArray(data.posts) || data.posts.length === 0 || data.posts.length > 4) {
  throw new Error("POSTS.json must list between 1 and 4 post URLs");
}
for (const post of data.posts) {
  if (!/^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(post)) {
    throw new Error(`Not an X post URL: ${post}`);
  }
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "posts.json"), JSON.stringify({ posts: data.posts }, null, 2) + "\n");
console.log(`Wrote ${data.posts.length} post(s) to ${join(outDir, "posts.json")}`);
