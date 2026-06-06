import { Button } from "./Button";
import { ScrollReveal } from "./ScrollReveal";

export function CTASection({ title }: { title: string }) {
  return (
    <section id="contact" className="bg-lightbg py-28">
      <div className="container-x">
        <ScrollReveal className="industrial-surface flex min-h-[360px] flex-col items-start justify-between gap-8 p-8 text-white md:flex-row md:items-center md:p-14">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-accent">Business inquiry</p>
            <h2 className="max-w-2xl text-3xl font-bold leading-tight md:text-5xl">{title}</h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-white/75">
              Share your specifications, timelines, and project context. Madhav will help map the manufacturing path with clarity.
            </p>
          </div>
          <Button href="mailto:info@madhavsteelco.com">Contact Us</Button>
        </ScrollReveal>
      </div>
    </section>
  );
}
