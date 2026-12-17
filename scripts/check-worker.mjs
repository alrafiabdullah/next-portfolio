import assert from "node:assert/strict";

// Run against a Wrangler preview after yarn build. A browser navigation may
// bypass the Worker on a missing asset even when a normal fetch succeeds.
const origin = new URL(process.argv[2] || "http://localhost:8787").origin;
const paths = await fetch(origin + "/post-paths.json");
assert.equal(paths.status, 200);
const entries = Object.entries(await paths.json());
for (const headers of [{}, { "Sec-Fetch-Mode": "navigate", Accept: "text/html" }]) {
  const check = (path) => fetch(origin + path, { headers, redirect: "manual" });
  assert.equal((await check("/blog/add")).status, 200);
  assert.equal((await check("/blog/missing-article")).status, 404);
  if (!entries.length) continue;
  const [id, canonical] = entries[0];
  assert.equal((await check(canonical)).status, 200);
  for (const slug of [id, "previous-title-" + id]) {
    if (canonical === "/blog/" + slug) continue;
    const result = await check("/blog/" + slug + "?ref=test");
    assert.equal(result.status, 308);
    assert.equal(result.headers.get("location"), origin + canonical + "?ref=test");
  }
}
console.log("Worker routing passed against a snapshot of %d articles.", entries.length);
