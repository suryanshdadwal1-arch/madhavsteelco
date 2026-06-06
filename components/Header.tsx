"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navItems } from "@/lib/content";
import { Button } from "./Button";

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(!isHome);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24 || !isHome);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  const solid = scrolled || open;

  return (
    <header
      className={`sticky inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid ? "border-b border-navy/10 bg-white/95 py-3 shadow-sm backdrop-blur" : "bg-navy py-4 text-white"
      }`}
    >
      <div className="container-x flex items-center justify-between gap-5">
        <Link href="/" className="flex items-center gap-3" aria-label="Madhav Steelco home">
          <span className={`grid h-11 w-11 place-items-center font-black ${solid ? "bg-navy text-white" : "bg-white text-navy"}`}>
            M
          </span>
          <span className="leading-none">
            <span className={`block text-lg font-black ${solid ? "text-navy" : "text-white"}`}>Madhav</span>
            <span className={`block text-[11px] font-bold uppercase tracking-[0.22em] ${solid ? "text-steel" : "text-white/70"}`}>
              Steelco
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`text-xs font-bold uppercase tracking-[0.12em] transition hover:text-industrial ${
                solid ? "text-navy" : "text-white"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Button href="mailto:info@madhavsteelco.com" variant={solid ? "light" : "primary"}>
            Inquiry
          </Button>
        </div>

        <button
          className={`grid h-11 w-11 place-items-center border lg:hidden ${solid ? "border-navy/15 text-navy" : "border-white/30 text-white"}`}
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle navigation"
        >
          <span className="text-xl">{open ? "x" : "="}</span>
        </button>
      </div>

      {open ? (
        <div className="container-x mt-4 border-t border-navy/10 bg-white pb-4 pt-4 lg:hidden">
          <nav className="grid gap-3">
            {navItems.map((item) => (
              <Link key={item.label} href={item.href} className="py-2 text-sm font-bold uppercase tracking-[0.1em] text-navy" onClick={() => setOpen(false)}>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
