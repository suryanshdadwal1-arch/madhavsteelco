# Nav About/CSR Links Disabled Report

## Files changed

- `components/SiteHeader.tsx`
- `references/manual-polish/nav-about-csr-links-disabled-report.md`

## Method used to disable About us link

- Changed the shared header nav item from `/about-us` to `#`.
- Added the `disabled: true` flag.
- Kept the same `Link` element and nav label.
- Added click prevention for disabled nav items with `event.preventDefault()` so the click does not navigate or jump-scroll.

## Method used to disable CSR link

- Changed the shared header nav item from `/csr` to `#`.
- Added the `disabled: true` flag.
- Kept the same `Link` element and nav label.
- Added click prevention for disabled nav items with `event.preventDefault()` so the click does not navigate or jump-scroll.

## Build status

- `npm run build` passed.

## Verification

- Home loaded at `http://localhost:3000/`.
- Primary nav still shows `About us` and `CSR`.
- Clicking `About us` stayed on `http://localhost:3000/`.
- Clicking `CSR` stayed on `http://localhost:3000/`.
- Clicking `People` navigated to `http://localhost:3000/people`.

## Issues

- No blocking issues found.
- Browser console showed a Next.js dev smooth-scroll warning unrelated to this change.
