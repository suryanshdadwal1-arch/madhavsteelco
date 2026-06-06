import { ScrollReveal } from "./ScrollReveal";

export function VideoBlock() {
  return (
    <ScrollReveal className="relative overflow-hidden bg-navy text-white shadow-premium">
      <div className="steel-placeholder h-[620px] opacity-40" />
      <div className="absolute inset-0 industrial-surface opacity-85" />
      <div className="absolute inset-0 grid items-end gap-8 p-8 md:grid-cols-[1fr_0.8fr] md:p-14">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Factory video placeholder</p>
          <h2 className="mt-4 max-w-3xl text-4xl font-bold leading-tight md:text-6xl">
            Precision-led engineering. Manufacturing execution at infrastructure scale.
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/75">
            A cinematic view of shop-floor coordination, fabrication discipline, finishing quality, and dispatch readiness across infrastructure manufacturing programs.
          </p>
        </div>
        <div className="flex justify-start md:justify-end">
          <button className="grid h-24 w-24 place-items-center rounded-full border border-white/40 bg-white/10 text-4xl transition hover:border-accent hover:text-accent">
            <span className="ml-1" aria-hidden>
              &gt;
            </span>
            <span className="sr-only">Play manufacturing film</span>
          </button>
        </div>
      </div>
    </ScrollReveal>
  );
}
