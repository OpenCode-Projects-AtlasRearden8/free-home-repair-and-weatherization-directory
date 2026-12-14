# Freebies Directory: Home Repair and Weatherization Help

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
| [Weatherization Assistance Program (WAP)](weatherization-assistance-program.md) | Weatherization | Free to eligible households | United States, administered by state, territorial, and tribal offices |
| [Low Income Home Energy Assistance Program (LIHEAP)](liheap.md) | Energy assistance | Grant; no repayment | United States, administered by state and tribal offices |
| [Community Action Agencies (CSBG network)](community-action-agencies.md) | Navigation | Varies by program | Local agencies serving nearly every U.S. county |
| [USDA Section 504 Home Repair Loans and Grants](usda-section-504.md) | Home repair | Grant for homeowners age 62+; low-interest loan for others | Rural areas generally with populations of 20,000 or less |
| [CDBG Housing Rehabilitation and Emergency Repair](cdbg-housing-rehabilitation.md) | Home repair | Varies; grant, deferred loan, or forgivable loan | Local cities and counties that receive Community Development Block Grant funds |
| [Habitat for Humanity Home Repair](habitat-home-repair.md) | Home repair | Varies; grant or affordable loan | National network with local affiliates |
| [Rebuilding Together](rebuilding-together.md) | Home repair | Usually free to the homeowner | National network with local affiliates |
| [VA Specially Adapted Housing (SAH) and Special Housing Adaptation (SHA) Grants](va-sah-sha.md) | Veterans | Grant; no repayment | United States |
| [VA Home Improvements and Structural Alterations (HISA) Grant](va-hisa.md) | Veterans | Grant; no repayment | United States |
| [HUD-VASH Housing Vouchers for Veterans](hud-vash.md) | Veterans | Rental voucher; not a repair grant | United States, through local VA medical centers and public housing agencies |
| [HUD-Approved Housing Counseling](hud-housing-counseling.md) | Navigation | Free or low-cost counseling | United States |
| [Eldercare Locator and Area Agencies on Aging](eldercare-locator.md) | Senior services | Free referral; local programs vary | United States |
| [Purple Heart Homes](purple-heart-homes.md) | Veterans | Varies; nonprofit project | United States |
| [Operation Homefront](operation-homefront.md) | Veterans | Varies; case-specific assistance | United States |
| [211 Referral Service](211.md) | Navigation | Free referral | United States and parts of Canada |

## Keeping entries current

Each entry has a last-reviewed date. After checking an official program page, update `lastVerified` in [data/programs.mjs](../data/programs.mjs), run `npm run build`, and run `npm test` and `npm run verify:links`. The build regenerates both this directory and the static site.

---

Content last reviewed: 2026-12-14. Published by Asdale Dynamics, LLC under the MIT License.
