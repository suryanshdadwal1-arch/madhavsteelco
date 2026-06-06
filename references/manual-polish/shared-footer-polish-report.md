# Shared Footer Polish Report

- Files changed:
  - `components/SharedFooter.tsx`
  - `components/HomeFooter.tsx`
  - `app/about-us/page.tsx`
  - `app/csr/page.tsx`
  - `app/esg/page.tsx`
  - `app/globals.css`

## Footer component used

- Shared footer component: `components/SharedFooter.tsx`
- `components/HomeFooter.tsx` now delegates to `SharedFooter`.

## Pages using shared footer

- `/` uses `HomeFooter` -> `SharedFooter`
- `/people` uses `HomeFooter` -> `SharedFooter`
- `/about-us` uses `SharedFooter`
- `/csr` uses `SharedFooter`
- `/esg` uses `SharedFooter`

## Icon method used

- Inline SVG icons for phone, email, LinkedIn, YouTube, Twitter/X, and Instagram.
- No new packages installed.
- No remote icon assets used.

## Build status

- `npm run build` passed.
- Route checks returned 200 for `/`, `/about-us`, `/csr`, `/people`, and `/esg`.

## Remaining footer differences

- Footer links still use placeholder `#` destinations where final footer route targets are not established.
- Footer styling is centralized, but older unused page-specific footer CSS remains in `app/globals.css` to avoid broad cleanup churn.
