import { test } from "node:test";
import assert from "node:assert/strict";
import { articleBody } from "../app/lib/articleBody.ts";
import { postPath, tagPath, schema } from "../app/lib/journal.ts";

test("article markup keeps code and figures, with safe unique section links", () => {
  const source =
    '<h1>One</h1><h2>One</h2><pre><code>git status</code></pre><figure><img src="/a.png" alt="Sample" onerror="bad()"></figure><script>bad()</script>';
  const { html, sections } = articleBody(source);
  assert.doesNotMatch(html, /bad\(|onerror|<h1/);
  assert.match(html, /<code>git status<\/code>/);
  assert.match(html, /alt="Sample"/);
  assert.deepEqual(
    sections.map((s) => s.id),
    ["section-1", "section-2"],
  );
});
test("blank slugs, canonical topic paths and inline schema escaping", () => {
  assert.equal(postPath({ slug: "", id: "uuid" }), "/blog/post-uuid");
  assert.equal(tagPath("Version_Control"), "/category/version-control");
  assert.doesNotMatch(schema({ title: "</script>" }), /</);
});
