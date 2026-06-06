# Typography Audit Report

Date: 2026-06-06

Status: documentation only. No typography was applied.

## Screenshots Analyzed

Requested screenshot sources:

* `references/home-crops/renamed` - not present in the current project.
* `references/about-crops/renamed` - present, 11 crops.
* `references/csr-crops/renamed` - present, 11 crops.
* `references/post-csr-safety` - present, desktop/mobile safety screenshots.

Substituted active Home screenshot source:

* `references/page-crops/home` - present, 12 Home crops.

## Files Inspected

* `app/page.tsx`
* `app/about-us/page.tsx`
* `app/csr/page.tsx`
* `app/globals.css`
* `components/SiteHeader.tsx`
* `components/HomeHeader.tsx`
* `components/HomeFooter.tsx`

## Likely Font Family

The screenshots visually suggest a geometric rounded sans serif with heavy headings. The current code does not load a custom font and uses:

```css
font-family: Arial, Helvetica, sans-serif;
```

Recommended working primary for the future typography application phase:

```css
Poppins, Montserrat, Nunito Sans, Arial, sans-serif
```

Use Poppins as the working primary unless a source design/PDF asset proves a different brand font.

## Current CSS/Font Inconsistencies

* Global `body` font is Arial, while screenshot typography appears closer to Poppins/Montserrat.
* Header navigation uses Tailwind utility classes in `SiteHeader`, while page sections use handcrafted CSS selectors.
* Home footer uses Tailwind text utilities, but About and CSR footers use page-specific CSS.
* Section titles are implemented independently:
  * Home: `.home-about__copy h2`, `.home-section-heading h2`, `.home-epc__copy h2`
  * About: grouped selectors such as `.about-overview__copy h2`, `.about-growth__content h2`
  * CSR: `.csr-section-title h2`
* Card body line-heights vary widely:
  * Home What We Do: `1.18`
  * Home Why cards: `1.55`
  * About values: `1.55`
  * CSR environment: `1.42`
  * CSR community: `1.44`
* Card title sizes vary from 17px to 27px without named tokens.
* Footer link weights differ:
  * Home footer links: Tailwind `text-sm`
  * About footer links: 12px / 700
  * CSR footer links: 12px / 800
* Some current text contains encoding artifacts in rendered source, such as `Â©`; this audit does not change copy.

## Where Home/About/CSR Typography Differs

| Area | Home | About | CSR | Standardization need |
| --- | --- | --- | --- | --- |
| Global font | Arial inherited | Arial inherited | Arial inherited | Add approved font stack later. |
| Hero H1 | 34-40px, uppercase, white | 35-50px, uppercase, white | 31-43px, title case, blue | Standardize category while preserving page-specific casing/background. |
| Hero/body copy | 18px/700 | minimal hero body, mostly title | 17px/700 long intro | Define `heroBody` separately from normal body. |
| Section H2 | 34-42px | 30-40px, sometimes 32px | 36-52px | Align H2 scale by page context. |
| Card titles | 25-27px in many cards | 17px values, 32px profiles | 18-21px cards | Create variants under `cardTitle`. |
| Body text | Often 16-17px and bold | 14-20px by section | 13-22px by section | Define `bodyLarge`, `bodyRegular`, `bodySmall`. |
| Footer | Tailwind utilities | CSS footer classes | CSS footer classes | Consolidate footer text categories later. |

## What Should Be Standardized Later

* Add one primary font stack to global CSS or app font setup.
* Introduce reusable text tokens/classes for:
  * `navLabel`
  * `heroTitle`
  * `pageTitle`
  * `sectionTitle`
  * `bodyLarge`
  * `bodyRegular`
  * `bodySmall`
  * `cardTitle`
  * `cardBody`
  * footer text categories
* Normalize line-height for dense card copy.
* Normalize footer link/body/contact type across Home/About/CSR.
* Keep heading color anchored to Madhav blue with yellow accent rules.
* Preserve CSR green environment card title/icon exception only if it is intentional from the CSR reference.
* Map old page-specific selectors to token classes incrementally, with screenshots after each page.

## What Should Not Be Changed Yet

* Do not change approved copy.
* Do not change Home, About, CSR layout.
* Do not edit locked content data files.
* Do not alter ESG.
* Do not remove documented placeholders.
* Do not invent testimonial copy, certificate details, client logos, or CSR asset text.
* Do not apply typography tokens until explicitly approved.

## Ready For Typography Application?

Yes, the project is ready for a controlled typography application phase after explicit approval.

Recommended application order when approved:

1. Add/confirm font loading and base stack.
2. Create CSS text tokens/classes without changing layout.
3. Apply to shared header/footer first.
4. Apply Home typography and verify desktop/mobile.
5. Apply About typography and verify desktop/mobile.
6. Apply CSR typography and verify desktop/mobile.
7. Run `npm run build` and Playwright screenshots after each page phase.
