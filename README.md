# Free Home Repair & Weatherization Directory

A free, local-first directory for low-income homeowners, older adults, and veterans who need help with a leaky roof, unsafe steps, a failing furnace, or a high energy bill. It explains the real programs, who qualifies, which documents to gather, and how to apply in plain English.

Published by **Asdale Dynamics, LLC**. Licensed under the MIT License.

## What this is

The help exists, but it is split across LIHEAP, the Weatherization Assistance Program, USDA Section 504, local CDBG rehabilitation, Habitat for Humanity, Rebuilding Together, VA housing grants, HUD-VASH, and local agencies. Most people call 211 and get a list of phone numbers. This directory turns that list into a usable plan.

Each program entry includes:

- Region and how the program is administered.
- Eligibility rules in plain language.
- Documents to gather before applying.
- Step-by-step application instructions.
- Practical notes about grants, loans, liens, waitlists, and exclusions.
- An official website, a phone number where available, and a last-reviewed date.

The site also includes a printable intake checklist, a scam-warning page, four long-form guides, and a link-verification routine for maintainers.

## Who it is for

- Low-income homeowners under roughly 200% of the federal poverty line.
- Homeowners age 60 and older.
- Veterans and surviving spouses.
- Family members, librarians, faith-community volunteers, and caseworkers helping someone apply.
- Anyone who wants a plain-English map of home repair and energy assistance before making calls.

It is not legal, financial, or medical advice, and it is not an application portal. It does not collect personal information.

## Usage

No dependencies and no install step are required. Node.js 20 or newer and Python 3 are enough for the commands below.

Run the automated tests:

```bash
npm test
```

Build the static site into `site/`:

```bash
npm run build
```

Serve the site locally and open it in a browser:

```bash
python3 -m http.server 8080 --directory site
```

Then visit `http://localhost:8080`. The same server is available as `npm run serve`.

Check every local link in the generated site:

```bash
npm run verify:links
```

Check external program websites as well (uses the network):

```bash
npm run verify:links:online
```

The online checker can report a working page as a warning when a site blocks automated requests. Treat a warning as a prompt to check by hand.

## What is inside

- `data/programs.mjs` — 15 program entries with region, eligibility, documents, steps, notes, URL, phone, and last-reviewed date.
- `docs/` — four Markdown guides, over 7,000 words total:
  - Start here and triage the problem.
  - Weatherization and energy assistance.
  - Repairs, Habitat, and veteran housing aid.
  - Scam warnings and link verification.
- `site/` — generated static HTML: home page, program pages, guide pages, printable checklist, scam one-pager, manifest, and stylesheet.
- `data/checklist.mjs` — the printable intake checklist sections.
- `data/scams.mjs` — red flags, verification steps, and emergency contacts.
- `scripts/build.mjs` — dependency-free static site generator.
- `scripts/verify-links.mjs` — offline local-link checker with an optional online mode.
- `test/` — Node test runner tests for content, data integrity, build output, and links.

## Project layout

```text
.
├── assets/style.css
├── data/
│   ├── checklist.mjs
│   ├── programs.mjs
│   └── scams.mjs
├── docs/
│   ├── 01-getting-started.md
│   ├── 02-weatherization-and-energy.md
│   ├── 03-repairs-habitat-and-veterans.md
│   └── 04-scam-safety-and-verification.md
├── lib/markdown.mjs
├── scripts/
│   ├── build.mjs
│   └── verify-links.mjs
├── site/                  # generated, committed so the site works without a build
├── test/
├── idea.md
├── LICENSE
├── package.json
├── README.md
└── STATUS.md
```

## Adding or updating a program

1. Edit `data/programs.mjs`. Every entry needs a unique `id`, `name`, `category`, `region`, `summary`, `phone` (or `null`), `url`, `eligibility`, `documents`, `steps`, `notes`, and `lastVerified`.
2. Keep the summary factual and short. Put caveats and exclusions in `notes`.
3. Use an official `https://` URL and a phone number only when you have verified it.
4. Update `lastVerified` to the date you checked the program.
5. Run `npm run build`, `npm test`, and `npm run verify:links`.
6. If you changed external URLs, run `npm run verify:links:online` and check any warnings by hand.

The build rejects nothing on its own, but the tests check required fields, unique IDs, URL shape, and non-empty lists. The link checker catches broken local links and missing page fragments.

## How the build works

`scripts/build.mjs` reads the program data and the Markdown guides, renders them with a small built-in Markdown converter, and writes a complete static site to `site/`. It then writes `site/manifest.json` with every page. The build uses only Node.js built-ins, so it works offline.

The Markdown converter supports headings, paragraphs, lists, checkboxes, blockquotes, code fences, horizontal rules, bold text, inline code, and links. Links to sibling `.md` files become `.html` links in the generated guide pages.

## Verification

The project is verified in three layers:

```bash
npm test
npm run build
npm run verify:links
```

`npm test` runs the Node test runner. It checks the idea file and verdict, required README sections, the exact license line, guide word count, program data integrity, build output, and the absence of unfinished markers or secret patterns. `npm run verify:links` walks the generated HTML and fails on missing files, broken fragments, empty links, and invalid external URLs. The online mode is optional and is not part of the offline test suite.

## Privacy and safety

- The site is static HTML and CSS. It has no analytics, cookies, accounts, forms that submit data, or external scripts.
- The printable checklist is blank. It is meant to be printed and filled out by hand.
- No secrets, API keys, or personal data belong in this repository.
- Do not commit a filled-out checklist, a real application, or anyone's Social Security number.

## License and credit

MIT License. Copyright (c) 2026 Asdale Dynamics, LLC. See [LICENSE](LICENSE).

This directory was created and is maintained by **Asdale Dynamics, LLC**.

## Disclaimer

This directory is educational. Programs, income limits, grant amounts, and deadlines change. Confirm every detail with the agency before you apply, pay, or sign. If there is immediate danger, call 911. If you have been contacted by a scammer, see the scam guide and report it to the FTC and your state attorney general.
