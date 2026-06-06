import Link from "next/link";
import { navItems } from "@/lib/content";
import { TowerPatternBackground } from "./TowerPatternBackground";

export function Footer() {
  return (
    <footer className="relative overflow-hidden industrial-surface text-white">
      <TowerPatternBackground tone="dark" opacity={0.06} />
      <div className="container-x relative z-10 grid gap-10 py-14 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid h-12 w-12 place-items-center bg-white font-black text-navy">M</span>
            <div>
              <p className="text-xl font-black">Madhav Steelco</p>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-white/60">Infrastructure manufacturing</p>
            </div>
          </div>
          <p className="mt-6 max-w-md leading-8 text-white/70">
            Building dependable steel structures, fabrication systems, and responsible manufacturing practices for India&apos;s infrastructure growth.
          </p>
        </div>
        <div>
          <h3 className="mb-5 text-sm font-bold uppercase tracking-[0.18em] text-accent">Navigation</h3>
          <div className="grid gap-3">
            {navItems.slice(0, 6).map((item) => (
              <Link key={item.label} href={item.href} className="text-sm text-white/75 transition hover:text-white">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h3 className="mb-5 text-sm font-bold uppercase tracking-[0.18em] text-accent">Contact</h3>
          <div className="space-y-3 text-sm leading-7 text-white/75">
            <p>Manufacturing office placeholder, North India</p>
            <p>Phone: +91 00000 00000</p>
            <p>Email: info@madhavsteelco.com</p>
            <p>Social: LinkedIn / YouTube placeholders</p>
          </div>
        </div>
      </div>
      <div className="relative z-10 border-t border-white/10 py-5">
        <div className="container-x flex flex-col gap-2 text-xs text-white/55 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Madhav Steelco. All rights reserved.</p>
          <p>Production-style reference build. Images are marked placeholders where assets are unavailable.</p>
        </div>
      </div>
    </footer>
  );
}
