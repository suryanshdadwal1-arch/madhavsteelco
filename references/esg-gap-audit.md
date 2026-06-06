# ESG Gap Audit

Source: `references/pdf-content-map.md`, PAGE 3 — ESG

## Header Navigation

Required content:
- Logo: MADHAV
- Home
- About us
- Products & Capabilities
- Manufacturing & Quality
- EPC
- People
- Contact us

Current website status: Incomplete

Exact missing or incorrect content:
- Logo currently renders as `Madhav` / `Steelco`, not `MADHAV`.
- Header navigation labels are present in `lib/content.ts`, but the ESG header branding does not match the approved content map.

Exact action needed:
- Update ESG header branding to show `MADHAV` exactly.
- Keep navigation labels in this order: Home, About us, Products & Capabilities, Manufacturing & Quality, EPC, People, Contact us.

Component/file likely affected:
- `app/esg/page.tsx`
- `components/Header.tsx`
- Future `data/esgContent.ts`

## Hero

Required content:
- Giving Back to the Society
- That Builds With Us

Current website status: Incorrect

Exact missing or incorrect content:
- Current title is `Giving Back to the Society That Built With Us`.
- Required title is:
  - `Giving Back to the Society`
  - `That Builds With Us`
- Current text is unapproved: `Responsible manufacturing at Madhav means caring for energy, resources, people, governance, and the communities connected to our industrial journey.`
- Current eyebrow `ESG` is not listed as required in PAGE 3.

Exact action needed:
- Replace hero title with the exact approved two-line headline.
- Remove or relocate unapproved hero text unless another approved source requires it.
- Do not use `That Built With Us`; use `That Builds With Us`.

Component/file likely affected:
- `app/esg/page.tsx`
- `components/Hero.tsx`
- Future `data/esgContent.ts`

## Intro Body

Required content:
- At Madhav Udyog, corporate social responsibility is not a compliance exercise. It is an extension of the founding belief that a company should give back to the society it operates in by creating wealth, new opportunities, and world-class people. Our CSR work is concentrated where we believe the impact is deepest and most lasting — education, skill development, and natural resource conservation. These are not peripheral activities. They are a reflection of who we are.

Current website status: Missing

Exact missing or incorrect content:
- The approved intro body is not present.
- Current page uses unapproved generic ESG summary text in the hero and section intros.

Exact action needed:
- Add the approved intro body exactly after the hero.
- Remove unapproved generic ESG summary copy.

Component/file likely affected:
- `app/esg/page.tsx`
- Future `data/esgContent.ts`

## Our Environment

Required content:
- Our Environment
- Energy and
- Process Efficiency
- Our galvanizing line operates with auto-controlled temperature-fired furnaces, optimising energy consumption while ensuring consistent coating quality. Process efficiency improvements are an ongoing priority across all production areas.
- Solar Energy
- Madhav Udyog has invested in on-site solar power generation at our manufacturing facility in Mandi Gobindgarh. With an installed capacity of [EXACT COPY NEEDED FROM PDF - unreadable] MW, renewable power is integrated into our dependence on grid power and lowers the carbon footprint of our manufacturing operations.
- Green Steel
- Madhav Udyog is currently in the process of obtaining Green Steel certification, a formal recognition of our commitment to environmentally responsible steel manufacturing. This certification, once awarded, will further strengthen our position as a manufacturer that meets the environmental procurement standards of our clients and contributes to a more sustainable steel industry.
- Responsible
- Sourcing
- Raw materials are sourced from SAIL, the Steel Authority of India Limited, ensuring traceable, quality-assured inputs from a responsible domestic supplier. Indigenous sourcing also reduces our reliance on imported steel and supports the Indian steel ecosystem.
- Water
- Conservation
- Water is a shared resource and a shared responsibility. Madhav Udyog has taken concrete steps towards water conservation in the communities around our operations. We have supported the development of a pond in a local village, a direct intervention that supports groundwater recharge, agricultural activity, and community water access. This work is carried out through direct company initiative in partnership with the Art of Living Foundation, and through our association with Sanatan Dharam Kumar Sabha.

Current website status: Incorrect

Exact missing or incorrect content:
- Current heading renders as `Our environment`, not `Our Environment`.
- Current section title is `Reducing impact through practical industrial responsibility`, which is not approved.
- Current section body is not approved.
- Current cards are generated from `esgEnvironment` and include:
  - `Energy Saving`
  - `Solar Energy`
  - `Green Steel / Responsible Production`
  - `Responsible Manufacturing`
  - `Water Conservation`
- Required labels `Energy and Process Efficiency` and `Responsible Sourcing` are missing.
- Required body copy for all five environment blocks is missing.
- Current card body copy is generated by `copyFor(title)` and is unapproved.
- Solar Energy has unreadable MW capacity in the content map; this must remain an internal TODO unless final approved visible copy exists.

Exact action needed:
- Replace the current environment section with exact approved heading and five approved blocks.
- Use `Energy and Process Efficiency`, `Solar Energy`, `Green Steel`, `Responsible Sourcing`, and `Water Conservation`.
- Add exact approved body copy for each block.
- Do not show fake MW capacity. Keep `Solar Energy MW capacity: [EXACT COPY NEEDED FROM PDF - unreadable]` as an internal TODO unless approved visible copy exists.

Component/file likely affected:
- `app/esg/page.tsx`
- `components/Cards.tsx`
- `lib/content.ts`
- Future `data/esgContent.ts`

## Our Community

Required content:
- Our Community
- Education — Our Primary Focus
- Education is the cornerstone of our social commitment. We believe that access to quality education is the most powerful and sustainable intervention a company can make in its community. An educated generation creates its own opportunities, reduces dependency, and strengthens the society around it. We work across both primary and secondary education.
- Primary Education
- We support primary schooling through two channels. Through our partnership with Sanatan Dharam Kumar Sabha (SDKS), we are actively involved in the development of school infrastructure and educational programmes for young children in the region. This includes support for ARKS and the development of a new school currently underway.
- We also work with the Art of Living Foundation to bring structured early childhood programmes into schools. These include Medha Yoga, a programme designed to enhance focus, memory, and emotional balance in young children, and other programmes that bring a holistic dimension to primary education.
- Secondary Education
- At the secondary level, our commitment extends to ensuring that financial constraints do not prevent a deserving student from pursuing higher education. We support meritorious students from underserved backgrounds by sponsoring their college education, covering fees and related costs so that talent is never lost to circumstance.
- Skill Development
- Beyond formal education, we recognise that practical skills are what translate opportunity into livelihood. Through our partnership with the Art of Living Foundation, we support the Youth Leadership Training Programme, a programme that builds confidence, leadership, and life skills in young people who would otherwise not have access to such development. We sponsor participation for individuals who cannot afford the programme themselves.
- Workforce Well-Being
- Our 500 plus member workforce is our most important asset. We invest in skills training, safety protocols, and a working environment that upholds the dignity and well-being of every employee on site.

Current website status: Incorrect

Exact missing or incorrect content:
- Current heading renders as `Our community`, not `Our Community`.
- Current section title is `Education, skill, and well-being as long-term commitments`, which is not approved.
- Current section text is unapproved.
- Current block label is `Education as Our Primary Focus`, not `Education — Our Primary Focus`.
- Current block body copy is generated by `copyFor(item)` and is unapproved.
- Approved body copy for all five community blocks is missing.
- The second approved paragraph under `Primary Education` is missing.

Exact action needed:
- Replace current community section with exact approved heading and five approved blocks.
- Use `Education — Our Primary Focus` exactly.
- Add exact approved body copy for each block.
- Include both approved paragraphs under `Primary Education`.

Component/file likely affected:
- `app/esg/page.tsx`
- `lib/content.ts`
- Future `data/esgContent.ts`

## Our Governance

Required content:
- Our Governance
- Our Motto
- We are responsible for our actions and inactions. This is not a statement on a wall. It is the standard we hold ourselves to in every decision we make, every commitment we give, and every relationship we build.
- Ethics and Integrity
- Our decisions are governed by high standards of ethics across every function of the business. We are transparent with our clients, fair to our people, and accountable to the communities we operate in.

Current website status: Incorrect

Exact missing or incorrect content:
- Current heading renders as `Our governance`, not `Our Governance`.
- Current title is `Trust is built through systems, ethics, and accountability`, which is not approved.
- Current governance labels are `Governance`, `Ethical and Inclusive`, and `Certifications`.
- Required blocks `Our Motto` and `Ethics and Integrity` are missing.
- Approved governance body copy is missing.
- Current body copy is generated by `copyFor(item)` and is unapproved.

Exact action needed:
- Replace current governance section with exact approved heading and two approved blocks.
- Add exact approved body copy for `Our Motto` and `Ethics and Integrity`.
- Remove `Governance`, `Ethical and Inclusive`, and `Certifications` from this section unless used elsewhere with approved copy.

Component/file likely affected:
- `app/esg/page.tsx`
- `lib/content.ts`
- Future `data/esgContent.ts`

## Certifications

Required content:
- Certifications
- Our commitment to quality and responsible operations is formally recognised through independent certification. The following certifications reflect the standards we hold ourselves to across quality management, environmental responsibility, and occupational health and safety.
- ISO 9001:2015
- BIS CERTIFICATE LICENCE
- CML - 9100019068
- Great Place To Work. Certified
- FEB 2024-FEB 2025
- INDIA
- GREEN STEEL

Current website status: Incorrect

Exact missing or incorrect content:
- Current heading `Certifications` exists.
- Current title is `Quality systems that support responsible manufacturing`, which is not approved.
- Current text says `Certification placeholders can be replaced with approved certificates and audit records...`; this is unapproved.
- Current items are `Quality Management`, `Safety and Compliance`, and `Customer Approvals`.
- Required certification body copy is missing.
- All required certification items are missing.

Exact action needed:
- Replace certification section body with the exact approved body copy.
- Replace placeholder cards with required items:
  - `ISO 9001:2015`
  - `BIS CERTIFICATE LICENCE`
  - `CML - 9100019068`
  - `Great Place To Work. Certified`
  - `FEB 2024-FEB 2025`
  - `INDIA`
  - `GREEN STEEL`

Component/file likely affected:
- `app/esg/page.tsx`
- Future `data/esgContent.ts`

## Our Approach and Partners

Required content:
- Our Approach and Partners
- Direct Company Initiative
- Where we have the capability and resources to act directly, we do. This includes infrastructure support, financial sponsorship of individuals, and project funding for community assets.
- Art of Living Foundation
- Our partnership with the Art of Living Foundation spans education, skill development, and water conservation, bringing structured and proven programmes to communities in our region.
- Sanatan Dharam Kumar Sabha
- Our partnership with SDKS is long-standing and deep-rooted in the community. Through ARKS and the development of a new school, we are contributing to an institution that serves the educational needs of the region across generations.

Current website status: Incorrect

Exact missing or incorrect content:
- Current heading renders as `Approach and partners`, not `Our Approach and Partners`.
- Current title is `Working directly and through trusted social partners`, which is not approved.
- Current text is unapproved.
- Current partner label `Direct Company Initiatives` is plural, not approved `Direct Company Initiative`.
- Approved body copy for all three partner blocks is missing.
- Current body copy is generated by `copyFor(partner)` and is unapproved.

Exact action needed:
- Replace section heading with `Our Approach and Partners`.
- Use exact approved partner labels.
- Add exact approved body copy for each partner block.
- Replace `Direct Company Initiatives` with `Direct Company Initiative`.

Component/file likely affected:
- `app/esg/page.tsx`
- `lib/content.ts`
- Future `data/esgContent.ts`

## Why This Matters to Us

Required content:
- Why This Matters to Us
- A community with access to education produces a more capable workforce. Skilled young people become contributors rather than dependants. Conserved water supports agricultural stability. Responsible governance builds institutional credibility. Each of these outcomes creates the conditions in which a business like ours can grow sustainably over the long term. Our commitment to responsible growth is not separate from our business strategy. It is part of it.

Current website status: Incorrect

Exact missing or incorrect content:
- Current eyebrow is `Why this matters`, not `Why This Matters to Us`.
- Current title is `Industrial progress should strengthen the society around it.`, which is not approved.
- Current body copy is unapproved.
- Full approved body copy is missing.

Exact action needed:
- Replace section heading with `Why This Matters to Us`.
- Replace all current body copy with the exact approved body copy.

Component/file likely affected:
- `app/esg/page.tsx`
- Future `data/esgContent.ts`

## Footer

Required content:
- MADHAV
- Delivering integrated engineering, fabrication, galvanizing and infrastructure solutions with quality, innovation and commitment.
- About Us
- Why Madhav Udyog
- Infrastructure
- Our Products
- Sectors We Serve
- EPC Turnkey
- Projects
- Quality & Certifications
- Support & Downloads
- Contact Us
- +91 79 2647 0000
- info@madhavudyog.com
- LinkedIn
- YouTube
- Twitter
- Instagram
- © 2026 Madhav Udyog. All Rights Reserved.

Current website status: Incorrect

Exact missing or incorrect content:
- Current footer brand is `Madhav Steelco`, not `MADHAV`.
- Current footer body copy is `Building dependable steel structures, fabrication systems, and responsible manufacturing practices for India's infrastructure growth.`
- Current footer shows only a subset of nav links via `navItems.slice(0, 6)`.
- Current contact content includes `Manufacturing office placeholder, North India`, `Phone: +91 00000 00000`, `Email: info@madhavsteelco.com`, and `Social: LinkedIn / YouTube placeholders`.
- Approved phone, email, social labels, footer link list, and copyright are missing or incorrect.

Exact action needed:
- Replace footer content with the exact approved footer content from PAGE 3.
- Use `MADHAV` branding.
- Add every approved footer link.
- Replace placeholder contact details with `+91 79 2647 0000` and `info@madhavudyog.com`.
- Add approved social labels: `LinkedIn`, `YouTube`, `Twitter`, `Instagram`.
- Replace copyright with `© 2026 Madhav Udyog. All Rights Reserved.`

Component/file likely affected:
- `app/esg/page.tsx`
- `components/Footer.tsx`
- Future `data/esgContent.ts`
