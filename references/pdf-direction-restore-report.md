# PDF Direction Restore Report

Date: 2026-06-05

## Files Removed

- `app/what-we-do/page.tsx`
- `components/CapabilityCard.tsx`
- `components/IndustrialSection.tsx`
- `components/PageHero.tsx`
- `components/PremiumButton.tsx`
- `components/ProcessCard.tsx`
- `components/VisualPanel.tsx`
- `references/figma-make-migration-report.md`
- `output/playwright/figma-migration-home.png`
- `output/playwright/figma-migration-what-we-do.png`

## Files Kept

- `data/homeContent.ts`
- `app/page.tsx`
- `components/HomeHeader.tsx`
- `components/HomeFooter.tsx`
- `components/TowerPatternBackground.tsx`
- Existing PDF/reference reports:
  - `references/pdf-content-map.md`
  - `references/content-coverage-checklist.md`
  - `references/homepage-gap-audit.md`
  - `references/homepage-verification-report.md`

## Files Modified

- `lib/content.ts`
  - Restored shared navigation away from `/what-we-do`.
  - Navigation now follows the approved content-map direction:
    Home, About us, Products & Capabilities, Manufacturing & Quality, EPC, People, Contact us.
- `app/page.tsx`
  - Restored the approved `homeContent`-driven Home page source after it was found missing during cleanup.
- `references/figma-make-cleanup-audit.md`
  - Added the requested cleanup audit.
- `references/pdf-direction-restore-report.md`
  - Added this restore report.

## Home Content Safety

- Home remained content-safe.
- `data/homeContent.ts` was not changed.
- Home content remains driven by the approved Home data and layout direction.
- Home verification passed after cleanup.

## Figma Make Direction Removal

- The Figma Make route `/what-we-do` has been removed from source.
- The production build route graph no longer includes `/what-we-do`.
- The route returns 404 during Playwright verification.
- Figma Make-created components were removed.
- Figma Make migration screenshots were removed.
- No Figma Make visual direction remains active as the final website direction.

## Build Status

- `npm run build`: Passed.
- Build route graph:
  - `/`
  - `/_not-found`
  - `/about-us`
  - `/esg`
  - `/icon.svg`

## Verification

- Fresh Next dev server was started inside the verification script.
- Playwright checks passed:
  - Home page works.
  - Home content matches approved content-map highlights.
  - No screenshot-based implementation exists in Home DOM.
  - `/what-we-do` is not active.

## Screenshot Path

- `G:\madhav steelco\output\playwright\pdf-direction-restored-home.png`

## Restored Direction

- Home page: Page 1 of the PDF/content map.
- About Us page: future work should use Page 2 of the PDF/content map.
- ESG page: future work should use Page 3 of the PDF/content map.
- No About Us or ESG work was started in this cleanup pass.

## Remaining Issues

- `about-us` and `esg` routes still exist from prior work, but they were not started or modified in this cleanup pass.
- Some Home placeholders remain where final approved assets or exact copy are still unavailable; these are PDF-direction placeholders, not Figma Make screenshot sections.
