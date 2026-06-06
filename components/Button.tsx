import Link from "next/link";
import type { ReactNode } from "react";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "light";
};

export function Button({ href, children, variant = "primary" }: ButtonProps) {
  const styles = {
    primary: "bg-accent text-navy hover:bg-white",
    secondary: "border border-white/40 text-white hover:border-accent hover:text-accent",
    light: "border border-navy/15 bg-white text-navy hover:border-accent hover:shadow-premium",
  };

  return (
    <Link
      href={href}
      className={`group t-hero-button inline-flex items-center justify-center gap-2 rounded-sm px-5 py-3 transition ${styles[variant]}`}
    >
      <span>{children}</span>
      <span className="transition-transform group-hover:translate-x-1" aria-hidden>
        -&gt;
      </span>
    </Link>
  );
}
