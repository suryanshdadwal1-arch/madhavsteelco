# Header CSR Navigation Consistency Report

Date: 2026-06-06

## Files Changed

* `components/SiteHeader.tsx`
* `components/HomeHeader.tsx`
* `app/about-us/page.tsx`
* `app/csr/page.tsx`
* `app/people/page.tsx`
* `app/globals.css`

## CSR Route Status

`/csr` now exists as its own route:

`G:\madhav steelco\app\csr\page.tsx`

The CSR page is a minimal placeholder using the shared header/footer:

* Visible heading: `CSR`
* Visible note: `Content pending approved CSR reference.`

No CSR content was invented.

## CSR Is Separate From ESG

Confirmed:

* `/csr` opens at `/csr`.
* `/csr` does not redirect to `/esg`.
* `/csr` does not show ESG copy.
* `/csr` does not reuse `app/esg/page.tsx`.
* `/esg` was not edited.

## Navigation Status

Top navigation now uses this order:

1. `About us` -> `/about-us`
2. `Products & Capabilities` -> `/#what-we-do`
3. `Manufacturing & Quality` -> `/#manufacturing`
4. `EPC` -> `/#epc`
5. `CSR` -> `/csr`
6. `People` -> `/people`
7. `Contact us` -> `#contact`

The shared `SiteHeader` is now used by Home, About Us, CSR, and People placeholder routes. Home keeps `HomeHeader` as a wrapper around the shared header.

## Header Consistency

Playwright computed styles confirmed About header nav now matches the shared Home header:

* nav font weight: `700`
* nav font size: `12px`
* nav color: `rgba(21, 32, 43, 0.75)`
* same shared nav order and spacing classes
* same logo asset sizing class: `h-9 w-auto`
* same sticky white header behavior

The previous About-specific header is no longer used by the About page.

## Routes Tested

HTTP status checks:

| Route | Status |
| --- | --- |
| `/` | `200` |
| `/about-us` | `200` |
| `/people` | `200` |
| `/csr` | `200` |

Playwright route checks:

| Route | Result |
| --- | --- |
| `/` | Loaded and shared nav visible |
| `/about-us` | Loaded and shared nav visible |
| `/people` | Loaded as minimal placeholder |
| `/csr` | Loaded as separate CSR placeholder |
| `/esg` | Loaded separately at `/esg` |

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

## Screenshot Paths

* `G:\madhav steelco\references\header-csr-home.png`
* `G:\madhav steelco\references\header-csr-about.png`
* `G:\madhav steelco\references\header-csr-csr.png`
* `G:\madhav steelco\references\header-csr-people.png`

## Remaining Nav/Header Issues

None found in the tested desktop header.

Note: `/people` is intentionally only a route placeholder. The People page content has not been built.

## Final Confirmation

No approved Home, About, People, or ESG body copy was changed. No ESG page content was touched. No screenshots were used as website sections.
