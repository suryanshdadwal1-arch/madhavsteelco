import { homeContent } from "@/data/homeContent";
import { Button } from "@/components/Button";
import { HomeFooter } from "@/components/HomeFooter";
import { HomeHeader } from "@/components/HomeHeader";
import { ScrollReveal } from "@/components/ScrollReveal";

const homeAssets = {
  logo: "/assets/home/madhav-logo.png",
  heroLeft: "/assets/home/hero-left-bg.png",
  heroRight: "/assets/home/hero-right-bg.png",
  plant: "/assets/home/about-section-image.png",
  power: "/assets/home/sectors/power-transmission-distribution.png",
  powerClean: "/assets/home/power-lines-clean-01.png",
  footerBg: "/assets/home/power-lines-01.png",
  rail: "/assets/home/sectors/indian-railways-metro-rail.png",
  telecom: "/assets/home/sectors/telecommunications.png",
  solar: "/assets/home/sectors/solar-energy-infrastructure.png",
  road: "/assets/home/sectors/road-safety-highways.png",
  factory: "/assets/home/epc/epc-section-image.png",
  factoryAerial: "/assets/home/factory-video-poster.png",
};

const capabilityIcons = ["steel", "fabrication", "integrated"] as const;

const sectorImages = [
  homeAssets.power,
  homeAssets.rail,
  homeAssets.telecom,
  homeAssets.solar,
  homeAssets.road,
] as const;

const testimonialIcons = [
  "/assets/home-cleaned/testimonials/home-testimonial-factory-icon-clean.png",
  "/assets/home-cleaned/testimonials/home-testimonial-handshake-icon-clean.png",
  "/assets/home-cleaned/testimonials/home-testimonial-report-icon-clean.png",
] as const;

const capabilityIconImages = [
  "/assets/home-cleaned/what-we-do/home-steel-manufacturing-icon.png",
  "/assets/home-cleaned/what-we-do/home-fabrication-galvanizing-icon.png",
  "/assets/home-cleaned/review-needed/home-end-to-end-integration-icon-clean.png",
] as const;

const whyMadhavIconImages = [
  "/assets/home-cleaned/why-madhav/home-why-integrated-plant-icon-clean.png",
  "/assets/home-cleaned/why-madhav/home-why-approved-clients-icon-clean.png",
  "/assets/home-cleaned/why-madhav/home-why-trusted-decades-icon-clean.png",
] as const;

const trustedClientLogos = [
  "/assets/home/trusted-clients/client-logo-01.png",
  "/assets/home/trusted-clients/client-logo-02.png",
  "/assets/home/trusted-clients/client-logo-03.png",
  "/assets/home/trusted-clients/client-logo-04.png",
] as const;

// Placeholder testimonial copy is pending final approved client quotes.
const testimonials = [
  {
    body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    name: "Lorem Ipsum",
    role: "Designation, Company Name",
  },
  {
    body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    name: "Client Name",
    role: "Designation, Company Name",
  },
  {
    body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    name: "Lorem Ipsum",
    role: "Designation, Company Name",
  },
] as const;

function LineIcon({
  type,
  src,
}: {
  type: "steel" | "fabrication" | "integrated" | "plant" | "certificate" | "shield";
  src?: string;
}) {
  if (src) {
    return (
      <span className={`home-line-icon home-line-icon--${type} home-line-icon--image`} aria-hidden>
        <img src={src} alt="" />
      </span>
    );
  }

  return (
    <span className={`home-line-icon home-line-icon--${type}`} aria-hidden>
      <span />
    </span>
  );
}

function ProofTowerIcon() {
  return (
    <span className="home-line-icon home-line-icon--proof" aria-hidden>
      <svg viewBox="0 0 48 48" focusable="false">
        <path d="M24 6 11 42h26L24 6Z" />
        <path d="M18 22h12M15 31h18M20 16h8M24 6v36" />
        <path d="M6 18h14M28 18h14M9 14l11 4M39 14l-11 4" />
      </svg>
    </span>
  );
}

function TowerMotif({ className = "" }: { className?: string }) {
  return (
    <div className={`home-tower-motif ${className}`} aria-hidden>
      <span />
      <span />
      <span />
      <span />
    </div>
  );
}

export default function Home() {
  return (
    <>
      <HomeHeader logoSrc={homeAssets.logo} />
      <main className="home-match">
        <section className="home-hero" aria-label="Home hero">
          <div className="home-hero__split">
            <div className="home-hero__left">
              <img src={homeAssets.heroLeft} alt="" aria-hidden className="home-hero__left-img" />
              <div className="home-hero__shade" />
            </div>
            <div className="home-hero__right">
              <img src={homeAssets.heroRight} alt="" aria-hidden className="home-hero__right-img" />
            </div>
          </div>
          <div className="home-hero__divider" />
          <div className="home-hero__content">
            <ScrollReveal className="home-hero__copy">
              <h1>
                <span>{homeContent.hero.headline[0]}</span>
                <span>{homeContent.hero.headline[1]}</span>
              </h1>
              <p>{homeContent.hero.body}</p>
              <div className="home-hero__actions">
                <Button href="#what-we-do">{homeContent.hero.ctas[0]}</Button>
                <Button href="#contact" variant="primary">
                  {homeContent.hero.ctas[1]}
                </Button>
              </div>
            </ScrollReveal>
          </div>
          <div className="home-stat-card-anchor home-stat-card-anchor--years">
            <ScrollReveal className="home-stat-card home-stat-card--years">
              <ProofTowerIcon />
              <p className="home-stat-card__value">{homeContent.stats[0].value}</p>
              <p className="home-stat-card__label">{homeContent.stats[0].label}</p>
              <span className="home-stat-card__arrow" aria-hidden>
                →
              </span>
            </ScrollReveal>
          </div>
        </section>

        <section id="about" className="home-about">
          {/* Decorative About illustration hidden until clean transparent asset is available. */}
          <TowerMotif className="home-about__motif" />
          <div className="home-about__inner">
            <ScrollReveal className="home-about__media">
              <img src={homeAssets.plant} alt="" aria-hidden />
              <div className="home-stat-card home-stat-card--people">
                <p className="home-stat-card__value">{homeContent.stats[1].value}</p>
                <p className="home-stat-card__label">{homeContent.stats[1].label}</p>
                <span className="home-stat-card__rule" />
              </div>
            </ScrollReveal>
            <ScrollReveal className="home-about__copy">
              <span className="home-about__accent" aria-hidden />
              <p className="home-eyebrow">{homeContent.about.eyebrow}</p>
              <h2>{homeContent.about.heading}</h2>
              <p>{homeContent.about.body}</p>
            </ScrollReveal>
          </div>
        </section>

        <section id="what-we-do" className="home-capabilities">
          <div className="home-section-heading">
            <p>{homeContent.whatWeDo.eyebrow}</p>
            <h2>
              <span>{homeContent.whatWeDo.heading[0]}</span>
              <span>{homeContent.whatWeDo.heading[1]}</span>
            </h2>
          </div>
          <div className="home-capabilities__grid">
            {homeContent.whatWeDo.cards.map((card, index) => (
              <ScrollReveal key={card.title} className="home-capability-card">
                <LineIcon type={capabilityIcons[index]} src={capabilityIconImages[index]} />
                <span className="home-card-rule" />
                <h3>{card.title}</h3>
                <p>{card.body}</p>
              </ScrollReveal>
            ))}
          </div>
        </section>

        <section className="home-clients">
          <TowerMotif />
          <div className="home-section-heading">
            <h2>{homeContent.trustedClients.heading}</h2>
          </div>
          <div className="home-clients__logos" aria-label="Trusted clients">
            {homeContent.trustedClients.labels.map((label, index) => (
              <div key={label} className="home-client-logo" aria-label={`${label} logo placeholder`}>
                {trustedClientLogos[index] ? <img src={trustedClientLogos[index]} alt="" aria-hidden /> : label}
              </div>
            ))}
          </div>
        </section>

        <section className="home-sectors">
          <div className="home-section-heading">
            <h2>{homeContent.sectors.heading}</h2>
          </div>
          <div className="home-sectors__grid">
            {homeContent.sectors.labels.map((sector, index) => (
              <ScrollReveal key={sector} className="home-sector-card">
                <img src={sectorImages[index]} alt="" aria-hidden />
                <h3>{sector}</h3>
              </ScrollReveal>
            ))}
          </div>
        </section>

        <section id="epc" className="home-epc">
          <TowerMotif className="home-epc__motif" />
          <div className="home-epc__inner">
            <ScrollReveal className="home-epc__media">
              <img src={homeAssets.factory} alt="" aria-hidden />
            </ScrollReveal>
            <ScrollReveal className="home-epc__copy">
              <h2>
                <span>{homeContent.epc.heading[0]}</span>
                <span>{homeContent.epc.heading[1]}</span>
              </h2>
              <p>{homeContent.epc.body}</p>
            </ScrollReveal>
          </div>
        </section>

        <section id="manufacturing" className="home-video">
          <img src={homeAssets.factoryAerial} alt="" aria-hidden />
          <button aria-label={homeContent.factoryVideo.ariaLabel}>
            <span aria-hidden>▶</span>
          </button>
        </section>

        <section className="home-why">
          <div className="home-section-heading">
            <h2>{homeContent.whyMadhav.heading}</h2>
          </div>
          <div className="home-why__grid">
            {homeContent.whyMadhav.cards.map((card, index) => (
              <ScrollReveal key={card.title.join(" ")} className="home-why-card">
                <LineIcon
                  type={index === 0 ? "plant" : index === 1 ? "certificate" : "shield"}
                  src={whyMadhavIconImages[index]}
                />
                <h3>
                  <span>{card.title[0]}</span>
                  <span>{card.title[1]}</span>
                </h3>
                <p>{card.body}</p>
              </ScrollReveal>
            ))}
          </div>
        </section>

        <section className="home-testimonials" aria-label="Client testimonials">
          <div className="home-section-heading home-testimonials__heading">
            <h2>What Our Clients Say</h2>
            <div className="home-testimonials__quote-mark" aria-hidden>
              <span />
              <strong>“</strong>
              <span />
            </div>
          </div>
          <div className="home-testimonials__grid">
            {testimonials.map((testimonial, index) => (
              <ScrollReveal key={`${testimonial.name}-${index}`} className="home-testimonial-card">
                <div className="home-testimonial-card__icon" aria-hidden>
                  <img src={testimonialIcons[index]} alt="" />
                </div>
                <span className="home-testimonial-card__quote" aria-hidden>
                  “
                </span>
                <p>{testimonial.body}</p>
                <span className="home-testimonial-card__rule" />
                <h3>{testimonial.name}</h3>
                <p className="home-testimonial-card__role">{testimonial.role}</p>
              </ScrollReveal>
            ))}
          </div>
        </section>
      </main>
      <HomeFooter logoSrc={homeAssets.logo} backgroundSrc={homeAssets.footerBg} />
    </>
  );
}
