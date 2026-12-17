import test from "node:test";
import assert from "node:assert/strict";
import { onRequestGet } from "../functions/blog/[id].js";
import { fetchPublished } from "../app/lib/fetchPublished.ts";

const uuid = "eb0e1dc3-c5b9-4655-9e1b-0a498cf27792";
const path = "/blog/new-" + uuid;
const context = (id) => ({
  request: new Request("https://example.test/blog/" + id + "?ref=test"),
  params: { id },
  env: { ASSETS: { fetch: async () => Response.json({ [uuid]: path }) } },
  next: () => new Response(null, { status: 404 }),
});

test("old slugs and UUIDs redirect to the published URL with query intact", async () => {
  for (const id of [uuid, "previous-" + uuid]) {
    const res = await onRequestGet(context(id));
    assert.equal(res.status, 308);
    assert.equal(res.headers.get("Location"), "https://example.test" + path + "?ref=test");
  }
  for (const id of ["bad", "new-" + uuid, uuid.replace(/^e/, "a")]) {
    assert.equal((await onRequestGet(context(id))).status, 404);
  }
});

test("an outage or draft fails the build, an empty publication set is valid", async (t) => {
  const previous = process.env.BLOG_API_BASE_URL;
  process.env.BLOG_API_BASE_URL = "https://example.test/api/v1";
  t.after(() => {
    if (previous === undefined) delete process.env.BLOG_API_BASE_URL;
    else process.env.BLOG_API_BASE_URL = previous;
  });
  const api = t.mock.method(globalThis, "fetch", async () => new Response(null, { status: 503 }));
  await assert.rejects(fetchPublished, /503/);
  api.mock.mockImplementation(async () => Response.json([{ id: uuid, is_draft: true }]));
  await assert.rejects(fetchPublished, /Invalid/);
  api.mock.mockImplementation(async () => Response.json([]));
  assert.deepEqual(await fetchPublished(), []);
});

test("Worker redirects legacy blog links and leaves other requests to static assets", async () => {
  const { default: worker } = await import("../worker.mjs");
  const env = {
    ASSETS: {
      fetch: async (input) =>
        input instanceof URL && input.pathname === "/post-paths.json"
          ? Response.json({ [uuid]: path })
          : new Response(null, { status: 404 }),
    },
  };
  for (const method of ["GET", "HEAD"]) {
    const request = new Request("https://example.test/blog/old-" + uuid + "/?ref=test", { method });
    const result = await worker.fetch(request, env);
    assert.equal(result.status, 308);
    assert.equal(result.headers.get("Location"), "https://example.test" + path + "?ref=test");
  }
  for (const route of ["/other/" + uuid, "/blog/add", "/blog/nested/" + uuid]) {
    const request = new Request("https://example.test" + route);
    assert.equal((await worker.fetch(request, env)).status, 404);
  }
  const post = new Request("https://example.test/blog/" + uuid, { method: "POST" });
  assert.equal((await worker.fetch(post, env)).status, 404);
});
