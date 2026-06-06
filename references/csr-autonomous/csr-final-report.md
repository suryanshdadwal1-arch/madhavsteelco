# CSR Final Report

Date: 2026-06-06

## Completed Sections

* CSR hero / intro.
* Our Environment heading and five environment cards.
* Our Community intro and four community cards.
* Our Governance items.
* Certifications intro and four certificate slots.
* Our Approach and Partners rows.
* Why This Matters to Us.
* CSR footer.

## Skipped Sections

* No CSR crop was skipped.
* Unreadable/obstructed screenshot text was omitted rather than invented.

## Files Changed

* `app/csr/page.tsx`
* `app/globals.css`
* `references/csr-autonomous/pre-build-checkpoint.md`
* `references/csr-autonomous/missing-image-placeholders.md`
* `references/csr-autonomous/csr-rebuild-milestones.md`
* `references/csr-autonomous/csr-final-report.md`

## Build Status

* Initial checkpoint build: passed.
* Final build: passed with `npm run build`.

## Playwright Screenshot Paths

* `references/csr-autonomous/csr-final-desktop.png`
* `references/csr-autonomous/csr-final-tablet.png`
* `references/csr-autonomous/csr-final-mobile.png`

## Assets Used

* `/assets/home/madhav-logo.png`
* `/assets/home/power-lines-01.png`

## Missing Placeholders

Full placeholder ledger:

* `references/csr-autonomous/missing-image-placeholders.md`

Primary remaining placeholders:

* CSR hero hand/sapling image.
* Community decorative visual.
* Community right image.
* CSR icon set.
* Exact certificate/logo artwork.
* Partner logo assets.
* Partner right image.

## Remaining Visual Differences

* Exact CSR photographic artwork is not available, so neutral reserved blocks are used.
* Exact certificate artwork is not available and has not been faked.
* Partner logos beyond the visible text marks are not verified locally and have not been faked.
* The visual match is closest in spacing, hierarchy, section order, color direction, and content structure; image fidelity depends on final CSR assets.

## Route And Content Verification

* `/csr` responds with HTTP 200.
* `/csr` does not redirect to `/esg`.
* `/csr` does not redirect to `/people`.
* `/people` remains separate and responds with HTTP 200.
* Visible `/csr` page text does not show ESG copy.
* CSR nav link points to `/csr`.
* People nav link points to `/people`.
* About us nav link points to `/about-us`.

## Screenshot And DOM Verification

* CSR reference crops are not rendered as website sections.
* No `references/page-crops` or `references/csr-crops` images are used in the website DOM.
* All visible CSR copy is real selectable DOM text.
* Footer/contact/nav controls are real links or buttons.
* Mobile, tablet, and desktop screenshots were captured successfully.

## Mobile Layout Status

* Desktop layout uses multi-column sections matching the crop order.
* Tablet layout collapses dense grids into fewer columns.
* Mobile layout stacks sections vertically and keeps text inside containers.

## Next Manual Fixes Recommended

* Supply verified CSR hero/community/partner imagery.
* Supply exact certificate artwork if it is approved for website use.
* Supply verified Art of Living and SDKS logo assets.
* Confirm the solar capacity value that is currently marked `[PLACEHOLDER - insert kW or MW]`.
