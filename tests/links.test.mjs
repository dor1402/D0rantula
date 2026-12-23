import assert from "node:assert/strict";
import { existsSync, globSync, readFileSync, statSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const pages = ["index.html", "design-system/index.html"];
const stylesheets = globSync("**/*.css", {
  cwd: root,
  exclude: ["node_modules/**"],
});
const pageUrlPattern = /\s(?:href|src)="([^"]*)"/g;
const styleUrlPattern = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^)\s]*))\s*\)/g;

function read(file) {
  return readFileSync(file, "utf8");
}

function targetFile(page, path) {
  const file = path ? resolve(dirname(page), path) : page;
  const isFolder = statSync(file, { throwIfNoEntry: false })?.isDirectory();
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

function findBrokenLinks(name, pattern) {
  const file = resolve(root, name);
  return [...read(file).matchAll(pattern)]
    .map(([, ...quoted]) => quoted.find((url) => url !== undefined))
    .filter((url) => !(pattern === styleUrlPattern && url.startsWith("#")))
    .map((url) => [url, brokenLink(file, url)])
    .filter(([, problem]) => problem)
    .map(([url, problem]) => `${name}: ${url} ${problem}`);
}

test("every local link, stylesheet and anchor resolves", () => {
  const failures = [
    ...pages.flatMap((name) => findBrokenLinks(name, pageUrlPattern)),
    ...stylesheets.flatMap((name) => findBrokenLinks(name, styleUrlPattern)),
  ];
  assert.deepEqual(failures, []);
});
