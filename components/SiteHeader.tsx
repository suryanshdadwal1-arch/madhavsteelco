"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const navItems = [
  { label: "About us", href: "/about-us" },
  { label: "Products & Capabilities", href: "/#what-we-do" },
  { label: "Manufacturing & Quality", href: "/#manufacturing" },
  { label: "EPC", href: "/#epc" },
  { label: "CSR", href: "/csr" },
  { label: "People", href: "/people" },
  { label: "Contact us", href: "#contact" },
] as const;

export function SiteHeader({
  logoSrc = "/assets/home/madhav-logo.png",
  logoClassName = "h-9 w-auto",
}: {
  logoSrc?: string;
  logoClassName?: string;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || open;

  return (
    <header
      className={`sticky inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid ? "border-b border-navy/10 bg-white/95 py-3 shadow-sm backdrop-blur" : "bg-white py-4"
      }`}
    >
      <div className="container-x flex items-center justify-between gap-5">
        <Link href="/" className="flex items-center gap-3" aria-label="MADHAV home">
          <img src={logoSrc} alt="MADHAV" className={logoClassName} />
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary navigation">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="t-nav-label transition hover:text-industrial"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          className="grid h-11 w-11 place-items-center border border-navy/15 text-navy lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle navigation"
        >
          <span className="text-xl">{open ? "x" : "="}</span>
        </button>
      </div>

      {open ? (
        <div className="container-x mt-4 border-t border-navy/10 bg-white pb-4 pt-4 lg:hidden">
          <nav className="grid gap-3" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <Link
              key={item.label}
              href={item.href}
                className="t-nav-label py-2 text-navy"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
