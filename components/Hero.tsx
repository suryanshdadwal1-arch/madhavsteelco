"use client";

import { motion } from "framer-motion";
import { Button } from "./Button";

export function Hero({
  eyebrow,
  title,
  text,
  primaryHref,
  primaryLabel,
  secondaryHref,
  secondaryLabel,
  compact = false,
}: {
  eyebrow?: string;
  title: string;
  text: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  compact?: boolean;
}) {
  return (
    <section className={`relative overflow-hidden industrial-surface text-white ${compact ? "pb-28 pt-24" : "min-h-[calc(100vh-76px)] py-16 md:py-20"}`}>
      <motion.div
        className="absolute inset-0 steel-placeholder opacity-25"
        initial={{ scale: 1.05 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.4, ease: "easeOut" }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/82 to-madhav/45" />
      <div className={`container-x relative z-10 flex ${compact ? "min-h-[520px]" : "min-h-[calc(100vh-220px)]"} items-center`}>
        <motion.div initial={{ opacity: 1, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-4xl">
          {eyebrow ? <p className="mb-5 text-xs font-bold uppercase tracking-[0.24em] text-accent">{eyebrow}</p> : null}
          <h1 className="max-w-4xl text-4xl font-black leading-[1.03] md:text-6xl lg:text-[68px]">{title}</h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-white/78 md:text-lg">{text}</p>
          {(primaryHref || secondaryHref) && (
            <div className="mt-9 flex flex-wrap gap-4">
              {primaryHref && primaryLabel ? <Button href={primaryHref}>{primaryLabel}</Button> : null}
              {secondaryHref && secondaryLabel ? <Button href={secondaryHref} variant="secondary">{secondaryLabel}</Button> : null}
            </div>
          )}
        </motion.div>
        {!compact ? (
          <div className="absolute bottom-8 left-0 hidden w-full px-5 lg:block">
            <div className="container-x grid max-w-3xl grid-cols-3 gap-4">
              {["20+ Years in Operation", "600+ Skilled Manpower", "Integrated Steel Platform"].map((item) => (
                <div key={item} className="border-l-2 border-accent bg-navy/45 px-5 py-4 text-sm font-bold uppercase tracking-[0.1em] text-white/80 backdrop-blur">
                  {item}
                </div>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
