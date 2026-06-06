# Home Logo and Proof Card Fix Report

Date: 2026-06-06

## Files Changed

* `components/SiteHeader.tsx`
* `components/HomeHeader.tsx`
* `app/globals.css`
* `references/manual-polish/home-logo-proofcard-fix-report.md`

## Logo Sizing

Old Home logo sizing:

* Shared header image class: `h-9 w-auto`

New Home logo sizing:

* Shared default remains `h-9 w-auto`.
* Home only uses `h-9 w-auto origin-left scale-[1.14]`.
* Visible Home logo size increased by roughly 14%.
* The image layout height remains `h-9`, so the header/taskbar height is not increased by the logo adjustment.

## Header Height Confirmation

* Header padding, background, nav alignment, nav font styling, nav order, and routes were not changed.
* Because the Home logo uses transform scaling rather than a larger layout height, the header layout height remains the same.

## Proof Card Alignment Method

Old proof-card desktop alignment:

* `.home-stat-card--years` used `left: 36%`.

New proof-card desktop alignment:

* `.home-stat-card--years` uses `left: 48.5%` with `transform: translateX(-50%)`.
* This centers the card around the hero split line and the hero/about transition.
* Card size, content, yellow bottom accent, and vertical overlap were kept close to the previous/reference size.
* Existing responsive/mobile centering behavior remains compatible.

## Build Status

* `npm run build`: passed.

## Screenshot Paths

* `references/manual-polish/home-logo-proofcard-fix.png`
* `references/manual-polish/home-logo-proofcard-mobile.png`

## Nav Route Status

Verified Home HTML still includes:

* About us -> `/about-us`
* Manufacturing & Quality -> `/#manufacturing`
* EPC -> `/#epc`
* CSR -> `/csr`
* People -> `/people`

No nav order or route changes were made.

## Remaining Differences From Reference

* The proof card now aligns around the split/transition, but exact pixel matching may still depend on final hero image crop and viewport width.
* The logo is slightly larger on Home only; About/CSR/People retain shared default logo sizing.
* No full Home rebuild, image polish, or layout polish was started.
