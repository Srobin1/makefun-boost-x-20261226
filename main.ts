// Lists this round's four quote posts for the make.fun Boost X bounty,
// round of 26 December 2026, read from the POSTS.json manifest nearby.
// Node 22 standard library only; the script never leaves the machine.

import { readFileSync } from "node:fs";

const manifestUrl = new URL("./POSTS.json", import.meta.url);
const contents = JSON.parse(readFileSync(manifestUrl, "utf8")) as {
  posts?: unknown;
};

const listed = Array.isArray(contents.posts) ? contents.posts : [];
const quotes = listed.filter(
  (item): item is string => typeof item === "string" && item.length > 0,
);

if (quotes.length === 0) {
  console.error("POSTS.json has no quote links yet.");
  process.exit(1);
}

console.log(`make.fun Boost X, 26 Dec 2026 round: ${quotes.length} quote(s)`);
quotes.forEach((quote, place) => {
  console.log(`${place + 1}. ${quote}`);
});
console.log("Round closes 03:00 on 28 Dec 2026, Asia/Bangkok.");
