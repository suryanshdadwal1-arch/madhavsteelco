# Homepage Gap Audit

Source of truth: `references/pdf-content-map.md`, PAGE 1 — HOME.

Current implementation reviewed:

- `app/page.tsx`
- `components/Header.tsx`
- `components/Hero.tsx`
- `components/Cards.tsx`
- `components/TrustedClients.tsx`
- `components/VideoBlock.tsx`
- `components/CTASection.tsx`
- `components/Footer.tsx`
- `lib/content.ts`

## Header Navigation

- Status: Incorrect
- Exact content missing:
  - Logo must be `MADHAV`, not `Madhav Steelco`.
  - Navigation must be `About us`, `Products & Capabilities`, `Manufacturing & Quality`, `EPC`, `People`, `Contact us`.
  - Current nav includes `Home`, `ESG`, and omits `EPC`.
- Exact action needed:
  - Update navigation data and header logo text to match approved Home content map.
  - Remove Home and ESG from Home header navigation if following PDF Home exactly.
- Component that should contain it:
  - `lib/content.ts`
  - `components/Header.tsx`

## Hero

- Status: Incorrect
- Exact content missing:
  - Headline must be two visible lines: `EXCELLENCE IN EVERY TOWER` and `STRENGTH IN EVERY STRUCTURE`.
  - Current headline is title case and combined: `Excellence in Every Tower, Strength in Every Structure`.
  - Body must be: `India's premier end-to-end integrated manufacturer of transmission towers, railway structures, and structural steel trusted by the nation's largest infrastructure companies for over two decades.`
  - Current body is generic rewritten copy.
  - CTAs must be `Explore Our Products` and `Get in Touch`.
  - Current CTAs are `Explore Capabilities` and `Contact Us`.
  - Hero eyebrow `Madhav Steelco` is not in the approved Home hero map.
- Exact action needed:
  - Replace hero headline, body, and CTA labels with exact approved map text.
  - Remove or adjust non-PDF eyebrow unless explicitly approved.
- Component that should contain it:
  - `app/page.tsx`
  - `components/Hero.tsx`

## Stat Cards

- Status: Incorrect
- Exact content missing:
  - Must include only approved stats: `20+ Years in Operation` and `500+ Skilled Manpower`.
  - Current implementation uses `600+ Skilled Manpower`.
  - Current implementation invents extra stats: `3 Integrated Capabilities`, `5+ Infrastructure Sectors`, and hero proof item `Integrated Steel Platform`.
- Exact action needed:
  - Replace all `600+` instances with `500+` where Home stat content is used.
  - Remove invented proof/stat cards unless they are non-visible/internal design elements approved later.
  - Ensure `500+ Skilled Manpower` appears exactly.
- Component that should contain it:
  - `app/page.tsx`
  - `components/Hero.tsx`
  - `components/Cards.tsx`

## About / Capability Section

- Status: Incomplete / Incorrect
- Exact content missing:
  - Section label must be `About us`; current label is `Integrated capability`.
  - Body must be: `At Madhav Udyog, we bring steel manufacturing, fabrication, and galvanizing together through a fully integrated production ecosystem. Our capabilities are designed to support India’s power transmission, railway, telecom, and infrastructure sectors with consistency, scale, and accountability.`
  - Current body is rewritten generic copy.
  - Current section has invented proof bullets not in approved map.
- Exact action needed:
  - Replace label and body with exact approved map text.
  - Remove invented bullets or hold them until separately approved.
  - Use brand name `Madhav Udyog` exactly.
- Component that should contain it:
  - `app/page.tsx`
  - `components/SectionHeading.tsx`

## What We Do

- Status: Incorrect
- Exact content missing:
  - Section label must be `What We Do`.
  - Heading must be `Integrated Strength` and `End-to-End Excellence`.
  - Current heading is `Manufacturing strength, engineered for repeatable delivery`.
  - Current body intro is invented and not in approved map.
  - Card titles must be `Steel Manufacturing`, `Fabrication & Galvanizing`, `End-to-End Integration`.
  - Current card title `Fabrication Capabilities` is incorrect.
  - Current card title `Hot-Dip Galvanizing` is incorrect.
  - All current card bodies are generic and must be replaced.
- Exact action needed:
  - Replace What We Do heading and card content with exact approved map text.
  - Remove invented section intro unless approved later.
- Component that should contain it:
  - `app/page.tsx`
  - `lib/content.ts`
  - `components/Cards.tsx`

## Trusted Clients

- Status: Exists / Mostly correct
- Exact content missing:
  - Heading `Trusted by Leading Clients` exists.
  - Logo labels exist: `PGCIL`, `Indian Railways`, `PSPCL`, `HVPN`, `FICCI`.
- Exact action needed:
  - Keep labels exact.
  - Ensure no alternate labels or generic logo row text is used.
- Component that should contain it:
  - `components/TrustedClients.tsx`

## Sectors We Serve

- Status: Incorrect
- Exact content missing:
  - Heading must be `Sectors we Serve`.
  - Current section label is `Sectors we serve`, and heading is `Built for infrastructure environments where reliability matters`.
  - Sector label must be `Indian Railways & Metro Rail`; current is `Railways / Metro Rail`.
  - Sector label must be `Telecommunications`; current is `Telecommunication`.
  - Current sector cards include invented body copy.
- Exact action needed:
  - Replace section heading/label and sector labels with exact approved map text.
  - Remove invented sector card body copy unless approved later.
- Component that should contain it:
  - `app/page.tsx`
  - `lib/content.ts`
  - `components/Cards.tsx`

## EPC / Manufacturing Section

- Status: Missing
- Exact content missing:
  - `Entering EPC Engineering,`
  - `Procurement & Construction`
  - `Madhav Udyog is transitioning into end-to-end EPC project delivery for power transmission infrastructure. With two decades of manufacturing excellence and approvals from PGCIL and CORE, we are uniquely positioned to deliver complete transmission projects.`
- Exact action needed:
  - Add a dedicated EPC/manufacturing section before the factory/video section, matching the approved Home map.
  - Use exact heading line break and body copy.
- Component that should contain it:
  - New or existing section in `app/page.tsx`
  - Optional reusable component if needed

## Factory / Video Section

- Status: Incomplete
- Exact content missing:
  - PDF map says no visible section heading.
  - Current video block displays invented heading `Precision-led engineering. Manufacturing execution at infrastructure scale.`
  - Current video block displays invented body copy.
- Exact action needed:
  - Keep a video/play button over factory aerial image/placeholder.
  - Remove public invented heading/body from the video section or replace only with approved visible content.
- Component that should contain it:
  - `components/VideoBlock.tsx`
  - `app/page.tsx`

## Why Madhav

- Status: Incorrect
- Exact content missing:
  - Heading must be `Why Madhav Udyog`; current heading is `Industrial credibility built over two decades`.
  - Card 1 title must be `North India’s` / `Most Integrated Plant`; current is `North India's Manufacturing Plant`.
  - Card 1 body must be `Raw billet to galvanized tower all under one roof in Mandi Gobindgarh. No outsourcing. No compromises.`
  - Card 2 title must be `Approved by India’s` / `Most Demanding Clients`; current is `Approved by Indian Metro Manufacturing Giants`.
  - Card 2 body must be `PGCIL, CORE, SEB, BHEL top approvals that meet India’s top power and railway infrastructure.`
  - Card 3 title must be `Trusted for` / `Over Two Decades`; current title is close but not exact.
  - Card 3 body must be `Since 2001, Madhav Udyog has been a reliable supply partner to India’s largest EPC companies and government utilities.`
  - Current cards use invented generic body copy from `ValueCard`.
- Exact action needed:
  - Replace heading, card titles, and card body copy with exact approved map content.
  - Use `Madhav Udyog` exactly.
- Component that should contain it:
  - `app/page.tsx`
  - `components/Cards.tsx` or a new `WhyMadhavCard`

## Testimonials

- Status: Incorrect / Incomplete
- Exact content missing:
  - Section heading must be `What Our Clients Say`; current heading is `Dependable execution, clear coordination, trusted delivery`.
  - Labels/names must be `Lorem ipsum`, `Client Name`, `Lorem ipsum`.
  - Role/company must be `Designation, Company Name`.
  - Testimonial body copy is unreadable and must remain an internal TODO, not invented public testimonial copy.
  - Current implementation displays invented testimonial quotes and roles.
- Exact action needed:
  - Replace testimonial heading and visible labels with approved map text.
  - Remove invented quotes from public page.
  - Keep unreadable body copy as internal TODO only, or omit body text until exact copy is approved.
- Component that should contain it:
  - `app/page.tsx`
  - `components/Cards.tsx`

## Final Business CTA

- Status: Not present in approved Home content map
- Exact content missing:
  - Approved Home map does not list a standalone final business CTA section before footer.
  - Current CTA uses invented heading `Discuss your infrastructure manufacturing requirement.`
- Exact action needed:
  - Do not keep invented CTA copy unless separately approved.
  - Either remove the CTA section from Home or replace only with approved visible footer/contact content after user approval.
- Component that should contain it:
  - `app/page.tsx`
  - `components/CTASection.tsx`

## Footer

- Status: Incorrect
- Exact content missing:
  - Logo text must be `MADHAV`; current is `Madhav Steelco`.
  - Footer copy must be `Delivering integrated engineering, fabrication, galvanizing and infrastructure solutions with quality, innovation and commitment.`
  - Current copy is invented generic copy.
  - Footer links must include `Why Madhav Udyog`, `Infrastructure`, `Our Products`, `EPC Turnkey`, `Projects`, `Quality & Certifications`, `Support & Downloads`, `Contact Us`.
  - Current footer uses current nav subset and misses multiple required links.
  - Phone must be `+91 79 2647 0000`; current is placeholder `+91 00000 00000`.
  - Email must be `info@madhavudyog.com`; current is `info@madhavsteelco.com`.
  - Social labels must be `LinkedIn`, `YouTube`, `Twitter`, `Instagram`; current social text is placeholder and incomplete.
  - Copyright must be `© 2026 Madhav Udyog. All Rights Reserved.`; current uses `Madhav Steelco`.
- Exact action needed:
  - Replace full footer content with exact approved Home footer content.
  - Use brand name `Madhav Udyog` exactly in copyright.
- Component that should contain it:
  - `components/Footer.tsx`
  - `lib/content.ts` if footer links are data-driven

## Overall Home Page Readiness

- Status: Not ready for build
- Main blockers:
  - Current page contains extensive paraphrased and invented copy.
  - Brand naming is wrong in multiple places.
  - Stat value `500+ Skilled Manpower` is not implemented.
  - Required EPC section is missing.
  - Factory/video section uses invented copy where map says no visible heading.
  - Testimonials use invented public quotes despite unreadable PDF body copy.
  - Footer is largely incorrect.
- Exact action needed:
  - Complete M3 Homepage Content/Data Setup using only `references/pdf-content-map.md`.
  - Then complete M4 Homepage Build after user approval to proceed.
