import Link from "next/link";
import { aboutContent } from "@/data/aboutContent";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SharedFooter } from "@/components/SharedFooter";
import { SiteHeader } from "@/components/SiteHeader";

const aboutAssets = {
  logo: "/assets/about/madhav-logo.png",
  hero: "/assets/about/hero-tower.png",
  factory: "/assets/about/factory-aerial.png",
  plant: "/assets/about/industrial-plant.png",
  power: "/assets/about/power-lines.png",
  powerClean: "/assets/about/power-lines-clean.png",
};

function AboutIcon({ type }: { type: string }) {
  return (
    <span className={`about-icon about-icon--${type}`} aria-hidden>
      <span />
    </span>
  );
}

function AboutTowerMotif() {
  return (
    <div className="about-tower-motif" aria-hidden>
      <span />
      <span />
      <span />
    </div>
  );
}

function PersonSilhouette() {
  return (
    <div className="about-person-placeholder" aria-hidden>
      <span />
    </div>
  );
}

function AboutFooter() {
  return <SharedFooter logoSrc={aboutAssets.logo} backgroundSrc={aboutAssets.power} />;
}

export default function AboutUs() {
  return (
    <>
      <SiteHeader logoSrc={aboutAssets.logo} />
      <main className="about-match">
        <section className="about-hero">
          <img src={aboutAssets.hero} alt="" aria-hidden />
          <div className="about-hero__overlay" />
          <ScrollReveal className="about-hero__copy">
            <p>{aboutContent.hero.eyebrow}</p>
            <h1>
              {aboutContent.hero.headline.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </h1>
            <span aria-hidden />
          </ScrollReveal>
        </section>

        <section className="about-overview">
          <AboutTowerMotif />
          <div className="about-overview__inner">
            <ScrollReveal className="about-overview__media">
              <img src={aboutAssets.factory} alt="" aria-hidden />
            </ScrollReveal>
            <ScrollReveal className="about-overview__copy">
              <h2>
                {aboutContent.companyOverview.heading.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </h2>
              {aboutContent.companyOverview.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </ScrollReveal>
          </div>
        </section>

        <section className="about-growth">
          <img src={aboutAssets.powerClean} alt="" aria-hidden />
          <div className="about-growth__wash" />
          <ScrollReveal className="about-growth__content">
            <AboutIcon type="growth" />
            <h2>{aboutContent.growthJourney.heading}</h2>
            {aboutContent.growthJourney.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </ScrollReveal>
        </section>

        <section className="about-purpose">
          <ScrollReveal className="about-vision-card">
            <img src={aboutAssets.plant} alt="" aria-hidden />
            <AboutIcon type="vision" />
            <div>
              <h2>{aboutContent.vision.heading}</h2>
              <blockquote>{aboutContent.vision.quote}</blockquote>
            </div>
          </ScrollReveal>

          <ScrollReveal className="about-mission-card">
            <div>
              <h2>{aboutContent.mission.heading}</h2>
              <ul>
                {aboutContent.mission.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
            <div className="about-mission-card__media">
              <img src={aboutAssets.hero} alt="" aria-hidden />
              <AboutIcon type="mission" />
            </div>
          </ScrollReveal>
        </section>

        <section className="about-values">
          <div className="about-section-title">
            <h2>{aboutContent.values.heading}</h2>
            <span aria-hidden />
          </div>
          <div className="about-values__grid">
            {aboutContent.values.cards.map((value) => (
              <ScrollReveal key={value.title} className="about-value-card">
                <AboutIcon type={value.title.toLowerCase()} />
                <h3>{value.title}</h3>
                <p>{value.body}</p>
                <span aria-hidden />
              </ScrollReveal>
            ))}
          </div>
        </section>

        <section id="management" className="about-management">
          <div className="about-section-title">
            <h2>{aboutContent.management.heading}</h2>
          </div>
          <div className="about-management__list">
            {aboutContent.management.profiles.map((person) => (
              <ScrollReveal key={person.name} className="about-profile-card">
                <div className="about-profile-card__visual">
                  <PersonSilhouette />
                </div>
                <div className="about-profile-card__copy">
                  <h3>{person.name}</h3>
                  <p>{person.role}</p>
                  <span aria-hidden />
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>
      </main>
      <AboutFooter />
    </>
  );
}
