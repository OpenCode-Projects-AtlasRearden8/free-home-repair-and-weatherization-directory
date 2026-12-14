import { mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { programs } from "../data/programs.mjs";
import { scamWarnings, verificationSteps, emergencyContacts } from "../data/scams.mjs";
import { checklistSections, callLogColumns } from "../data/checklist.mjs";
import { renderMarkdown, extractTitle, escapeHtml } from "../lib/markdown.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const siteDir = path.join(root, "site");
const docsDir = path.join(root, "docs");
const freebiesDir = path.join(root, "freebies");
const siteTitle = "Free Home Repair & Weatherization Directory";
const credit = "Asdale Dynamics, LLC";
const reviewDate = programs
  .map((program) => program.lastVerified)
  .sort()
  .at(-1);

const groups = [
  {
    id: "energy",
    title: "Energy and weatherization",
    blurb:
      "Help with the bill, the furnace, insulation, and the drafty rooms that make the bill high.",
    categories: ["Energy assistance", "Weatherization"],
  },
  {
    id: "repairs",
    title: "Repairs and accessibility",
    blurb:
      "Roofs, steps, plumbing, ramps, and other health and safety repairs for homeowners.",
    categories: ["Home repair"],
  },
  {
    id: "veterans",
    title: "Veteran housing aid",
    blurb:
      "Grants and programs for veterans who need accessibility changes, repairs, or housing help.",
    categories: ["Veterans"],
  },
  {
    id: "navigation",
    title: "Navigation and senior services",
    blurb:
      "Local agencies and counselors who can find the right program and review the paperwork.",
    categories: ["Senior services", "Navigation"],
  },
];

function navMarkup(current, relativeRoot) {
  const items = [
    { key: "home", label: "Home", href: `${relativeRoot}/index.html` },
    { key: "programs", label: "Programs", href: `${relativeRoot}/index.html#programs` },
    { key: "checklist", label: "Printable checklist", href: `${relativeRoot}/checklist.html` },
    { key: "scams", label: "Scam warnings", href: `${relativeRoot}/scams.html` },
    { key: "guides", label: "Guides", href: `${relativeRoot}/guides/index.html` },
  ];
  return items
    .map((item) => {
      const currentAttribute = item.key === current ? ' aria-current="page"' : "";
      return `<li><a href="${item.href}"${currentAttribute}>${item.label}</a></li>`;
    })
    .join("");
}

function layout({ title, description, current, relativeRoot, body, bodyClass = "" }) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(title)} | ${escapeHtml(siteTitle)}</title>
<meta name="description" content="${escapeHtml(description)}">
<link rel="stylesheet" href="${relativeRoot}/assets/style.css">
</head>
<body${bodyClass ? ` class="${bodyClass}"` : ""}>
<a class="skip-link" href="#main">Skip to content</a>
<header class="site-header">
  <div class="header-inner">
    <a class="brand" href="${relativeRoot}/index.html"><span class="brand-mark" aria-hidden="true">FH</span><span>Free Home Repair &amp; Weatherization</span></a>
    <nav class="site-nav" aria-label="Main navigation">
      <ul>${navMarkup(current, relativeRoot)}</ul>
    </nav>
  </div>
</header>
<main id="main">
${body}
</main>
<footer class="site-footer">
  <div class="footer-inner">
    <p><strong>${escapeHtml(siteTitle)}</strong> is a free, local-first directory for low-income homeowners, older adults, and veterans. It is published by ${credit} and licensed under the MIT License.</p>
    <p class="disclaimer">This directory is educational and does not provide legal, financial, or medical advice. Programs, income limits, and deadlines change. Confirm every detail with the agency before you apply or sign. If there is immediate danger, call 911.</p>
    <div class="footer-links">
      <a href="${relativeRoot}/index.html">Home</a>
      <a href="${relativeRoot}/checklist.html">Printable checklist</a>
      <a href="${relativeRoot}/scams.html">Scam warnings</a>
      <a href="${relativeRoot}/guides/index.html">Guides</a>
    </div>
    <p class="disclaimer">Content last reviewed: ${reviewDate}. Copyright (c) 2026 ${credit}.</p>
  </div>
</footer>
</body>
</html>
`;
}

function renderList(items) {
  return `<ul>${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`;
}

function renderSteps(items) {
  return `<ol>${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ol>`;
}

function phoneHref(phone) {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

function programCard(program) {
  return `<article class="program-card">
  <div class="tag-row"><span class="badge">${escapeHtml(program.category)}</span></div>
  <h3><a class="card-link" href="./programs/${program.id}.html">${escapeHtml(program.name)}</a></h3>
  <p>${escapeHtml(program.summary)}</p>
  <p class="disclaimer"><strong>Region:</strong> ${escapeHtml(program.region)}<br><strong>Funding:</strong> ${escapeHtml(program.funding)}</p>
</article>`;
}

function renderIndex() {
  const groupSections = groups
    .map((group) => {
      const items = programs.filter((program) => group.categories.includes(program.category));
      return `<section class="section" id="${group.id}">
  <h2>${escapeHtml(group.title)}</h2>
  <p class="lede">${escapeHtml(group.blurb)}</p>
  <div class="program-list">${items.map(programCard).join("\n")}</div>
</section>`;
    })
    .join("\n");

  const body = `<div class="wrap">
  <section class="hero">
    <p class="eyebrow">Free directory &middot; United States</p>
    <h1>Find help for a leaky roof, unsafe steps, or a high energy bill.</h1>
    <p class="lede">A plain-English directory of real weatherization, LIHEAP, minor-repair, Habitat, and veteran housing programs. Each entry explains who qualifies, which documents to gather, how to apply, and whether the help is a grant or a loan. No account, no tracking, no cost.</p>
    <div class="callout callout-warning">
      <strong>If there is immediate danger</strong>
      <p>Call 911 for a gas smell, fire, downed power line, or a collapsing roof or ceiling. For a shutoff notice or no heat, call 211 and ask for LIHEAP crisis assistance.</p>
    </div>
    <p><a class="button" href="#programs">Browse programs</a> <a class="button button-secondary" href="./checklist.html">Print the intake checklist</a></p>
  </section>

  <section class="section">
    <h2>Start with the problem</h2>
    <div class="grid">
      <a class="card card-link" href="#energy"><h3>High energy bills or no heat</h3><p>LIHEAP, crisis funds, and free weatherization for eligible homes.</p><span class="tag">Energy</span></a>
      <a class="card card-link" href="#repairs"><h3>Leaky roof, rotten steps, or unsafe plumbing</h3><p>Rural repair grants, local rehab programs, Habitat, and Rebuilding Together.</p><span class="tag">Repairs</span></a>
      <a class="card card-link" href="#veterans"><h3>Veteran home changes</h3><p>VA accessibility grants, HUD-VASH, and veteran-focused nonprofits.</p><span class="tag">Veterans</span></a>
      <a class="card card-link" href="#navigation"><h3>I do not know where to start</h3><p>211, Community Action Agencies, Area Agencies on Aging, and housing counselors.</p><span class="tag">Navigation</span></a>
    </div>
  </section>

  <section class="section">
    <h2>How to use this directory in three steps</h2>
    <div class="grid">
      <div class="card"><h3>1. Describe the problem</h3><p>Write down what is broken, how long it has been broken, and whether anyone is in danger. Use the printable checklist so you do not repeat your story.</p></div>
      <div class="card"><h3>2. Gather the documents</h3><p>Photo ID, proof of income, proof of address, utility bills, and ownership papers cover most applications. Send copies, never originals.</p></div>
      <div class="card"><h3>3. Make three calls</h3><p>Call 211, your local Community Action Agency, and your city or county housing department. Ask which programs are open and how long the waitlist is.</p></div>
    </div>
  </section>

  <section id="programs">
    ${groupSections}
  </section>

  <section class="section">
    <h2>Quick tools</h2>
    <div class="grid">
      <a class="card card-link" href="./checklist.html"><h3>Printable intake checklist</h3><p>A blank form for household details, income, documents, questions to ask, and a call log.</p></a>
      <a class="card card-link" href="./scams.html"><h3>Scam warnings</h3><p>Ten red flags, contractor verification steps, and what to do if you have already been contacted.</p></a>
      <a class="card card-link" href="./guides/index.html"><h3>Plain-English guides</h3><p>Four long-form guides that explain the system, the programs, and the paperwork.</p></a>
    </div>
  </section>

  <section class="section">
    <h2>How this directory stays useful</h2>
    <p>Every program entry has a last-reviewed date. The build checks that every local link resolves, and the optional online checker reports external pages that no longer respond. The content is plain Markdown and the site is static HTML, so it works offline and on a slow connection.</p>
    <p class="disclaimer">This is not an application portal and it does not collect personal information. Apply directly with the agency. Programs and income limits change; confirm before you rely on an entry.</p>
  </section>
</div>`;

  return layout({
    title: "Home",
    description:
      "Free directory of home repair, weatherization, LIHEAP, Habitat, and veteran housing programs for low-income homeowners, older adults, and veterans.",
    current: "home",
    relativeRoot: ".",
    body,
  });
}

function renderProgramPage(program) {
  const phone = program.phone
    ? `<a href="${phoneHref(program.phone)}">${escapeHtml(program.phone)}</a>`
    : "Use the online locator or call 211";
  const body = `<div class="wrap">
  <nav class="breadcrumbs" aria-label="Breadcrumb">
    <ol>
      <li><a href="../index.html">Home</a></li>
      <li><a href="../index.html#programs">Programs</a></li>
      <li aria-current="page">${escapeHtml(program.name)}</li>
    </ol>
  </nav>
  <p><span class="badge">${escapeHtml(program.category)}</span></p>
  <h1>${escapeHtml(program.name)}</h1>
  <p class="lede">${escapeHtml(program.summary)}</p>

  <dl class="meta">
    <div><dt>Region</dt><dd>${escapeHtml(program.region)}</dd></div>
    <div><dt>Funding</dt><dd>${escapeHtml(program.funding)}</dd></div>
    <div><dt>Phone</dt><dd>${phone}</dd></div>
    <div><dt>Official website</dt><dd><a href="${escapeHtml(program.url)}" rel="noopener noreferrer">${escapeHtml(program.url)}</a></dd></div>
    <div><dt>Last reviewed</dt><dd>${escapeHtml(program.lastVerified)}</dd></div>
  </dl>

  <div class="callout">
    <strong>Before you call</strong>
    <p>Have your household size, monthly income, address, and recent utility bills ready. Ask whether the program is open, whether the help is a grant or a loan, and how long the waiting list is. Use the <a href="../checklist.html">printable intake checklist</a> to keep the answers together.</p>
  </div>

  <h2>Who qualifies</h2>
  ${renderList(program.eligibility)}

  <h2>Documents to gather</h2>
  ${renderList(program.documents)}

  <h2>How to apply</h2>
  ${renderSteps(program.steps)}

  <h2>Good to know</h2>
  ${renderList(program.notes)}

  <div class="callout callout-warning">
    <strong>Verify before you sign or pay</strong>
    <p>Program rules and dollar limits change. Confirm the details with the agency using the official website or phone number above. Never pay a fee to apply for a government benefit, and never sign over your deed or a power of attorney for repair work. See <a href="../scams.html">scam warnings</a> for more.</p>
  </div>

  <p><a class="button" href="${escapeHtml(program.url)}" rel="noopener noreferrer">Visit the official program page</a> <a class="button button-secondary" href="../checklist.html">Print the checklist</a></p>
</div>`;
  return layout({
    title: program.name,
    description: program.summary,
    current: "programs",
    relativeRoot: "..",
    body,
  });
}

function renderChecklist() {
  const sections = checklistSections
    .map((section) => {
      const fields = section.fields
        .map((field) => {
          if (field.type === "check") {
            return `<div class="check-field"><span class="check-box" aria-hidden="true"></span><span>${escapeHtml(field.label)}</span></div>`;
          }
          return `<div class="field"><span class="write-label">${escapeHtml(field.label)}</span><span class="write-line" aria-hidden="true"></span></div>`;
        })
        .join("\n");
      return `<section class="checklist-section">
  <h2>${escapeHtml(section.title)}</h2>
  <p class="section-intro">${escapeHtml(section.intro)}</p>
  ${fields}
</section>`;
    })
    .join("\n");

  const callLogRows = Array.from({ length: 8 }, () => `<tr>${callLogColumns.map(() => "<td></td>").join("")}</tr>`).join("\n");
  const callLogHead = callLogColumns.map((column) => `<th scope="col">${escapeHtml(column)}</th>`).join("");

  const body = `<div class="wrap">
  <div class="print-actions">
    <button class="button" type="button" onclick="window.print()">Print this checklist</button>
    <a class="button button-secondary" href="./index.html">Back to the directory</a>
  </div>
  <div class="checklist">
    <p class="eyebrow">Printable form</p>
    <h1>Home Repair and Energy Help Intake Checklist</h1>
    <p class="lede">Print this page and fill it out by hand. Keep it with your document folder and take it to every phone call or appointment. The form is blank on purpose; this site does not collect or store personal information.</p>
    <div class="callout">
      <strong>How to use it</strong>
      <p>Start with the household snapshot and the repair problem. Gather the documents you already have. Ask each agency the questions in section five and write the answers in the call log. If an agency gives you a deadline, write it down before you hang up.</p>
    </div>
    ${sections}
    <section class="checklist-section">
      <h2>Call log</h2>
      <p class="section-intro">Write down every call. If you are transferred, record the new name and number. Ask for a direct phone number and a case or application number.</p>
      <div class="table-wrap">
        <table class="call-log">
          <thead><tr>${callLogHead}</tr></thead>
          <tbody>${callLogRows}</tbody>
        </table>
      </div>
    </section>
    <section class="checklist-section">
      <h2>Emergency and crisis numbers</h2>
      <div class="check-field"><span class="check-box" aria-hidden="true"></span><span><strong>911</strong> for a gas smell, fire, downed power line, or collapsing roof or ceiling.</span></div>
      <div class="check-field"><span class="check-box" aria-hidden="true"></span><span><strong>211</strong> for LIHEAP crisis help, warming centers, and local referrals.</span></div>
      <div class="check-field"><span class="check-box" aria-hidden="true"></span><span><strong>1-800-677-1116</strong> for the Eldercare Locator and Area Agencies on Aging.</span></div>
      <div class="check-field"><span class="check-box" aria-hidden="true"></span><span><strong>1-877-424-3838</strong> for the National Call Center for Homeless Veterans.</span></div>
      <div class="check-field"><span class="check-box" aria-hidden="true"></span><span><strong>1-800-569-4287</strong> for HUD-approved housing counseling.</span></div>
    </section>
  </div>
</div>`;
  return layout({
    title: "Printable intake checklist",
    description:
      "A printable intake checklist for home repair and energy assistance applications, with documents, questions, a call log, and emergency numbers.",
    current: "checklist",
    relativeRoot: ".",
    body,
  });
}

function renderScams() {
  const warnings = scamWarnings
    .map(
      (warning, index) => `<article class="program-card">
  <div class="tag-row"><span class="badge">Red flag ${index + 1}</span></div>
  <h3>${escapeHtml(warning.title)}</h3>
  <p>${escapeHtml(warning.detail)}</p>
</article>`,
    )
    .join("\n");

  const body = `<div class="wrap">
  <section class="hero">
    <p class="eyebrow">Safety first</p>
    <h1>Scam warnings for home repair and energy help</h1>
    <p class="lede">Scammers target older homeowners, veterans, and families under financial stress. Slow down, verify independently, and never sign or pay under pressure.</p>
    <div class="callout callout-warning">
      <strong>If you are in immediate danger</strong>
      <p>Call 911. If someone is threatening you or refuses to leave, call the police. If an older adult or vulnerable adult is at risk, call Adult Protective Services.</p>
    </div>
  </section>

  <section class="section">
    <h2>Ten red flags</h2>
    <div class="program-list">${warnings}</div>
  </section>

  <section class="section">
    <h2>Verify before you sign</h2>
    ${renderSteps(verificationSteps)}
  </section>

  <section class="section">
    <h2>Emergency and crisis contacts</h2>
    <ul>
      <li><strong>911</strong> for a gas smell, fire, downed power line, or collapsing roof or ceiling.</li>
      <li><strong>211</strong> for LIHEAP crisis help, warming centers, and local referrals.</li>
      <li><strong><a href="tel:18774243838">1-877-424-3838</a></strong> for the National Call Center for Homeless Veterans.</li>
      <li><strong><a href="tel:18006771116">1-800-677-1116</a></strong> for the Eldercare Locator and Area Agencies on Aging.</li>
      <li><strong><a href="tel:18005694287">1-800-569-4287</a></strong> for HUD-approved housing counseling.</li>
    </ul>
    <div class="program-list">
      ${emergencyContacts
        .map(
          (contact) => `<article class="program-card"><h3>${escapeHtml(contact.label)}</h3><p>${escapeHtml(contact.action)}</p></article>`,
        )
        .join("\n")}
    </div>
  </section>

  <section class="section">
    <h2>If you have already been contacted</h2>
    <ol>
      <li>Stop payments by calling your bank or credit card company.</li>
      <li>Do not sign a release, a new contract, or a deed.</li>
      <li>Report the fraud to the FTC at ReportFraud.ftc.gov and your state attorney general.</li>
      <li>Call the police if someone threatened you or took money by deception.</li>
      <li>Contact Adult Protective Services if an older adult or vulnerable adult is at risk.</li>
      <li>Keep texts, voicemails, contracts, receipts, and photos as evidence.</li>
    </ol>
    <p><a class="button" href="./guides/04-scam-safety-and-verification.html">Read the full scam and verification guide</a> <a class="button button-secondary" href="./checklist.html">Print the checklist</a></p>
  </section>
</div>`;
  return layout({
    title: "Scam warnings",
    description:
      "Ten home repair scam red flags, contractor and program verification steps, and what to do if you have already been contacted.",
    current: "scams",
    relativeRoot: ".",
    body,
  });
}

function firstParagraph(markdown) {
  const lines = markdown.replace(/\r\n?/g, "\n").split("\n");
  const collected = [];
  for (const line of lines) {
    const trimmed = line.trim();
    if (/^(#|```|>|\||-{3,}|_{3,})/.test(trimmed) || /^[-*]\s/.test(trimmed) || /^\d+\.\s/.test(trimmed)) {
      if (collected.length > 0) {
        break;
      }
      continue;
    }
    if (trimmed === "") {
      if (collected.length > 0) {
        break;
      }
      continue;
    }
    collected.push(trimmed);
  }
  const text = collected.join(" ");
  return text.length > 220 ? `${text.slice(0, 217).trimEnd()}...` : text;
}

async function buildGuides() {
  const filenames = (await readdir(docsDir)).filter((name) => name.endsWith(".md")).sort();
  const guides = [];
  for (const filename of filenames) {
    const source = await readFile(path.join(docsDir, filename), "utf8");
    const title = extractTitle(source);
    const slug = filename.replace(/\.md$/, "");
    const body = renderMarkdown(source);
    const page = layout({
      title,
      description: firstParagraph(source),
      current: "guides",
      relativeRoot: "..",
      body: `<div class="wrap"><nav class="breadcrumbs" aria-label="Breadcrumb"><ol><li><a href="../index.html">Home</a></li><li><a href="./index.html">Guides</a></li><li aria-current="page">${escapeHtml(title)}</li></ol></nav><article class="guide-body">${body}</article><p class="disclaimer">Content last reviewed: ${reviewDate}. Confirm current program rules with the agency.</p></div>`,
    });
    await writeFile(path.join(siteDir, "guides", `${slug}.html`), page);
    guides.push({
      slug,
      title,
      excerpt: firstParagraph(source),
      words: source.split(/\s+/).filter(Boolean).length,
    });
  }
  return guides;
}

function renderGuideIndex(guides) {
  const cards = guides
    .map(
      (guide) => `<article class="program-card">
  <div class="tag-row"><span class="badge">Guide</span><span class="tag">${guide.words.toLocaleString("en-US")} words</span></div>
  <h3><a class="card-link" href="./${guide.slug}.html">${escapeHtml(guide.title)}</a></h3>
  <p>${escapeHtml(guide.excerpt)}</p>
</article>`,
    )
    .join("\n");
  const body = `<div class="wrap">
  <section class="hero">
    <p class="eyebrow">Plain-English guides</p>
    <h1>Learn the system before you call</h1>
    <p class="lede">Four long-form guides explain how energy assistance, weatherization, repair programs, veteran grants, and scam screening fit together. Read one, or read them all, then print the checklist.</p>
    <p><a class="button" href="../checklist.html">Print the checklist</a> <a class="button button-secondary" href="../index.html#programs">Browse programs</a></p>
  </section>
  <section class="section">
    <h2>Guides</h2>
    <div class="program-list">${cards}</div>
  </section>
</div>`;
  return layout({
    title: "Guides",
    description:
      "Plain-English guides to home repair and energy assistance programs, veteran housing aid, and scam verification.",
    current: "guides",
    relativeRoot: "..",
    body,
  });
}


function markdownCell(value) {
  return String(value).replace(/\|/g, "\\|");
}

function renderFreebieMarkdown(program) {
  const phone = program.phone ?? "Use the online locator or call 211";
  return `# ${program.name}

**Category:** ${program.category}  
**Region:** ${program.region}  
**Funding:** ${program.funding}  
**Phone:** ${phone}  
**Official website:** <${program.url}>  
**Last reviewed:** ${program.lastVerified}

${program.summary}

## Who qualifies

${program.eligibility.map((item) => `- ${item}`).join("\n")}

## Documents to gather

${program.documents.map((item) => `- ${item}`).join("\n")}

## How to apply

${program.steps.map((item, index) => `${index + 1}. ${item}`).join("\n")}

## Good to know

${program.notes.map((item) => `- ${item}`).join("\n")}

## Before you call

- Ask whether the program is open and how long the waiting list is.
- Ask whether the help is a grant, a loan, or a deferred loan, and whether a lien will be recorded.
- Never pay a fee to apply for a government benefit.
- Keep copies of every document and write down the name of each person you speak with.

See the [printable intake checklist](../site/checklist.html) and the [scam warnings page](../site/scams.html).

---

Part of the Free Home Repair & Weatherization Directory by Asdale Dynamics, LLC. MIT License. Confirm current rules with the agency.
`;
}

function renderFreebiesIndex() {
  const rows = programs
    .map(
      (program) =>
        `| [${program.name}](${program.id}.md) | ${markdownCell(program.category)} | ${markdownCell(program.funding)} | ${markdownCell(program.region)} |`,
    )
    .join("\n");
  return `# Freebies Directory: Home Repair and Weatherization Help

A plain-Markdown mirror of the program entries in the [Free Home Repair & Weatherization Directory](../README.md). Every entry names the region, funding type, eligibility, documents, and application steps. The same content is published as static HTML in [site/](../site/index.html).

Some entries are free grants. Others are low-interest loans, deferred loans, or rental help. Read the funding line before you apply.

## Start here

- [Start Here: Find the Right Home Repair or Energy Program](../docs/01-getting-started.md)
- [Weatherization and Energy Assistance in Plain English](../docs/02-weatherization-and-energy.md)
- [Repairs, Habitat, and Veteran Housing Aid](../docs/03-repairs-habitat-and-veterans.md)
- [Scam Warnings and Link Verification](../docs/04-scam-safety-and-verification.md)
- [Printable intake checklist](../site/checklist.html)

## All programs

| Program | Category | Funding | Region |
| --- | --- | --- | --- |
${rows}

## Keeping entries current

Each entry has a last-reviewed date. After checking an official program page, update \`lastVerified\` in [data/programs.mjs](../data/programs.mjs), run \`npm run build\`, and run \`npm test\` and \`npm run verify:links\`. The build regenerates both this directory and the static site.

---

Content last reviewed: ${reviewDate}. Published by Asdale Dynamics, LLC under the MIT License.
`;
}

async function main() {
  await rm(siteDir, { recursive: true, force: true });
  await rm(freebiesDir, { recursive: true, force: true });
  await mkdir(path.join(siteDir, "assets"), { recursive: true });
  await mkdir(path.join(siteDir, "programs"), { recursive: true });
  await mkdir(path.join(siteDir, "guides"), { recursive: true });
  await mkdir(freebiesDir, { recursive: true });

  const css = await readFile(path.join(root, "assets", "style.css"), "utf8");
  await writeFile(path.join(siteDir, "assets", "style.css"), css);

  await writeFile(path.join(siteDir, "index.html"), renderIndex());
  await writeFile(path.join(siteDir, "checklist.html"), renderChecklist());
  await writeFile(path.join(siteDir, "scams.html"), renderScams());

  for (const program of programs) {
    await writeFile(path.join(siteDir, "programs", `${program.id}.html`), renderProgramPage(program));
    await writeFile(path.join(freebiesDir, `${program.id}.md`), renderFreebieMarkdown(program));
  }
  await writeFile(path.join(freebiesDir, "index.md"), renderFreebiesIndex());

  const guides = await buildGuides();
  await writeFile(path.join(siteDir, "guides", "index.html"), renderGuideIndex(guides));

  const pages = [
    { path: "index.html", title: "Home", kind: "home" },
    { path: "checklist.html", title: "Printable intake checklist", kind: "checklist" },
    { path: "scams.html", title: "Scam warnings", kind: "scams" },
    { path: "guides/index.html", title: "Guides", kind: "guide-index" },
    ...guides.map((guide) => ({ path: `guides/${guide.slug}.html`, title: guide.title, kind: "guide" })),
    ...programs.map((program) => ({ path: `programs/${program.id}.html`, title: program.name, kind: "program" })),
  ].sort((a, b) => a.path.localeCompare(b.path));

  await writeFile(
    path.join(siteDir, "manifest.json"),
    `${JSON.stringify(
      {
        title: siteTitle,
        reviewDate,
        pages,
        freebies: programs.map((program) => `freebies/${program.id}.md`),
      },
      null,
      2,
    )}\n`,
  );

  console.log(
    `Built ${pages.length} pages and ${programs.length} Markdown freebies for ${programs.length} programs and ${guides.length} guides.`,
  );
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
