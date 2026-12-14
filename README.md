# Free Home Repair & Weatherization Directory

A free, local-first directory for low-income homeowners, older adults, and veterans who need help with a leaky roof, unsafe steps, a failing furnace, or a high energy bill. It explains the real programs, who qualifies, which documents to gather, how to apply, and whether the help is a grant or a loan, in plain English.

Published by **Asdale Dynamics, LLC**. Licensed under the MIT License.

## What this is

The help exists, but it is split across LIHEAP, the Weatherization Assistance Program, USDA Section 504, local CDBG rehabilitation, Habitat for Humanity, Rebuilding Together, VA housing grants, HUD-VASH, and local agencies. Most people call 211 and get a list of phone numbers. This directory turns that list into a usable plan.

Each program entry includes:

- Region and how the program is administered.
- Funding type: free grant, low-interest loan, deferred loan, rental help, or referral.
- Eligibility rules in plain language.
- Documents to gather before applying.
- Step-by-step application instructions.
- Practical notes about liens, waitlists, exclusions, and approval timing.
- An official website, a phone number where available, and a last-reviewed date.

Every entry is available in two forms: readable Markdown in `freebies/` and generated static HTML in `site/`. The site also includes a printable intake checklist, a scam-warning page, four long-form guides, and a link-verification routine for maintainers.

## Who it is for

- Low-income homeowners under roughly 200% of the federal poverty line.
- Homeowners age 60 and older.
- Veterans and surviving spouses.
- Family members, librarians, faith-community volunteers, and caseworkers helping someone apply.
- Anyone who wants a plain-English map of home repair and energy assistance before making calls.

It is not legal, financial, or medical advice, and it is not an application portal. It does not collect personal information.

## Start in five minutes

If you are here because something in the home is broken, do not read the whole repository first. Do this:

1. **Check for immediate danger.** Call 911 for a gas smell, fire, downed power line, or a collapsing roof or ceiling.
2. **Print the checklist.** Open `site/checklist.html` and print it, or read the Markdown entry for a program in `freebies/`.
3. **Make three calls.** Call 211, your local Community Action Agency, and your city or county housing department. Ask which programs are open, what documents they need, and how long the waitlist is.

Then use the [Start Here guide](docs/01-getting-started.md) to sort out the order of applications.

## Free, low-cost, or a loan?

The word "freebies" describes the directory, not every program in it. Some entries are free grants, such as weatherization or a VA housing grant. Others are low-interest loans, deferred loans that may be forgiven, rental vouchers, or free referrals. Each entry and each HTML page lists the funding type so a household knows what it is applying for before sharing documents or signing anything.

## Programs at a glance

| Program | Category | Funding | Region |
| --- | --- | --- | --- |
| [Weatherization Assistance Program (WAP)](freebies/weatherization-assistance-program.md) | Weatherization | Free to eligible households | United States, administered by state, territorial, and tribal offices |
| [Low Income Home Energy Assistance Program (LIHEAP)](freebies/liheap.md) | Energy assistance | Grant; no repayment | United States, administered by state and tribal offices |
| [Community Action Agencies (CSBG network)](freebies/community-action-agencies.md) | Navigation | Varies by program | Local agencies serving nearly every U.S. county |
| [USDA Section 504 Home Repair Loans and Grants](freebies/usda-section-504.md) | Home repair | Grant for homeowners age 62+; low-interest loan for others | Rural areas generally with populations of 20,000 or less |
| [CDBG Housing Rehabilitation and Emergency Repair](freebies/cdbg-housing-rehabilitation.md) | Home repair | Varies; grant, deferred loan, or forgivable loan | Local cities and counties that receive Community Development Block Grant funds |
| [Habitat for Humanity Home Repair](freebies/habitat-home-repair.md) | Home repair | Varies; grant or affordable loan | National network with local affiliates |
| [Rebuilding Together](freebies/rebuilding-together.md) | Home repair | Usually free to the homeowner | National network with local affiliates |
| [VA Specially Adapted Housing (SAH) and Special Housing Adaptation (SHA) Grants](freebies/va-sah-sha.md) | Veterans | Grant; no repayment | United States |
| [VA Home Improvements and Structural Alterations (HISA) Grant](freebies/va-hisa.md) | Veterans | Grant; no repayment | United States |
| [HUD-VASH Housing Vouchers for Veterans](freebies/hud-vash.md) | Veterans | Rental voucher; not a repair grant | United States, through local VA medical centers and public housing agencies |
| [HUD-Approved Housing Counseling](freebies/hud-housing-counseling.md) | Navigation | Free or low-cost counseling | United States |
| [Eldercare Locator and Area Agencies on Aging](freebies/eldercare-locator.md) | Senior services | Free referral; local programs vary | United States |
| [Purple Heart Homes](freebies/purple-heart-homes.md) | Veterans | Varies; nonprofit project | United States |
| [Operation Homefront](freebies/operation-homefront.md) | Veterans | Varies; case-specific assistance | United States |
| [211 Referral Service](freebies/211.md) | Navigation | Free referral | United States and parts of Canada |

The same list with full detail is in [`freebies/index.md`](freebies/index.md) and on the static home page.

## What is inside

- `freebies/` — 15 Markdown program entries plus an index. Useful for printing, saving, and sharing a single program without a browser.
- `data/programs.mjs` — the source data: region, funding, eligibility, documents, steps, notes, URL, phone, and last-reviewed date.
- `docs/` — four Markdown guides, over 7,000 words total:
  - Start here and triage the problem.
  - Weatherization and energy assistance.
  - Repairs, Habitat, and veteran housing aid.
  - Scam warnings and link verification.
- `site/` — generated static HTML: home page, 15 program pages, guide pages, printable checklist, scam one-pager, manifest, and stylesheet. The generated site is committed so it works without a build.
- `data/checklist.mjs` — the printable intake checklist sections and call log.
- `data/scams.mjs` — red flags, verification steps, and emergency contacts.
- `scripts/build.mjs` — dependency-free static site and freebies generator.
- `scripts/verify-links.mjs` — offline local-link checker with an optional online mode.
- `test/` — Node test runner tests for content, data integrity, build output, freebies, and links.

## Usage

No dependencies and no install step are required. Node.js 20 or newer and Python 3 are enough for the commands below.

Run the automated tests:

```bash
npm test
```

Build the static site into `site/` and the Markdown entries into `freebies/`:

```bash
npm run build
```

Serve the site locally and open it in a browser:

```bash
python3 -m http.server 8080 --directory site
```

Then visit `http://localhost:8080`. The same server is available as `npm run serve`.

Run the full local check in one command (tests, build, then link verification):

```bash
npm run check
```

Check every local link in the generated site:

```bash
npm run verify:links
```

Check external program websites as well (uses the network):

```bash
npm run verify:links:online
```

The online checker can report a working page as a warning when a site blocks automated requests. Treat a warning as a prompt to check by hand.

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
├── freebies/              # generated Markdown entries, one per program
├── lib/markdown.mjs
├── scripts/
│   ├── build.mjs
│   └── verify-links.mjs
├── site/                  # generated static HTML, committed
├── test/
├── idea.md
├── LICENSE
├── package.json
├── README.md
└── STATUS.md
```

## Adding or updating a program

1. Edit `data/programs.mjs`. Every entry needs a unique `id`, `name`, `category`, `region`, `funding`, `summary`, `phone` (or `null`), `url`, `eligibility`, `documents`, `steps`, `notes`, and `lastVerified`.
2. Keep the summary factual and short. Put caveats, exclusions, and grant-versus-loan details in `notes`.
3. Use an official `https://` URL and a phone number only when you have verified it.
4. Update `lastVerified` to the date you checked the program.
5. Run `npm run check`.
6. If you changed external URLs, run `npm run verify:links:online` and check any warnings by hand.

The tests check required fields, unique IDs, URL shape, funding text, non-empty lists, generated pages, generated Markdown entries, and local links. The link checker catches broken local links and missing page fragments.

## How the build works

`scripts/build.mjs` reads the program data and the Markdown guides, renders them with a small built-in Markdown converter, and writes two outputs: a complete static site to `site/` and a Markdown mirror to `freebies/`. It then writes `site/manifest.json` with every generated page and freebie. The build uses only Node.js built-ins, so it works offline.

The Markdown converter supports headings, paragraphs, lists, checkboxes, blockquotes, code fences, horizontal rules, bold text, inline code, and links. Links to sibling `.md` files become `.html` links in the generated guide pages.

## Verification

The project is verified in three layers:

```bash
npm test
npm run build
npm run verify:links
```

`npm test` runs the Node test runner. It checks the idea file and verdict, required README sections, the exact license line, guide word count, program data integrity, funding fields, generated HTML, generated Markdown freebies, and the absence of unfinished markers or secret patterns. `npm run verify:links` walks the generated HTML and fails on missing files, broken fragments, empty links, and invalid external URLs. The online mode is optional and is not part of the offline test suite.

`npm run check` runs all three local checks in sequence.

## Privacy and safety

- The site is static HTML and CSS. It has no analytics, cookies, accounts, forms that submit data, or external scripts.
- The printable checklist is blank. It is meant to be printed and filled out by hand.
- No secrets, API keys, or personal data belong in this repository.
- Do not commit a filled-out checklist, a real application, or anyone's Social Security number.
- Treat the online link checker as a maintenance aid, not a safety guarantee. Confirm program details with the agency.

## License and credit

MIT License. Copyright (c) 2026 Asdale Dynamics, LLC. See [LICENSE](LICENSE).

This directory was created and is maintained by **Asdale Dynamics, LLC**.

## Disclaimer

This directory is educational. Programs, income limits, grant amounts, and deadlines change. Confirm every detail with the agency before you apply, pay, or sign. If there is immediate danger, call 911. If you have been contacted by a scammer, see the scam guide and report it to the FTC and your state attorney general.
