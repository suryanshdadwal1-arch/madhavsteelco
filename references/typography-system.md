# Typography System

Date: 2026-06-06

Status: documentation only. Do not apply yet.

## 1. Primary Font Family

Likely screenshot font direction: geometric, rounded, heavy-weight sans serif with compact headings and soft industrial feel. The current code does not load a project font and currently uses `Arial, Helvetica, sans-serif` on `body`.

Working primary:

```css
font-family: Poppins, Montserrat, Nunito Sans, Arial, sans-serif;
```

Use Poppins as the working primary unless later asset/source evidence proves another font.

## 2. Text Categories

| Category | Purpose | Example section/screenshot | Desktop size | Tablet size | Mobile size | Weight | Line height | Color | Casing rule | Suggested token/class |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| navLabel | Top navigation labels | Home/About/CSR header | 12-13px | 12-13px | 14px mobile menu | 700 | 1.2 | `#15202b` at 70-80% | Title/sentence case as approved | `.t-nav-label` / `--text-nav-label` |
| heroTitle | Large page-opening headline | Home hero, About hero, CSR hero | 40-52px | 34-42px | 29-34px | 900 | 1.04-1.12 | White on image or Madhav blue | Preserve approved casing; Home may be uppercase | `.t-hero-title` |
| heroBody | Hero supporting paragraph | Home hero body, CSR hero body | 17-18px | 16-17px | 14-16px | 600-700 | 1.3-1.45 | White/near-black by background | Sentence case | `.t-hero-body` |
| heroButton | Primary hero CTAs | Home hero buttons | 12-13px | 12-13px | 11-12px | 800-900 | 1.1 | Navy on yellow or white | Preserve label text | `.t-hero-button` |
| pageTitle | Page-level H1 after header | About page hero title, CSR page hero title | 43-50px | 36-42px | 29-34px | 900 | 1.08-1.15 | White or Madhav blue | Preserve approved casing | `.t-page-title` |
| sectionEyebrow | Small section intro label | Home `About us`, `What We Do`; About `Since 2001` | 13-17px | 13-15px | 12-14px | 700-900 | 1.2 | Grey or blue/yellow chip | Usually title case; do not force uppercase unless screenshot does | `.t-section-eyebrow` |
| sectionTitle | Major H2 headings | `Our Environment`, `Our Community`, `Why Madhav Udyog` | 36-52px | 32-42px | 24-32px | 900 | 1.02-1.1 | Madhav blue | Title case or approved line breaks | `.t-section-title` |
| sectionSubtitle | Supporting title inside section intro | CSR `Education - Our Primary Focus`, About card headings | 20-24px | 18-22px | 16-20px | 800-900 | 1.1-1.25 | Madhav blue | Sentence/title case | `.t-section-subtitle` |
| bodyLarge | Large body/proof paragraphs | About overview, About growth, CSR Why This Matters | 19-22px | 17-19px | 15-17px | 600-700 | 1.25-1.5 | `#252525` / `#34404b` | Sentence case | `.t-body-large` |
| bodyRegular | Default paragraph body | About body, CSR intro copy | 15-17px | 14-16px | 13-15px | 500-700 | 1.4-1.6 | Dark grey | Sentence case | `.t-body-regular` |
| bodySmall | Dense explanatory text | CSR card text, About value card body | 13-14.5px | 13-14px | 12.5-13.5px | 500-600 | 1.4-1.55 | Dark grey | Sentence case | `.t-body-small` |
| cardTitle | Card heading text | Home What We Do, About values, CSR cards | 17-27px | 16-22px | 16-20px | 900 | 1.0-1.2 | Madhav blue or CSR green where needed | Preserve approved line breaks | `.t-card-title` |
| cardBody | Card description text | Home Why, CSR environment/community | 13-17px | 13-15px | 12.5-14px | 500-700 | 1.35-1.55 | Dark grey/black | Sentence case | `.t-card-body` |
| statNumber | Numeric stat value | Home `20+`, `500+` | 43-52px | 40-48px | 36-44px | 900 | 0.95-1.0 | Madhav blue | Preserve numeric symbol | `.t-stat-number` |
| statLabel | Stat label | `Years in Operation`, `Skilled Manpower` | 26-31px | 22-28px | 20-24px | 500-700 | 1.05 | Near-black | Title case | `.t-stat-label` |
| testimonialBody | Testimonial quote body | Home lower reference crop if implemented later | 16-18px | 15-17px | 14-16px | 500-600 | 1.5-1.65 | Dark grey | Do not invent missing testimonials | `.t-testimonial-body` |
| testimonialName | Testimonial person/company name | Future testimonial card | 16-18px | 15-17px | 14-16px | 800-900 | 1.2 | Madhav blue | Approved name casing | `.t-testimonial-name` |
| testimonialRole | Testimonial role/company label | Future testimonial card | 12-14px | 12-13px | 11-12px | 600-700 | 1.3 | Muted grey | Title case if approved | `.t-testimonial-role` |
| footerTitle | Footer column title if introduced | Footer columns; currently mostly links | 13-15px | 13-15px | 13-14px | 800-900 | 1.2 | Navy/blue | Title case | `.t-footer-title` |
| footerBody | Footer description/copyright | Home/About/CSR footer copy | 11-13px | 11-13px | 11-12px | 400-600 | 1.7-1.8 | Steel grey | Sentence case | `.t-footer-body` |
| footerLink | Footer nav links | Footer link lists | 12-14px | 12-13px | 11-12px | 700-800 | 1.2 | Steel grey | Preserve label casing | `.t-footer-link` |
| footerContact | Phone/email/social footer labels | Footer contact/socials | 12-14px | 12-13px | 11-12px | 700-800 | 1.2-1.4 | Steel grey | Preserve exact data | `.t-footer-contact` |
| captionLabel | Placeholder, logo strip, certificate labels | CSR placeholders, Home client logos | 11-13px | 11-12px | 10-12px | 800-900 | 1.2 | Blue or muted grey | Uppercase only for placeholders/cert labels that appear uppercase | `.t-caption-label` |

## 3. Heading Hierarchy

| Level | Use | Recommended category | Notes |
| --- | --- | --- | --- |
| Hero H1 | First-screen marketing statement | `heroTitle` | Largest and most forceful; can be white on image or blue on light background. |
| Page H1 | Page-specific title | `pageTitle` | About and CSR page title treatment should share rhythm but may differ by background. |
| Section H2 | Major content bands | `sectionTitle` | Use Madhav blue, heavy weight, tight line-height, yellow underline/accent. |
| Card H3 | Repeated card headings | `cardTitle` | Use consistent weight/line-height; allow green CSR environment exception only if retained intentionally. |
| Small labels | Eyebrows, chips, footer labels | `sectionEyebrow`, `captionLabel`, `footerTitle` | Keep compact, high weight, no negative letter spacing. |
| Stats | Numeric proof points | `statNumber`, `statLabel` | Numbers should be visually dominant; labels may be stacked and compact. |

## 4. Button Typography

| Button type | Example | Size | Weight | Line height | Color | Casing |
| --- | --- | --- | --- | --- | --- | --- |
| Yellow CTA button | Home `Explore Our Products`, `Get in Touch` | 12-13px desktop, 11-12px mobile | 800-900 | 1.1 | Navy text on yellow | Preserve approved title case |
| Compact hero button | Smaller responsive Home hero buttons | 11-12px | 800-900 | 1.1 | Navy or white by variant | Preserve label |
| Nav links | Shared `SiteHeader` links | 12-13px desktop, 14px mobile menu | 700 | 1.2 | `#15202b`/industrial hover | Preserve label |
| Footer/social button | LinkedIn/YouTube/Twitter/Instagram pills | 11-12px | 700-800 | 1.2 | Steel grey/navy | Preserve label |

## 5. Card Typography

| Card group | Title category | Body category | Notes |
| --- | --- | --- | --- |
| What We Do cards | `cardTitle` at 24-27px desktop | `cardBody` at 15-16px | Current titles are large and tight; body is compact. |
| Why Madhav cards | `cardTitle` at 24-25px | `cardBody` at 16-17px | Body is more spacious than What We Do. |
| About value cards | `cardTitle` at 16-17px | `bodySmall` at 13-14px | Six-up desktop grid needs compact, readable text. |
| CSR environment cards | `cardTitle` at 17-18px | `bodySmall` at 13-14px | Green/blue category exception should be documented if kept. |
| CSR community/governance cards | `cardTitle` at 20-21px | `bodySmall`/`bodyRegular` | Dense cards need stable line height and no forced uppercase. |
| Testimonial/profile cards | `testimonialName`, `testimonialRole`, `testimonialBody` | TBD | Do not invent testimonial body copy. Management profile names map to `testimonialName`-like treatment. |

## 6. Footer Typography

| Footer element | Category | Recommended size | Weight | Color |
| --- | --- | --- | --- | --- |
| Logo alt text visual | Not text token | Asset-based | N/A | N/A |
| Footer description | `footerBody` | 12-13px desktop, 11-12px mobile | 400-600 | `#64707a` / `#5e6871` |
| Footer link lists | `footerLink` | 12-13px desktop, 11-12px mobile | 700-800 | `#485764` / `#5e6871` |
| Phone/email | `footerContact` | 12-13px desktop, 11-12px mobile | 700-800 | `#485764` / `#5e6871` |
| Social pills | `footerContact` or `captionLabel` | 11-12px | 700-800 | Steel/navy |
| Copyright | `footerBody` small | 11px | 400-500 | `#7b8790` |
