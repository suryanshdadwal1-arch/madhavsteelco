import Link from "next/link";
import { TowerPatternBackground } from "./TowerPatternBackground";

const footerLinks = [
  "About Us",
  "Why Madhav Udyog",
  "Infrastructure",
  "Our Products",
  "Sectors We Serve",
  "EPC Turnkey",
  "Projects",
  "Quality & Certifications",
  "Support & Downloads",
  "Contact Us",
] as const;

const footerSocials = ["LinkedIn", "YouTube", "Twitter", "Instagram"] as const;

function FooterIcon({ type }: { type: "phone" | "mail" | "LinkedIn" | "YouTube" | "Twitter" | "Instagram" }) {
  if (type === "phone") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden>
        <path d="M7.4 4.8 9.5 9l-2 1.3c1.2 2.5 3.1 4.5 5.6 5.6l1.4-2 4.2 2.1-.8 3.2c-.2.7-.8 1.1-1.5 1-7.4-.9-13-6.6-13.8-13.8-.1-.7.3-1.3 1-1.5l3.8-.1Z" />
      </svg>
    );
  }

  if (type === "mail") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden>
        <path d="M4 6.5h16v11H4v-11Z" />
        <path d="m5 8 7 5.2L19 8" />
      </svg>
    );
  }

  if (type === "YouTube") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden>
        <path d="M4 8.7c.2-1.4 1.1-2 2.4-2.1 3.7-.2 7.5-.2 11.2 0 1.3.1 2.2.7 2.4 2.1.3 2.2.3 4.4 0 6.6-.2 1.4-1.1 2-2.4 2.1-3.7.2-7.5.2-11.2 0-1.3-.1-2.2-.7-2.4-2.1-.3-2.2-.3-4.4 0-6.6Z" />
        <path d="m10 9.5 5 2.5-5 2.5v-5Z" className="fill-white" />
      </svg>
    );
  }

  if (type === "Instagram") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden>
        <rect x="5" y="5" width="14" height="14" rx="4" />
        <path d="M9.5 12a2.5 2.5 0 1 0 5 0 2.5 2.5 0 0 0-5 0Z" />
        <path d="M15.9 8.1h.1" />
      </svg>
    );
  }

  if (type === "Twitter") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden>
        <path d="m6 5 12 14M18 5 6 19" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden>
      <path d="M6.5 10v8M6.5 6.5v.1M11 18v-7.5M11 10.5c.9-1.2 2-1.8 3.5-1.8 2.2 0 3.5 1.4 3.5 4V18" />
    </svg>
  );
}

export function SharedFooter({ logoSrc, backgroundSrc }: { logoSrc?: string; backgroundSrc?: string }) {
  const firstColumn = footerLinks.slice(0, 5);
  const secondColumn = footerLinks.slice(5);

  return (
    <footer id="contact" className="shared-footer">
      {backgroundSrc ? <img src={backgroundSrc} alt="" aria-hidden className="shared-footer__bg" /> : null}
      <TowerPatternBackground tone="dark" opacity={0.06} />
      <div className="container-x shared-footer__wrap">
        <div className="shared-footer__panel">
          <div className="shared-footer__grid">
            <div>
              {logoSrc ? <img src={logoSrc} alt="MADHAV" className="shared-footer__logo" /> : null}
              <p className="shared-footer__copy">
                Delivering integrated engineering, fabrication, galvanizing and infrastructure solutions with quality,
                innovation and commitment.
              </p>
            </div>
            <nav className="shared-footer__links" aria-label="Footer primary">
              {firstColumn.map((link) => (
                <Link key={link} href="#">
                  {link}
                </Link>
              ))}
            </nav>
            <nav className="shared-footer__links" aria-label="Footer secondary">
              {secondColumn.map((link) => (
                <Link key={link} href="#">
                  {link}
                </Link>
              ))}
            </nav>
            <div className="shared-footer__contact">
              <a href="tel:+917926870000" className="shared-footer__contact-row">
                <span>
                  <FooterIcon type="phone" />
                </span>
                +91 79 2687 0000
              </a>
              <a href="mailto:info@madhavudyog.com" className="shared-footer__contact-row shared-footer__email">
                <span>
                  <FooterIcon type="mail" />
                </span>
                info@madhavudyog.com
              </a>
              <div className="shared-footer__socials">
                {footerSocials.map((social) => (
                  <Link key={social} href="#" className={`shared-footer__social shared-footer__social--${social.toLowerCase()}`}>
                    <FooterIcon type={social} />
                    {social}
                  </Link>
                ))}
              </div>
            </div>
          </div>
          <p className="shared-footer__copyright">
            © 2026 <span>Madhav Udyog</span>. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
