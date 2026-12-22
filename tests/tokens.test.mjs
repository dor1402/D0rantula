import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

function read(path) {
  return readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
}

test("every token is shown on the design system page", () => {
  const declared = [
    ...read("styles/tokens.css").matchAll(/(--[\w-]+)\s*:/g),
  ].map(([, name]) => name);
  const page = read("design-system/index.html");
  const missing = declared.filter(
    (name) => !page.includes(`<code>${name}</code>`),
  );
  assert.ok(declared.length > 0, "no tokens declared");
  assert.deepEqual(missing, []);
});
