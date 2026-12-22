import assert from "node:assert/strict";
import { existsSync, readFileSync, statSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const pages = ["design-system/index.html"];

function read(file) {
  return readFileSync(file, "utf8");
}

function targetFile(page, path) {
  const file = path ? resolve(dirname(page), path) : page;
  const isFolder = existsSync(file) && statSync(file).isDirectory();
  return isFolder ? resolve(file, "index.html") : file;
}

function brokenLink(page, url) {
  if (/^([a-z][a-z0-9+.-]*:|\/\/)/i.test(url)) return null;
  if (url.startsWith("/")) return "starts with /";
  const [beforeHash, anchor] = url.split("#");
  const file = targetFile(page, beforeHash.split("?")[0]);
  if (!existsSync(file)) return "file is missing";
  if (anchor && !read(file).includes(` id="${anchor}"`)) {
    return "anchor is missing";
  }
  return null;
}

test("every local link, stylesheet and anchor resolves", () => {
  const failures = pages.flatMap((name) => {
    const page = resolve(root, name);
    return [...read(page).matchAll(/\s(?:href|src)="([^"]*)"/g)]
      .map(([, url]) => [url, brokenLink(page, url)])
      .filter(([, problem]) => problem)
      .map(([url, problem]) => `${name}: ${url} ${problem}`);
  });
  assert.equal(failures.length, 0, failures.join("\n"));
});
