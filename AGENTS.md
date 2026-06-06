# Madhav Website Project Rules

## Source of truth

* `references/pdf-content-map.md` is the approved content source.
* Approved page data files are locked:

  * `data/homeContent.ts`
  * `data/aboutContent.ts`
  * `data/esgContent.ts`
* Do not paraphrase approved copy.
* Do not invent missing content.
* Do not replace approved copy with generic marketing copy.

## Current approved pages

* Home page is complete.
* About Us page is complete.
* ESG page is complete.
* M10 Final QA is complete.
* Do not rebuild approved pages unless explicitly requested.

## Visual direction

* Follow the PDF visual direction.
* Do not use Figma Make direction.
* Do not use generic SaaS/template styling.
* Use Madhav industrial blue/yellow identity.
* Use electrical transmission tower motifs carefully and consistently.
* Keep the site premium, industrial, infrastructure-focused, and serious.

## Asset rules

* Use local assets from `public/assets` wherever possible.
* Do not use screenshots or PDF pages as website sections.
* Do not fake client logos.
* Do not fake certificates.
* Do not invent management photos.
* Use placeholders only when clearly documented.
* Asset work must be tracked in `references/`.

## SVG/icon rules

* SVG patterns and icons must follow `references/svg-style-guide.md` once created.
* SVGs must be consistent line-art.
* No cartoon icons.
* No random inconsistent patterns.
* Create `/svg-preview` before wiring SVGs into pages.

## Build workflow

For every task:

1. Inspect relevant files first.
2. Make only the requested change.
3. Create or update a report in `references/`.
4. Run `npm run build` if code changed.
5. Use Playwright screenshots for visual changes.
6. Stop after the requested phase.

## Stop rule

Do not continue to the next page, next milestone, or next feature unless explicitly approved.
