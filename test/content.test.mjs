import test from "node:test";
import assert from "node:assert/strict";
import { readFile, readdir, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

async function read(relativePath) {
  return readFile(path.join(root, relativePath), "utf8");
}

async function pathExists(relativePath) {
  try {
    await stat(path.join(root, relativePath));
    return true;
  } catch {
    return false;
  }
}

test("idea.md records a concrete problem and a BUILD verdict", async () => {
  const text = await read("idea.md");
  const labels = ["Problem:", "Who:", "Today:", "Alternatives:", "Why this wins:"];
  for (const label of labels) {
    const match = text.match(new RegExp(`^${label.replace(":", "\\:")}\\s*(.+)$`, "m"));
    assert.ok(match, `missing labeled line: ${label}`);
    assert.ok(match[1].trim().length >= 40, `too little detail after ${label}`);
  }
  const lines = text.trimEnd().split("\n");
  assert.equal(lines.at(-1), "VERDICT: BUILD");
  assert.ok(text.includes("Fort Wayne"), "the problem should name a concrete example");
});

test("README has a Usage section with copy-paste commands and credit", async () => {
  const readme = await read("README.md");
  assert.match(readme, /^## Usage$/m);
  assert.ok(readme.includes("npm test"));
  assert.ok(readme.includes("npm run build"));
  assert.ok(readme.includes("python3 -m http.server 8080 --directory site"));
  assert.ok(readme.includes("http://localhost:8080"));
  assert.ok(readme.includes("npm run check"));
  assert.ok(readme.includes("freebies/"));
  assert.ok(readme.includes("Free, low-cost, or a loan?"));
  assert.ok(readme.includes("Asdale Dynamics, LLC"));
  assert.match(readme, /^\|?.*MIT License/m);
});

test("LICENSE contains the exact required copyright line", async () => {
  const license = await read("LICENSE");
  assert.match(license, /^MIT License$/m);
  assert.ok(license.includes("Copyright (c) 2026 Asdale Dynamics, LLC"));
});

test("there are at least three substantial guides with over 3000 words", async () => {
  const files = (await readdir(path.join(root, "docs"))).filter((file) => file.endsWith(".md"));
  assert.ok(files.length >= 3, `expected 3 or more guides, found ${files.length}`);
  let words = 0;
  for (const file of files) {
    const text = await readFile(path.join(root, "docs", file), "utf8");
    const count = text.split(/\s+/).filter(Boolean).length;
    assert.ok(count >= 500, `${file} is too short at ${count} words`);
    words += count;
  }
  assert.ok(words >= 3000, `guides total ${words} words, expected 3000 or more`);
});

test("there is no GitHub workflow directory", async () => {
  assert.equal(await pathExists(".github/workflows"), false);
});

test("there is no environment file", async () => {
  assert.equal(await pathExists(".env"), false);
});

test("source content has no unfinished markers", async () => {
  const docs = (await readdir(path.join(root, "docs")))
    .filter((file) => file.endsWith(".md"))
    .map((file) => `docs/${file}`);
  const files = [
    "README.md",
    "idea.md",
    "LICENSE",
    "package.json",
    "assets/style.css",
    ...docs,
    ...(await readdir(path.join(root, "data"))).filter((file) => file.endsWith(".mjs")).map((file) => `data/${file}`),
    ...(await readdir(path.join(root, "lib"))).filter((file) => file.endsWith(".mjs")).map((file) => `lib/${file}`),
    ...(await readdir(path.join(root, "scripts"))).filter((file) => file.endsWith(".mjs")).map((file) => `scripts/${file}`),
  ];
  const markers = [
    /\bTODO\b/,
    /\bFIXME\b/,
    /\bTBD\b/,
    /lorem ipsum/i,
    /coming soon/i,
    /\bplaceholder\b/i,
    /\bstub\b/i,
  ];
  for (const file of files) {
    const text = await read(file);
    for (const marker of markers) {
      assert.equal(marker.test(text), false, `${file} contains unfinished marker ${marker}`);
    }
  }
});

test("source content has no obvious secrets", async () => {
  const files = [
    "README.md",
    "idea.md",
    "package.json",
    ...(await readdir(path.join(root, "data"))).filter((file) => file.endsWith(".mjs")).map((file) => `data/${file}`),
    ...(await readdir(path.join(root, "docs"))).filter((file) => file.endsWith(".md")).map((file) => `docs/${file}`),
    ...(await readdir(path.join(root, "scripts"))).filter((file) => file.endsWith(".mjs")).map((file) => `scripts/${file}`),
  ];
  const secretPatterns = [
    /AKIA[0-9A-Z]{16}/,
    /-----BEGIN (?:RSA |OPENSSH |EC |DSA )?PRIVATE KEY-----/,
    /\bghp_[A-Za-z0-9]{36}\b/,
    /\bsk-[A-Za-z0-9]{20,}\b/,
    /\bxox[baprs]-[A-Za-z0-9-]{10,}\b/,
  ];
  for (const file of files) {
    const text = await read(file);
    for (const pattern of secretPatterns) {
      assert.equal(pattern.test(text), false, `${file} contains a secret-like value`);
    }
  }
});
