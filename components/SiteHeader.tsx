"use client";

import Link from "next/link";
import type { MouseEvent } from "react";
import { useEffect, useState } from "react";

const navItems = [
  { label: "About us", href: "#", disabled: true },
  { label: "Products & Capabilities", href: "/#what-we-do", disabled: false },
  { label: "Manufacturing & Quality", href: "/#manufacturing", disabled: false },
  { label: "EPC", href: "/#epc", disabled: false },
  { label: "CSR", href: "#", disabled: true },
  { label: "People", href: "#", disabled: true },
  { label: "Contact us", href: "#contact", disabled: false },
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
  const stopDisabledNav = (event: MouseEvent<HTMLAnchorElement>, disabled?: boolean) => {
    if (disabled) {
      event.preventDefault();
    }
  };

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
              className={`t-nav-label transition hover:text-industrial ${
                item.label === "About us" ? "nav-disabled-about" : ""
              }`}
              onClick={(event) => stopDisabledNav(event, item.disabled)}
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
                className={`t-nav-label py-2 text-navy ${item.label === "About us" ? "nav-disabled-about" : ""}`}
                onClick={(event) => {
                  stopDisabledNav(event, item.disabled);
                  if (!item.disabled) {
                    setOpen(false);
                  }
                }}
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
