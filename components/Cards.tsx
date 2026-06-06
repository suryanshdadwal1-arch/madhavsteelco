import { ScrollReveal } from "./ScrollReveal";
import { StatCounter } from "./StatCounter";

export function StatCard({ value, suffix, label }: { value: number; suffix?: string; label: string }) {
  return (
    <div className="relative z-10 border-l-2 border-accent pl-5">
      <p className="text-4xl font-bold text-white">
        <StatCounter value={value} suffix={suffix} />
      </p>
      <p className="mt-2 text-sm uppercase tracking-[0.12em] text-white/70">{label}</p>
    </div>
  );
}

export function CapabilityCard({ title, text }: { title: string; text: string }) {
  return (
    <ScrollReveal className="group h-full overflow-hidden border border-navy/10 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-premium">
      <div className="steel-placeholder flex h-64 items-end p-6">
        <span className="bg-white/90 px-3 py-2 text-xs font-bold uppercase tracking-[0.16em] text-navy">
          Capability visual
        </span>
      </div>
      <div className="p-8">
        <div className="mb-8 h-1 w-12 bg-accent transition-all group-hover:w-24" />
        <h3 className="text-2xl font-bold text-navy">{title}</h3>
        <p className="mt-5 leading-8 text-steel">{text}</p>
      </div>
    </ScrollReveal>
  );
}

export function SectorCard({ title, index }: { title: string; index: number }) {
  return (
    <ScrollReveal className="group overflow-hidden border border-white/15 bg-white shadow-sm">
      <div className="steel-placeholder h-72 transition duration-500 group-hover:scale-[1.02]" />
      <div className="p-7">
        <p className="text-xs font-bold text-industrial">0{index + 1}</p>
        <h3 className="mt-3 text-xl font-bold leading-tight text-navy">{title}</h3>
        <p className="mt-4 text-sm leading-7 text-steel">
          Manufacturing support for repeatable deployment, durable field performance, and controlled project execution.
        </p>
      </div>
    </ScrollReveal>
  );
}

export function TestimonialCard({ quote, name }: { quote: string; name: string }) {
  return (
    <ScrollReveal className="border border-navy/10 bg-white p-9 shadow-sm">
      <p className="text-lg leading-9 text-steel">"{quote}"</p>
      <p className="mt-8 font-bold text-navy">{name}</p>
      <p className="text-sm text-steel">Infrastructure Client</p>
    </ScrollReveal>
  );
}

export function ValueCard({ title }: { title: string }) {
  return (
    <ScrollReveal className="border border-navy/10 bg-white p-8 transition hover:-translate-y-0.5 hover:shadow-premium">
      <div className="mb-7 h-10 w-10 border-l-4 border-t-4 border-accent" />
      <h3 className="text-2xl font-bold leading-tight text-navy">{title}</h3>
      <p className="mt-4 leading-7 text-steel">
        A practical strength that helps customers plan, approve, and execute infrastructure work with confidence.
      </p>
    </ScrollReveal>
  );
}

export function ManagementCard({ name, role }: { name: string; role: string }) {
  return (
    <ScrollReveal className="overflow-hidden border border-navy/10 bg-white shadow-sm">
      <div className="steel-placeholder flex h-96 items-end p-5">
        <span className="bg-white/90 px-3 py-2 text-xs font-bold uppercase tracking-[0.16em] text-navy">
          Portrait placeholder
        </span>
      </div>
      <div className="p-8">
        <h3 className="text-2xl font-bold text-navy">{name}</h3>
        <p className="mt-2 text-steel">{role}</p>
        <p className="mt-5 leading-7 text-steel">
          Focused on disciplined growth, operational dependability, and long-term customer relationships.
        </p>
      </div>
    </ScrollReveal>
  );
}

export function ESGCard({ title, text }: { title: string; text: string }) {
  return (
    <ScrollReveal className="group border border-navy/10 bg-white p-8 transition hover:-translate-y-0.5 hover:shadow-premium">
      <div className="mb-7 h-1 w-10 bg-accent transition-all group-hover:w-20" />
      <h3 className="text-2xl font-bold text-navy">{title}</h3>
      <p className="mt-5 leading-8 text-steel">{text}</p>
    </ScrollReveal>
  );
}
