# Status

## What was built

A free, local-first directory for low-income homeowners, older adults, and veterans who need help with home repair, weatherization, or energy bills. It is a dependency-free static site with a small Node.js build and test suite.

- **15 program entries** in `data/programs.mjs`: WAP, LIHEAP, Community Action Agencies, USDA Section 504, CDBG rehabilitation, Habitat for Humanity, Rebuilding Together, VA SAH/SHA, VA HISA, HUD-VASH, HUD housing counseling, Eldercare Locator, Purple Heart Homes, Operation Homefront, and 211. Each entry has region, eligibility, documents, application steps, notes, an official HTTPS link, a phone number where verified, and a last-reviewed date.
- **Four long-form guides** in `docs/` (about 7,100 words total): getting started and triage, weatherization and energy assistance, repairs and veteran aid, and scam warnings plus link verification.
- **Printable intake checklist** at `site/checklist.html`, with household, income, repair, document, question, safety, and call-log sections plus print CSS.
- **Scam warnings page** at `site/scams.html`, with ten red flags, verification steps, crisis contacts, and reporting guidance.
- **Static site generator** at `scripts/build.mjs` that renders the home page, 15 program pages, four guide pages, the checklist, the scam page, a guide index, and a manifest.
- **Link verifier** at `scripts/verify-links.mjs` that checks all local links and fragments offline, with an optional online mode for external URLs.
- **Automated tests** in `test/` using the Node test runner.
- **MIT license** with the exact required copyright line and README credit.

## How to run

No install or third-party dependencies are required. Node.js 20+ and Python 3 are sufficient.

```bash
npm test
npm run build
python3 -m http.server 8080 --directory site
```

Open `http://localhost:8080`.

Optional checks:

```bash
npm run verify:links
npm run verify:links:online
```

## Verification results

- `npm test`: **23 tests passed, 0 failed** (offline).
- `npm run build`: **23 pages built** from 15 programs and 4 guides.
- `npm run verify:links`: **455 links checked in 23 HTML files, 14 external URLs, all local links valid**.
- `npm run verify:links:online`: **no external errors** at the time of the check. Three initial 404s (Community Action Partnership, Habitat, HUD CDBG) and one unreachable host (Purple Heart Homes) were fixed and rechecked.
- HTTP smoke test with `python3 -m http.server`: home, checklist, scam page, guide index, first guide, a program page, and the stylesheet all returned `200`.
- A clean run with `site/` deleted still passes `npm test`, because the build test regenerates the site before assertions.
- No GitHub workflow files, no `.env` file, and no secret-like values were found by the tests.

## Known gaps

- Program rules, income limits, grant amounts, phone numbers, and URLs change. Every entry has a `lastVerified` date, but users must confirm details with the agency. The online link checker cannot detect a program that still has a working page but has changed its rules.
- The directory is national and does not include state-by-state income tables, county-by-county agency lists, or a personalized eligibility calculator.
- The 211 page is a referral starting point, not a guarantee of local coverage. Some areas have limited 211 service.
- The online link checker can report a warning when a site blocks automated requests. Those cases need a manual check.
- Content is in English only.
- The directory does not accept applications, verify a user's income, or store personal information.
- It is educational and is not legal, financial, or medical advice.
