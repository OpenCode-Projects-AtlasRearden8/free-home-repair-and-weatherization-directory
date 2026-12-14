import { readFile, readdir, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const defaultSiteDir = path.join(root, "site");

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await walk(fullPath)));
    } else {
      files.push(fullPath);
    }
  }
  return files;
}

function relativeToRoot(file) {
  return path.relative(root, file).split(path.sep).join("/");
}

function isExternal(href) {
  return /^(https?:\/\/|mailto:|tel:)/i.test(href);
}

function isOnlineUrl(href) {
  return /^https?:\/\//i.test(href);
}

async function checkExternal(url, online, log) {
  if (!online) {
    return { status: "skipped" };
  }
  const options = {
    method: "HEAD",
    redirect: "follow",
    headers: { "user-agent": "free-home-repair-directory-link-check/1.0" },
    signal: AbortSignal.timeout(12000),
  };
  try {
    let response = await fetch(url, options);
    if (response.status === 403 || response.status === 405 || response.status === 501) {
      response = await fetch(url, { ...options, method: "GET" });
    }
    if (response.status >= 200 && response.status < 400) {
      return { status: "ok", code: response.status };
    }
    if ([401, 403, 405, 429].includes(response.status)) {
      return { status: "warning", code: response.status };
    }
    return { status: "error", code: response.status };
  } catch (error) {
    log.warn(`  warning: could not reach ${url} (${error.name})`);
    return { status: "warning", code: null };
  }
}

export async function verifySite({ siteDirectory = defaultSiteDir, online = false, log = console } = {}) {
  const htmlFiles = (await walk(siteDirectory)).filter((file) => file.endsWith(".html"));
  const errors = [];
  const externalUrls = new Set();
  let linkCount = 0;

  for (const file of htmlFiles) {
    const html = await readFile(file, "utf8");
    const pattern = /(?:href|src)="([^"]*)"/g;
    let match;
    while ((match = pattern.exec(html)) !== null) {
      const href = match[1].trim();
      const source = relativeToRoot(file);
      if (href === "") {
        errors.push(`${source}: empty link`);
        continue;
      }
      if (href.startsWith("#")) {
        if (href === "#") {
          errors.push(`${source}: blank anchor link`);
        } else if (!html.includes(`id="${href.slice(1)}"`)) {
          errors.push(`${source}: missing fragment ${href}`);
        }
        linkCount += 1;
        continue;
      }
      if (isExternal(href)) {
        if (isOnlineUrl(href)) {
          try {
            const parsed = new URL(href);
            if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
              errors.push(`${source}: unsupported URL protocol ${href}`);
            } else {
              externalUrls.add(href);
            }
          } catch {
            errors.push(`${source}: invalid URL ${href}`);
          }
        }
        linkCount += 1;
        continue;
      }
      if (href.endsWith(".md")) {
        errors.push(`${source}: link to Markdown in generated site (${href})`);
        continue;
      }

      const hashIndex = href.indexOf("#");
      const beforeHash = hashIndex === -1 ? href : href.slice(0, hashIndex);
      const fragment = hashIndex === -1 ? "" : href.slice(hashIndex + 1);
      const withoutQuery = beforeHash.split("?")[0];
      if (withoutQuery === "") {
        linkCount += 1;
        continue;
      }
      const target = withoutQuery.startsWith("/")
        ? path.join(siteDirectory, withoutQuery)
        : path.resolve(path.dirname(file), withoutQuery);
      if (target !== siteDirectory && !target.startsWith(`${siteDirectory}${path.sep}`)) {
        errors.push(`${source}: link escapes the site directory (${href})`);
        continue;
      }

      let targetIsFile = false;
      try {
        const info = await stat(target);
        targetIsFile = info.isFile();
      } catch {
        targetIsFile = false;
      }
      if (!targetIsFile) {
        errors.push(`${source}: missing file for ${href}`);
        continue;
      }
      if (fragment) {
        const targetHtml = await readFile(target, "utf8");
        if (!targetHtml.includes(`id="${fragment}"`) && !targetHtml.includes(`name="${fragment}"`)) {
          errors.push(`${source}: missing fragment #${fragment} in ${relativeToRoot(target)}`);
        }
      }
      linkCount += 1;
    }
  }

  let externalIssues = 0;
  if (online && externalUrls.size > 0) {
    log.log(`Checking ${externalUrls.size} external URLs online...`);
    for (const url of [...externalUrls].sort()) {
      const result = await checkExternal(url, online, log);
      if (result.status === "error") {
        externalIssues += 1;
        errors.push(`external URL returned ${result.code}: ${url}`);
      } else if (result.status === "warning") {
        log.warn(`  warning: ${url} returned ${result.code ?? "no response"}; check by hand`);
      }
    }
  }

  return {
    htmlFiles: htmlFiles.length,
    linkCount,
    externalCount: externalUrls.size,
    externalIssues,
    errors,
  };
}

async function main() {
  const online = process.argv.includes("--online");
  const result = await verifySite({ online });
  console.log(
    `Checked ${result.linkCount} links in ${result.htmlFiles} HTML files (${result.externalCount} external).`,
  );
  if (result.errors.length === 0) {
    console.log(online ? "All local links are valid and no external errors were found." : "All local links are valid.");
    return;
  }
  for (const error of result.errors) {
    console.error(`- ${error}`);
  }
  process.exitCode = 1;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}
