import { test } from "node:test";
import assert from "node:assert/strict";
import {
  editorHeaders,
  editorAccessError,
  getRandomTokenMessage,
  verifyEditorToken,
} from "../app/constants/index.ts";

test("topic access and saving use DRF token authentication", () => {
  assert.deepEqual(editorHeaders("  writer  "), { Authorization: "Token writer" });
  assert.throws(() => editorHeaders("  "));
  const failure = (status) => ({ isAxiosError: true, response: { status } });
  assert.match(editorAccessError(failure(401)), /invalid/i);
  assert.match(editorAccessError(failure(403)), /denied/i);
  assert.equal(editorAccessError(failure(500)), undefined);
});

test("only persist a verified token, even for an empty topic list", async () => {
  const saved = new Map();
  Object.defineProperty(globalThis, "localStorage", {
    configurable: true,
    value: { getItem: (key) => saved.get(key), setItem: (key, value) => saved.set(key, value) },
  });
  assert.equal(await verifyEditorToken(assert.fail), null);
  saved.set("blogToken", "previous");
  await assert.rejects(
    verifyEditorToken(async () => {
      throw Error("denied");
    }, "invalid"),
  );
  assert.equal(saved.get("blogToken"), "previous");
  const topics = await verifyEditorToken(async (token) => {
    assert.equal(token, "writer");
    return [];
  }, " writer ");
  assert.deepEqual(topics, []);
  assert.equal(saved.get("blogToken"), "writer");
});

test("rejected tokens keep the original rotating messages", (t) => {
  const random = t.mock.method(Math, "random", () => 0);
  assert.match(getRandomTokenMessage(), /met formally/);
  random.mock.mockImplementation(() => 0.999);
  assert.match(getRandomTokenMessage(), /identity crisis/);
});
