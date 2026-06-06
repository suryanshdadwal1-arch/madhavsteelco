# Typography Apply Report

Date: 2026-06-06

## Files Changed

* `app/globals.css`
* `components/SiteHeader.tsx`
* `components/Button.tsx`
* `references/typography-apply-report.md`

## Font System Applied

* Added shared font stack:

```css
"Poppins", "Montserrat", "Nunito Sans", Arial, sans-serif
```

* Applied through `--font-primary` on `body`.
* No external font loading was introduced, so there is no new remote font dependency or unstable loading behavior.

## Text Categories Applied

Reusable typography token classes and selector mappings were added for:

* `navLabel`
* `heroTitle`
* `heroBody`
* `heroButton`
* `pageTitle`
* `sectionEyebrow`
* `sectionTitle`
* `sectionSubtitle`
* `bodyLarge`
* `bodyRegular`
* `bodySmall`
* `cardTitle`
* `cardBody`
* `statNumber`
* `statLabel`
* `testimonialBody`
* `testimonialName`
* `testimonialRole`
* `footerTitle`
* `footerBody`
* `footerLink`
* `footerContact`
* `captionLabel`

Applied across Home, About Us, CSR, shared header, shared footer styling targets, and People placeholder typography through shared classes/selectors.

## Header/Nav Consistency Status

* Shared header still uses the same nav order and routes.
* CSR remains linked to `/csr`.
* People remains linked to `/people`.
* Nav typography now uses `.t-nav-label`.
* Header appears consistent across Home, About, CSR, and People screenshots.

## Routes Tested

| Route | Status | Notes |
| --- | --- | --- |
| `/` | 200 | Home typography screenshot captured. |
| `/about-us` | 200 | About typography screenshot captured. |
| `/csr` | 200 | CSR typography screenshot captured. |
| `/people` | 200 | People placeholder typography screenshot captured. |

## Build Status

* `npm run build`: passed.

## Screenshot Paths

* `references/typography-apply/home-typography-check.png`
* `references/typography-apply/about-typography-check.png`
* `references/typography-apply/csr-typography-check.png`
* `references/typography-apply/people-typography-check.png`

## Remaining Typography Mismatches

* Exact Poppins rendering depends on whether the font is installed on the client system because no external or `next/font` source was added.
* Home footer still uses component-level Tailwind layout classes, but typography is normalized through CSS selectors.
* About and CSR footer contact/link weights are now closer, though their layouts remain page-specific by design.
* CSR environment cards retain their green title direction from the reference.
* Some text density remains intentionally tight in CSR cards to preserve the existing screenshot-match layout.

## Reference Crop Safety

* No screenshot/reference crop images are rendered as website sections.
* Route checks found no rendered `references/page-crops`, `references/csr-crops`, `references/about-crops`, or `references/home-crops` image usage.

## Safe To Begin Page-by-Page Image/Alignment Polish

Yes. Typography standardization is applied and build verification passed.

Begin image/alignment polish only after explicit approval.
