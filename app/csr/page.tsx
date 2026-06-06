import Link from "next/link";
import { SharedFooter } from "@/components/SharedFooter";
import { SiteHeader } from "@/components/SiteHeader";

const environmentCards = [
  {
    title: "Energy and Process Efficiency",
    body: "Our galvanizing line operates with auto-controlled temperature-fired furnaces, optimising energy consumption while ensuring consistent coating quality. Process efficiency improvements are an ongoing priority across all production areas.",
    icon: "furnace",
  },
  {
    title: "Solar Energy",
    body: "Madhav Udyog has invested in on-site solar power generation at our manufacturing facility in Mandi Gobindgarh. With an installed capacity of [PLACEHOLDER - insert kW or MW], our solar installation reduces our dependence on grid power and lowers the carbon footprint of our manufacturing operations.",
    icon: "solar",
  },
  {
    title: "Green Steel",
    body: "Madhav Udyog is currently in the process of obtaining Green Steel certification, a formal recognition of our commitment to environmentally responsible steel manufacturing. This certification, once awarded, will further strengthen our position as a manufacturer that meets the environmental procurement standards of our clients and contributes to a more sustainable steel industry.",
    icon: "leaf",
  },
  {
    title: "Responsible Sourcing",
    body: "Raw materials are sourced from SAIL, the Steel Authority of India Limited, ensuring traceable, quality-assured inputs from a responsible domestic supplier, reducing our dependence on imports and supporting the Indian steel ecosystem.",
    icon: "shield",
  },
  {
    title: "Water Conservation",
    body: "Water is a shared resource and a shared responsibility. Madhav Udyog has taken concrete steps towards water conservation in the communities around our operations. We have supported the development of a pond in a local village, a direct intervention that supports groundwater recharge, agricultural activity, and community water access. This work is carried out through direct company initiative, in partnership with the Art of Living Foundation, and through our association with Sanatan Dharam Kumar Sabha.",
    icon: "water",
  },
];

const communityCards = [
  {
    title: "Primary Education",
    body: "We support primary schooling through two channels. Through our partnership with Sanatan Dharam Kumar Sabha (SDKS), we are actively involved in the development of school infrastructure and educational programmes for young children in the region. This includes support for ARKS and the development of a new school currently underway. We also work with the Art of Living Foundation to bring structured early childhood programmes into schools. These include Medha Yoga, a programme designed to enhance focus, memory, and emotional balance in young children, and other programmes that bring a holistic dimension to primary education.",
  },
  {
    title: "Secondary Education",
    body: "At the secondary level, our commitment extends to ensuring that financial constraints do not prevent a deserving student from pursuing higher education. We support meritorious students from underserved backgrounds by sponsoring their college education, covering fees and related costs so that talent is never lost to circumstance.",
  },
  {
    title: "Skill Development",
    body: "Beyond formal education, we recognise that practical skills are what translate opportunity into livelihood. Through our partnership with the Art of Living Foundation, we support the Youth Leadership Training Programme, a programme that builds confidence, leadership, and life skills in young people who would otherwise not have access to such development. We sponsor participation for individuals who cannot afford the programme themselves.",
  },
  {
    title: "Workforce Well-Being",
    body: "Our 500 plus member workforce is our most important asset. We invest in skills training, safety protocols, and a working environment that upholds the dignity and well-being of every employee on site.",
  },
];

const certifications = ["ISO 9001:2015", "BIS CERTIFICATE LICENCE", "Great Place To Work. Certified", "GREEN STEEL"];

const partners = [
  {
    name: "Direct Company Initiative",
    body: "Where we have the capability and resources to act directly, we do. This includes infrastructure support, financial sponsorship of individuals, and project funding for community assets",
    mark: "MADHAV",
  },
  {
    name: "Art of Living Foundation",
    body: "Our partnership with the Art of Living Foundation spans education, skill development, and water conservation, bringing structured and proven programmes to communities in our region.",
    mark: "AOL",
  },
  {
    name: "Sanatan Dharam Kumar Sabha",
    body: "Our partnership with SDKS is long-standing and deep-rooted in the community. Through ARKS and the development of a new school, we are contributing to an institution that serves the educational needs of the region across generations.",
    mark: "SDKS",
  },
];

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="csr-section-title">
      <h2>{children}</h2>
      <span />
    </div>
  );
}

function CsrIcon({ variant = "leaf" }: { variant?: string }) {
  return (
    <span className={`csr-icon csr-icon--${variant}`} aria-hidden="true">
      <span />
    </span>
  );
}

function Placeholder({ label, className = "" }: { label: string; className?: string }) {
  return (
    <div className={`csr-placeholder ${className}`} role="img" aria-label={label}>
      <span>{label}</span>
    </div>
  );
}

export default function CSRPage() {
  return (
    <>
      <SiteHeader />
      <main className="csr-page">
        <section className="csr-hero">
          <div className="csr-hero__wash" />
          <div className="csr-hero__inner">
            <div className="csr-hero__copy">
              <h1>Giving Back to the Society That Builds With Us</h1>
              <span />
              <p>
                At Madhav Udyog, corporate social responsibility is not a compliance exercise. It is an extension of the
                founding belief that a company should give back to the society it operates in by creating wealth, new
                opportunities, and world-class people. Our CSR work is concentrated where we believe the impact is deepest
                and most lasting - education, skill development, and natural resource conservation. These are not peripheral
                activities. They are a reflection of who we are.
              </p>
            </div>
            <Placeholder label="CSR hero image pending" className="csr-hero__image" />
          </div>
        </section>

        <section className="csr-environment">
          <div className="csr-section-shell">
            <SectionTitle>Our Environment</SectionTitle>
            <div className="csr-environment__grid">
              {environmentCards.map((card) => (
                <article className="csr-environment-card" key={card.title}>
                  <CsrIcon variant={card.icon} />
                  <h3>{card.title}</h3>
                  <p>{card.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="csr-community">
          <div className="csr-section-shell">
            <div className="csr-community__intro">
              <div>
                <SectionTitle>Our Community</SectionTitle>
                <div className="csr-focus">
                  <CsrIcon variant="education" />
                  <div>
                    <h3>Education - Our Primary Focus</h3>
                    <p>
                      Education is the cornerstone of our social commitment. We believe that access to a quality education
                      is the most powerful and sustainable intervention a company can make in its community. An educated
                      generation creates its own opportunities, reduces dependency, and strengthens the society around it.
                      We work across both primary and secondary education.
                    </p>
                  </div>
                </div>
              </div>
              <Placeholder label="Community visual pending" className="csr-community__visual" />
            </div>

            <div className="csr-community__body">
              <div className="csr-community__cards">
                {communityCards.map((card) => (
                  <article className="csr-community-card" key={card.title}>
                    <CsrIcon variant="education" />
                    <h3>{card.title}</h3>
                    <span />
                    <p>{card.body}</p>
                  </article>
                ))}
              </div>
              <Placeholder label="IMAGE" className="csr-community__image" />
            </div>
          </div>
        </section>

        <section className="csr-governance">
          <div className="csr-section-shell">
            <SectionTitle>Our Governance</SectionTitle>
            <div className="csr-governance__grid">
              <article className="csr-governance-item">
                <CsrIcon variant="shield" />
                <div>
                  <h3>Our Motto</h3>
                  <p>
                    We are responsible for our actions and inactions. This is not a statement on a wall. It is the standard
                    we hold ourselves to in every decision we make, every commitment we give, and every relationship we
                    build.
                  </p>
                </div>
              </article>
              <article className="csr-governance-item">
                <CsrIcon variant="balance" />
                <div>
                  <h3>Ethics and Integrity</h3>
                  <p>
                    Our decisions are governed by high standards of ethics across every function of the business. We are
                    transparent with our clients, fair to our people, and accountable to the communities we operate in.
                  </p>
                </div>
              </article>
            </div>

            <div className="csr-certifications">
              <h2>Certifications</h2>
              <p>
                Our commitment to quality and responsible operations is formally recognised through independent
                certification. The following certifications reflect the standards we hold ourselves to across quality
                management, environmental responsibility, and occupational health and safety.
              </p>
              <div className="csr-certifications__grid">
                {certifications.map((certification) => (
                  <article className="csr-certificate-card" key={certification}>
                    <span>{certification}</span>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="csr-partners">
          <div className="csr-section-shell csr-partners__inner">
            <div>
              <SectionTitle>Our Approach and Partners</SectionTitle>
              <div className="csr-partners__list">
                {partners.map((partner) => (
                  <article className="csr-partner-row" key={partner.name}>
                    <div className="csr-partner-mark">{partner.mark}</div>
                    <div>
                      <h3>{partner.name}</h3>
                      <p>{partner.body}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
            <Placeholder label="IMAGE" className="csr-partners__image" />
          </div>
        </section>

        <section className="csr-matters">
          <div className="csr-section-shell">
            <SectionTitle>Why This Matters to Us</SectionTitle>
            <div className="csr-matters__row">
              <CsrIcon variant="community" />
              <p>
                A community with access to education produces a more capable workforce. Skilled young people become
                contributors rather than dependants. Conserved water supports agricultural stability. Responsible governance
                builds institutional credibility. Each of these outcomes creates the conditions in which a business like
                ours can grow sustainably over the long term. Our commitment to responsible growth is not separate from our
                business strategy. It is part of it.
              </p>
            </div>
          </div>
        </section>
      </main>

      <SharedFooter logoSrc="/assets/home/madhav-logo.png" backgroundSrc="/assets/home/power-lines-01.png" />
    </>
  );
}
