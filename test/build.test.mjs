import test, { before } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFile, readdir, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { programs } from "../data/programs.mjs";
import { verifySite } from "../scripts/verify-links.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const site = path.join(root, "site");

before(() => {
  execFileSync(process.execPath, ["scripts/build.mjs"], { cwd: root, stdio: "pipe" });
});

async function readSite(relativePath) {
  return readFile(path.join(site, relativePath), "utf8");
}

async function exists(relativePath) {
  try {
    await stat(path.join(site, relativePath));
    return true;
  } catch {
    return false;
  }
}

test("the build writes a manifest covering every page", async () => {
  const manifest = JSON.parse(await readSite("manifest.json"));
  const docs = (await readdir(path.join(root, "docs"))).filter((file) => file.endsWith(".md"));
  assert.ok(manifest.pages.length >= programs.length + docs.length + 4);
  assert.match(manifest.reviewDate, /^\d{4}-\d{2}-\d{2}$/);
  for (const page of manifest.pages) {
    assert.ok(await exists(page.path), `manifest page missing: ${page.path}`);
  }
});

test("the home page links to every program and every tool", async () => {
  const html = await readSite("index.html");
  for (const program of programs) {
    assert.ok(html.includes(program.name), `home page is missing ${program.name}`);
    assert.ok(html.includes(`./programs/${program.id}.html`), `home page is missing a link for ${program.id}`);
  }
  assert.ok(html.includes("./checklist.html"));
  assert.ok(html.includes("./scams.html"));
  assert.ok(html.includes("./guides/index.html"));
  assert.ok(html.includes("Asdale Dynamics, LLC"));
});

test("each program page has eligibility, documents, steps, and a working checklist link", async () => {
  for (const program of programs) {
    const html = await readSite(`programs/${program.id}.html`);
    assert.ok(html.includes(program.name));
    assert.ok(html.includes("Who qualifies"));
    assert.ok(html.includes("Documents to gather"));
    assert.ok(html.includes("How to apply"));
    assert.ok(html.includes("Good to know"));
    assert.ok(html.includes(program.funding));
    assert.ok(html.includes("../checklist.html"));
    assert.ok(html.includes(program.lastVerified));
    assert.ok(html.includes(program.url));
  }
});

test("the printable checklist is complete and the stylesheet has print rules", async () => {
  const html = await readSite("checklist.html");
  assert.ok(html.includes("Home Repair and Energy Help Intake Checklist"));
  assert.ok(html.includes("Household snapshot"));
  assert.ok(html.includes("Call log"));
  assert.ok(html.includes("Print this checklist"));
  assert.ok(html.includes('class="check-box"'));
  assert.ok(html.includes('class="write-line"'));
  const css = await readSite("assets/style.css");
  assert.ok(css.includes("@media print"));
});

test("the scam page lists every warning and the verification steps", async () => {
  const html = await readSite("scams.html");
  assert.ok(html.includes("Ten red flags"));
  assert.ok(html.includes("Verify before you sign"));
  assert.ok(html.includes("1-877-424-3838"));
  const data = await import("../data/scams.mjs");
  for (const warning of data.scamWarnings) {
    assert.ok(html.includes(warning.title), `scam page is missing ${warning.title}`);
  }
});

test("every program has a Markdown freebie and the freebies index links them", async () => {
  const manifest = JSON.parse(await readSite("manifest.json"));
  assert.equal(manifest.freebies.length, programs.length);
  const index = await readFile(path.join(root, "freebies", "index.md"), "utf8");
  for (const program of programs) {
    const relativePath = `freebies/${program.id}.md`;
    assert.ok(manifest.freebies.includes(relativePath));
    const markdown = await readFile(path.join(root, relativePath), "utf8");
    assert.ok(markdown.includes(`# ${program.name}`));
    assert.ok(markdown.includes("## Who qualifies"));
    assert.ok(markdown.includes("## Documents to gather"));
    assert.ok(markdown.includes("## How to apply"));
    assert.ok(markdown.includes("## Good to know"));
    assert.ok(markdown.includes(program.funding));
    assert.ok(markdown.includes(program.region));
    assert.ok(index.includes(`(${program.id}.md)`), `freebies index is missing ${program.id}`);
  }
});

test("local links in Markdown docs and freebies resolve", async () => {
  const markdownFiles = [
    ...(await readdir(path.join(root, "docs")))
      .filter((file) => file.endsWith(".md"))
      .map((file) => path.join(root, "docs", file)),
    ...(await readdir(path.join(root, "freebies")))
      .filter((file) => file.endsWith(".md"))
      .map((file) => path.join(root, "freebies", file)),
  ];
  for (const file of markdownFiles) {
    const text = await readFile(file, "utf8");
    const pattern = /\[[^\]]+\]\(([^)\s]+)\)/g;
    let match;
    while ((match = pattern.exec(text)) !== null) {
      const href = match[1];
      if (/^(https?:|mailto:|tel:|#)/.test(href)) {
        continue;
      }
      const clean = href.split("#")[0].split("?")[0];
      if (clean === "") {
        continue;
      }
      const target = path.resolve(path.dirname(file), clean);
      let found = false;
      try {
        found = (await stat(target)).isFile();
      } catch {
        found = false;
      }
      assert.ok(found, `${path.relative(root, file)}: missing local link ${href}`);
    }
  }
});

test("every guide is rendered as HTML with a title and navigation", async () => {
  const docs = (await readdir(path.join(root, "docs"))).filter((file) => file.endsWith(".md"));
  for (const doc of docs) {
    const slug = doc.replace(/\.md$/, "");
    const html = await readSite(`guides/${slug}.html`);
    assert.ok(html.includes('class="guide-body"'));
    assert.ok(html.includes("site-nav"));
    assert.ok(html.includes("Asdale Dynamics, LLC"));
    assert.equal(/href="[^"]*\.md"/.test(html), false, `${slug} still links to Markdown`);
  }
  const index = await readSite("guides/index.html");
  for (const doc of docs) {
    const slug = doc.replace(/\.md$/, "");
    assert.ok(index.includes(`./${slug}.html`), `guide index is missing ${slug}`);
  }
});

test("every generated page has basic accessibility and no empty link targets", async () => {
  const htmlFiles = (await readdir(site, { recursive: true }))
    .filter((file) => file.endsWith(".html"))
    .map((file) => path.join(site, file));
  assert.ok(htmlFiles.length > 10);
  for (const file of htmlFiles) {
    const html = await readFile(file, "utf8");
    assert.match(html, /^<!doctype html>/i);
    assert.ok(html.includes('lang="en"'));
    assert.ok(html.includes('name="viewport"'));
    assert.ok(html.includes('id="main"'));
    assert.equal(html.includes('href="#"'), false, `${file} has a placeholder href`);
    assert.equal(html.includes('src=""'), false, `${file} has an empty src`);
  }
});

test("all local links and fragments resolve", async () => {
  const result = await verifySite();
  assert.deepEqual(result.errors, []);
  assert.ok(result.linkCount > 100, `only checked ${result.linkCount} links`);
  assert.ok(result.externalCount >= 10, `only found ${result.externalCount} external URLs`);
});
