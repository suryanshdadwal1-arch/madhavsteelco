import { ScrollReveal } from "./ScrollReveal";
import { TowerPatternBackground } from "./TowerPatternBackground";

const clients = ["PGCIL", "Indian Railways", "PSPCL", "HVPN", "FICCI"];

export function TrustedClients() {
  return (
    <section className="relative overflow-hidden bg-white py-32">
      <TowerPatternBackground opacity={0.07} className="top-0 h-64" />
      <div className="container-x relative z-10">
        <ScrollReveal className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-black leading-tight text-madhav md:text-5xl">
            Trusted by Leading Clients
          </h2>
        </ScrollReveal>
        <ScrollReveal className="mx-auto mt-16 grid max-w-6xl grid-cols-2 items-center gap-5 rounded-sm bg-white/82 p-8 shadow-[0_18px_60px_rgba(8,43,76,0.06)] backdrop-blur sm:grid-cols-3 lg:grid-cols-5">
          {clients.map((client) => (
            <div
              key={client}
              className="grid min-h-36 place-items-center border border-navy/8 bg-white px-4 text-center text-base font-black uppercase tracking-[0.12em] text-navy/75 grayscale transition hover:-translate-y-0.5 hover:border-industrial/30 hover:text-madhav hover:grayscale-0"
              aria-label={`${client} logo placeholder`}
            >
              {client}
            </div>
          ))}
        </ScrollReveal>
      </div>
    </section>
  );
}
