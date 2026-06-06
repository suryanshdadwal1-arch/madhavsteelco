# Text Category Map

Date: 2026-06-06

Status: documentation only. Do not apply yet.

| Page | Section | Visible text example | Assigned text category | Current code class if identifiable | Recommended class/token | Mismatch notes |
| --- | --- | --- | --- | --- | --- | --- |
| Home | Header nav | `About us`, `CSR`, `People` | `navLabel` | `SiteHeader` Tailwind `text-xs font-bold` | `.t-nav-label` | Header is shared; body font still Arial. |
| Home | Hero | `EXCELLENCE IN EVERY TOWER...` | `heroTitle` | `.home-hero__copy h1` | `.t-hero-title` | Current desktop max is 40px, visually heavy; screenshot-like but could use system token. |
| Home | Hero body | `India's premier end-to-end...` | `heroBody` | `.home-hero__copy p` | `.t-hero-body` | Weight 700 is stronger than standard body; keep for hero only. |
| Home | Hero CTA | `Explore Our Products` | `heroButton` | `Button` component/Tailwind | `.t-hero-button` | Button typography lives outside page CSS. |
| Home | Stat card | `20+` | `statNumber` | `.home-stat-card__value` | `.t-stat-number` | Good category candidate. |
| Home | Stat card | `Years in Operation` | `statLabel` | `.home-stat-card__label` | `.t-stat-label` | Current label is large and light-ish; should be standardized with `500+` card. |
| Home | About intro | `About us` | `sectionEyebrow` | `.home-eyebrow` | `.t-section-eyebrow` | Current 17px grey; About hero eyebrow is very different chip style. |
| Home | About | `Integrated capabilities that power stronger infrastructure` | `sectionTitle` | `.home-about__copy h2` | `.t-section-title` | Good match to blue heavy section title. |
| Home | About body | `At Madhav Udyog, we bring...` | `bodyRegular` | `.home-about__copy > p:last-child` | `.t-body-regular` | Current line-height is tight at 1.25. |
| Home | What We Do | `What We Do` | `sectionEyebrow` | `.home-section-heading p` | `.t-section-eyebrow` | Same selector as other centered labels. |
| Home | What We Do | `Integrated Strength End-to-End Excellence` | `sectionTitle` | `.home-section-heading h2` | `.t-section-title` | Uses same class as many section titles. |
| Home | What We Do cards | `Steel Manufacturing` | `cardTitle` | `.home-capability-card h3` | `.t-card-title` | Current 27px may be too large for long titles on mobile. |
| Home | What We Do cards | `In-house rolling mill...` | `cardBody` | `.home-capability-card p` | `.t-card-body` | Compact body text. |
| Home | Client logo strip | `PGCIL` | `captionLabel` | `.home-client-logo` | `.t-caption-label` | Placeholder logo labels should remain clearly documented. |
| Home | Sectors | `Power Transmission & Distribution` | `cardTitle` | `.home-sector-card h3` | `.t-card-title` | Should align with card-title scale but may need smaller variant. |
| Home | EPC | `Entering EPC Engineering...` | `sectionTitle` | `.home-epc__copy h2` | `.t-section-title` | Good section-title match. |
| Home | EPC body | `Madhav Udyog is transitioning...` | `bodyRegular` | `.home-epc__copy p` | `.t-body-regular` | Current weight 700, line-height 1.25. |
| Home | Why Madhav | `Why Madhav Udyog` | `sectionTitle` | `.home-section-heading h2` | `.t-section-title` | Shared heading class. |
| Home | Why cards | `North India's Most Integrated Plant` | `cardTitle` | `.home-why-card h3` | `.t-card-title` | Larger card title variant. |
| Home | Why cards | `Raw billet to galvanized tower...` | `cardBody` | `.home-why-card p` | `.t-card-body` | More readable body line-height than What We Do. |
| Home | Footer copy | `Delivering integrated engineering...` | `footerBody` | `HomeFooter` Tailwind `leading-8 text-steel` | `.t-footer-body` | Tailwind classes differ from About/CSR footer CSS. |
| Home | Footer links | `About Us`, `Projects` | `footerLink` | `HomeFooter` Tailwind `text-sm text-steel` | `.t-footer-link` | Home footer link size differs from About/CSR 12px CSS. |
| About | Header nav | `About us`, `CSR`, `People` | `navLabel` | `SiteHeader` Tailwind `text-xs font-bold` | `.t-nav-label` | Shared header is consistent with Home/CSR. |
| About | Hero eyebrow | `Since 2001` | `sectionEyebrow` | `.about-hero__copy p` | `.t-section-eyebrow` | Chip style should remain page-specific if matching screenshot. |
| About | Hero | `BUILDING THE BACKBONE OF INDIA'S GROWTH` | `pageTitle` | `.about-hero__copy h1` | `.t-page-title` | About H1 uses 50px desktop, 29px mobile. |
| About | Overview | `Where Steel, Scale and Structure Come Together` | `sectionTitle` | `.about-overview__copy h2` | `.t-section-title` | Shared with growth/vision/profile selector. |
| About | Overview body | `Madhav Udyog Pvt. Ltd. is one...` | `bodyLarge` | `.about-overview__copy p` | `.t-body-large` | Current 20px with tight 1.18 line-height. |
| About | Growth | `Our Growth Journey` | `sectionTitle` | `.about-growth__content h2` | `.t-section-title` | Centered section title. |
| About | Growth body | `Madhav Udyog Pvt. Ltd. was established...` | `bodyRegular`/`bodyLarge` | `.about-growth__content p` | `.t-body-regular` | Current 19px, could be bodyLarge. |
| About | Vision card | `Our Vision` | `sectionSubtitle` | `.about-vision-card h2` | `.t-section-subtitle` | Uses same selector scale as H2, may be oversized in compact card. |
| About | Vision quote | `Giving back to the society...` | `bodyLarge` | `.about-vision-card blockquote` | `.t-body-large` | Quote-style body, not a normal paragraph. |
| About | Mission card | `Our Mission` | `sectionSubtitle` | `.about-mission-card h2` | `.t-section-subtitle` | White-on-blue card heading. |
| About | Mission bullets | `To manufacture world-class...` | `bodyRegular` | `.about-mission-card li` | `.t-body-regular` | Current 19px/800 is very heavy. |
| About | Values | `Our Values` | `sectionTitle` | `.about-section-title h2` | `.t-section-title` | Current local override 32px. |
| About | Value card | `NATION` | `cardTitle` | `.about-value-card h3` | `.t-card-title` | Uppercase visible labels should remain. |
| About | Value body | `We are devoted to the nation...` | `bodySmall` | `.about-value-card p` | `.t-body-small` | Dense six-column cards need compact body. |
| About | Management | `Management` | `sectionTitle` | `.about-section-title h2` | `.t-section-title` | Same as values. |
| About | Profile name | `Munish Goyal` | `testimonialName` | `.about-profile-card h3` | `.t-testimonial-name` | Profile typography maps to testimonial-name style. |
| About | Profile role | `MANAGING DIRECTOR` | `testimonialRole` | `.about-profile-card p` | `.t-testimonial-role` | Current 17px/900; role is visually very bold. |
| About | Footer copy | `Delivering integrated engineering...` | `footerBody` | `.about-footer__copy` | `.t-footer-body` | About and CSR footer CSS are similar. |
| About | Footer links | `About Us`, `EPC Turnkey` | `footerLink` | `.about-footer__links a` | `.t-footer-link` | 12px/700. |
| About | Footer contact | Phone/email/socials | `footerContact` | `.about-footer__contact p/a` | `.t-footer-contact` | Phone/email are paragraphs, socials are links. |
| CSR | Header nav | `CSR`, `People` | `navLabel` | `SiteHeader` Tailwind `text-xs font-bold` | `.t-nav-label` | Shared header. |
| CSR | Hero | `Giving Back to the Society That Builds With Us` | `pageTitle` | `.csr-hero__copy h1` | `.t-page-title` | CSR H1 is blue on light background, not white overlay. |
| CSR | Hero body | `At Madhav Udyog, corporate social responsibility...` | `heroBody`/`bodyRegular` | `.csr-hero__copy p` | `.t-hero-body` | Longer than typical hero body; weight 700. |
| CSR | Environment | `Our Environment` | `sectionTitle` | `.csr-section-title h2` | `.t-section-title` | Current desktop can reach 52px, larger than Home/About. |
| CSR | Environment card | `Solar Energy` | `cardTitle` | `.csr-environment-card h3` | `.t-card-title` | Green exception. |
| CSR | Environment body | `Madhav Udyog has invested...` | `bodySmall` | `.csr-environment-card p` | `.t-body-small` | Very dense, centered text. |
| CSR | Community | `Our Community` | `sectionTitle` | `.csr-section-title h2` | `.t-section-title` | Same CSR section title class. |
| CSR | Community subtitle | `Education - Our Primary Focus` | `sectionSubtitle` | `.csr-focus h3` | `.t-section-subtitle` | Uses card-title selector group currently. |
| CSR | Community body | `Education is the cornerstone...` | `bodyRegular` | `.csr-focus p` | `.t-body-regular` | Current 15px/600. |
| CSR | Community cards | `Primary Education` | `cardTitle` | `.csr-community-card h3` | `.t-card-title` | Good card title candidate. |
| CSR | Community card body | `We support primary schooling...` | `bodySmall` | `.csr-community-card p` | `.t-body-small` | Dense long copy; line-height important. |
| CSR | Governance | `Our Governance` | `sectionTitle` | `.csr-section-title h2` | `.t-section-title` | Pale blue section. |
| CSR | Governance item | `Ethics and Integrity` | `sectionSubtitle` | `.csr-governance-item h3` | `.t-section-subtitle` | Same grouped selector as partner rows. |
| CSR | Certifications title | `Certifications` | `sectionSubtitle` | `.csr-certifications h2` | `.t-section-subtitle` | Currently 30px, smaller than major H2. |
| CSR | Certificate labels | `ISO 9001:2015` | `captionLabel` | `.csr-certificate-card span` | `.t-caption-label` | Text-only placeholders; do not fake certificate art. |
| CSR | Partners | `Our Approach and Partners` | `sectionTitle` | `.csr-section-title h2` | `.t-section-title` | Same title style. |
| CSR | Partner mark | `AOL`, `SDKS` | `captionLabel` | `.csr-partner-mark` | `.t-caption-label` | Placeholder-like logo text marks. |
| CSR | Partner title | `Art of Living Foundation` | `sectionSubtitle` | `.csr-partner-row h3` | `.t-section-subtitle` | Row titles. |
| CSR | Partner body | `Our partnership with the Art of Living...` | `bodySmall`/`bodyRegular` | `.csr-partner-row p` | `.t-body-regular` | Current 14.5px. |
| CSR | Why This Matters | `Why This Matters to Us` | `sectionTitle` | `.csr-section-title h2` | `.t-section-title` | Final H2. |
| CSR | Why body | `A community with access to education...` | `bodyLarge` | `.csr-matters__row p` | `.t-body-large` | Current 18-22px/700. |
| CSR | Footer copy | `Delivering integrated engineering...` | `footerBody` | `.csr-footer__copy` | `.t-footer-body` | Similar to About footer. |
| CSR | Footer links | `Quality & Certifications` | `footerLink` | `.csr-footer__links a` | `.t-footer-link` | 12px/800, bolder than About. |
| CSR | Footer contact | `+91 79 2687 0000` | `footerContact` | `.csr-footer__contact a` | `.t-footer-contact` | Clickable contact links. |
