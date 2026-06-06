# CSR Reference Migration Report

Date: 2026-06-06

## Files / Folders Copied

Copied from the existing People reference system into the new CSR reference system:

| Source | Destination | Status |
| --- | --- | --- |
| `references/people-crops/raw` | `references/csr-crops/raw` | Copied |
| `references/people-crops/renamed` | `references/csr-crops/renamed` | Copied |
| `references/people-crops/specs` | `references/csr-crops/specs` | Copied |
| `references/people-crops/comparisons` | `references/csr-crops/comparisons` | Copied |
| `references/people-autonomous` | `references/csr-autonomous` | Copied |

CSR reference counts verified:

* Raw screenshots: 11
* Renamed screenshots: 11
* Specs: 11

## Files Renamed

Renamed copied CSR-side files from `people` naming to `csr` naming.

Examples:

* `01-people-hero.png` -> `01-csr-hero.png`
* `01-people-hero.md` -> `01-csr-hero.md`
* `people-rebuild-milestones.md` -> `csr-rebuild-milestones.md`
* `people-crop-analysis-report.md` -> `csr-crop-analysis-report.md`

CSR-side root docs created/updated:

* `references/csr-crops/crop-map.md`
* `references/csr-crops/spec-index.md`
* `references/csr-autonomous/csr-rebuild-milestones.md`
* `references/csr-autonomous/csr-reference-migration-report.md`

## Original People References Preserved

Yes.

The original folders were not deleted:

* `references/people-crops`
* `references/people-autonomous`

## CSR Reference Paths

CSR crop map:

`G:\madhav steelco\references\csr-crops\crop-map.md`

CSR spec index:

`G:\madhav steelco\references\csr-crops\spec-index.md`

CSR milestone tracker:

`G:\madhav steelco\references\csr-autonomous\csr-rebuild-milestones.md`

## Route Status

CSR route:

* `/csr`
* Status: exists
* Live server check: `200`
* Not redirected to ESG
* Not redirected to People

People route:

* `/people`
* Status: exists as separate placeholder
* Live server check: `200`
* Not connected to CSR

Navigation:

* `components/SiteHeader.tsx` has `CSR` -> `/csr`
* `components/SiteHeader.tsx` has `People` -> `/people`

## Remaining `people` Naming Inside CSR References

Remaining `People` / `people` mentions inside `references/csr-*` are intentionally preserved because they are visible screenshot text or ordinary body copy, not workflow metadata:

* Visible nav label: `People`
* Screenshot body copy phrases such as `young people`, `our people`, and `Skilled young people`

No remaining CSR workflow file/folder names use `people`.

## Build Status

`npm run build`: Passed.

Generated routes included:

* `/`
* `/about-us`
* `/csr`
* `/esg`
* `/people`
* `/_not-found`
* `/icon.svg`

## Blockers Before Autonomous CSR Build

No migration blocker remains.

Known build-phase risks:

* CSR content needs final approval before implementation.
* Several screenshot assets may need verified local files or documented placeholders:
  * sapling/hand hero image
  * environmental icons
  * community decorative image
  * certificate images
  * partner logos
* Certificates must not be faked.
* Screenshots must remain visual references only.

## Final Confirmation

This was a reference-system migration only. CSR was not rebuilt. Home, About Us, ESG, and existing data files were not edited as part of this migration.
