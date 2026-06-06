# Figma Make Cleanup Audit

Date: 2026-06-05

## 1. Files Created Only Because of Figma Make Migration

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

## 2. Files Modified by Figma Make Migration

- `lib/content.ts`
  - `Products & Capabilities` was changed to point to `/what-we-do`.
- `app/page.tsx`
  - The prior migration did not intentionally edit this file, but the source file was missing during this cleanup audit while a compiled `.next` copy still existed. It was restored to the approved `homeContent`-driven Home implementation to keep Home safe.

## 3. Files Safe to Delete

- `app/what-we-do/page.tsx`
  - The `/what-we-do` route is not part of the final PDF-based sitemap direction.
- `components/CapabilityCard.tsx`
- `components/IndustrialSection.tsx`
- `components/PageHero.tsx`
- `components/PremiumButton.tsx`
- `components/ProcessCard.tsx`
- `components/VisualPanel.tsx`
  - These were created only to support the Figma Make route and are not used by the PDF-based Home page.
- `output/playwright/figma-migration-home.png`
- `output/playwright/figma-migration-what-we-do.png`
  - These are migration verification artifacts and are not needed for the PDF-based direction.

## 4. Generic Files That Can Be Reused for the PDF-Based Website

- `components/TowerPatternBackground.tsx`
  - Already aligned with the electrical tower motif and used safely by the PDF-based Home page.
- `components/SectionHeading.tsx`
  - Existing generic heading component; not created by the Figma Make migration.
- `components/Button.tsx`
  - Existing brand CTA component; not created by the Figma Make migration.
- `components/ScrollReveal.tsx`
  - Existing reveal wrapper; not Figma Make-specific.
- `components/HomeHeader.tsx`
- `components/HomeFooter.tsx`
  - Home-specific components based on approved `homeContent`.

## 5. Whether Home Page Content or Layout Was Affected

- `data/homeContent.ts` was not changed.
- `HomeHeader` and `HomeFooter` were not changed by the migration.
- The visible Home content remains sourced from `data/homeContent.ts`.
- The Home route source file was missing at audit time and has been restored to preserve the approved Home page.

## 6. Whether Any Figma Make Visual Style Is Leaking Into Home

- No Figma Make-created components are imported by Home.
- Home uses the blue/yellow brand system, `TowerPatternBackground`, `industrial-surface`, and `steel-placeholder` motifs already present in the PDF-based direction.
- No screenshot-based sections or Figma Make visual route patterns are active on Home.

## 7. Whether `/what-we-do` Should Be Removed

- Yes.
- `/what-we-do` was created from the Figma Make migration direction and should not remain active as final sitemap direction.
- Products & Capabilities should remain an approved navigation label, but should point to the PDF-based Home section until a PDF-based dedicated page is explicitly approved.
