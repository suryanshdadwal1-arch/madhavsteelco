# Nav People Link Disabled Report

## Files changed

- `components/SiteHeader.tsx`
- `references/manual-polish/nav-people-link-disabled-report.md`

## Method used to disable People link

- Changed the shared header `People` nav item from `/people` to `#`.
- Set `disabled: true` so the existing `event.preventDefault()` disabled-link handler blocks navigation and prevents hash scrolling.
- Kept the same visible label, `Link` element, and nav classes.

## About us and CSR status

- `About us` remains disabled.
- `CSR` remains disabled.

## Build status

- `npm run build` passed.

## Issues

- No issues found.
