import Link from "next/link";
import { esgContent } from "@/data/esgContent";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SharedFooter } from "@/components/SharedFooter";
import { TowerPatternBackground } from "@/components/TowerPatternBackground";

function ESGHeader() {
  return (
    <header className="sticky inset-x-0 top-0 z-50 border-b border-navy/10 bg-white/95 py-3 shadow-sm backdrop-blur">
      <div className="container-x flex items-center justify-between gap-5">
        <Link href="/" className="flex items-center gap-3" aria-label="MADHAV home">
          <span className="text-2xl font-black tracking-[-0.04em] text-industrial">{esgContent.navigation.logo}</span>
          <span className="h-8 w-8 rounded-full border-2 border-accent border-l-transparent" aria-hidden />
        </Link>
        <nav className="hidden items-center gap-6 lg:flex" aria-label="ESG page navigation">
          {esgContent.navigation.items.map((item) => (
            <Link key={item.label} href={item.href} className="text-xs font-bold text-ink/75 transition hover:text-industrial">
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          href="#contact"
          className="hidden border border-navy/15 bg-white px-5 py-3 text-sm font-bold uppercase tracking-[0.08em] text-navy transition hover:border-accent hover:shadow-premium lg:inline-flex"
        >
          Contact us
        </Link>
      </div>
    </header>
  );
}

function SectionTitle({ eyebrow, title, tone = "light" }: { eyebrow?: string; title: string; tone?: "light" | "dark" }) {
  const isDark = tone === "dark";

  return (
    <div className="max-w-4xl">
      {eyebrow ? <p className={`mb-4 text-xs font-black tracking-[0.22em] ${isDark ? "text-accent" : "text-industrial"}`}>{eyebrow}</p> : null}
      <h2 className={`text-4xl font-black leading-tight md:text-5xl ${isDark ? "text-white" : "text-industrial"}`}>{title}</h2>
    </div>
  );
}

function ESGFooter() {
  return <SharedFooter logoSrc="/assets/home/madhav-logo.png" backgroundSrc="/assets/home/power-lines-01.png" />;
}

export default function ESG() {
  return (
    <>
      <ESGHeader />
      <main>
        <section className="relative min-h-[620px] overflow-hidden industrial-surface text-white">
          <TowerPatternBackground tone="dark" opacity={0.09} />
          <div className="absolute inset-0 bg-gradient-to-r from-navy/92 via-navy/70 to-industrial/20" aria-hidden />
          <div className="container-x relative z-10 flex min-h-[620px] items-center py-24">
            <ScrollReveal className="max-w-5xl">
              <h1 className="text-5xl font-black leading-[1.03] md:text-7xl">
                {esgContent.hero.headline.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </h1>
            </ScrollReveal>
          </div>
        </section>

        <section className="relative overflow-hidden bg-white py-28">
          <TowerPatternBackground opacity={0.04} />
          <div className="container-x relative z-10">
            <ScrollReveal className="mx-auto max-w-5xl border-l-4 border-accent bg-white p-8 shadow-premium md:p-12">
              <p className="text-2xl font-bold leading-10 text-navy">{esgContent.intro.body}</p>
            </ScrollReveal>
          </div>
        </section>

        <section className="relative overflow-hidden bg-lightbg py-32">
          <TowerPatternBackground opacity={0.055} />
          <div className="container-x relative z-10">
            <ScrollReveal>
              <SectionTitle title={esgContent.environment.heading} />
            </ScrollReveal>
            <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-6">
              {esgContent.environment.blocks.map((block, index) => (
                <ScrollReveal key={block.title.join(" ")} className={index < 3 ? "lg:col-span-2" : "lg:col-span-3"}>
                  <article className="min-h-[360px] bg-white p-8 shadow-premium">
                    <div className="mb-7 h-1 w-16 bg-accent" />
                    <h3 className="text-2xl font-black leading-tight text-industrial">
                      {block.title.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </h3>
                    <div className="mt-6 space-y-5 leading-8 text-ink">
                      {block.body.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-32">
          <div className="container-x">
            <ScrollReveal>
              <SectionTitle title={esgContent.community.heading} />
            </ScrollReveal>
            <div className="mt-16 grid gap-7">
              {esgContent.community.blocks.map((block, index) => (
                <ScrollReveal key={block.title} className="grid gap-6 border border-navy/10 bg-white p-8 shadow-sm lg:grid-cols-[0.35fr_1fr]">
                  <div>
                    <p className="text-sm font-black uppercase tracking-[0.18em] text-industrial">0{index + 1}</p>
                    <h3 className="mt-4 text-2xl font-black leading-tight text-navy">{block.title}</h3>
                  </div>
                  <div className="space-y-5 leading-8 text-ink">
                    {block.body.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden bg-navy py-32 text-white">
          <TowerPatternBackground tone="dark" opacity={0.075} />
          <div className="container-x relative z-10">
            <ScrollReveal>
              <SectionTitle title={esgContent.governance.heading} tone="dark" />
            </ScrollReveal>
            <div className="mt-16 grid gap-8 md:grid-cols-2">
              {esgContent.governance.blocks.map((block) => (
                <ScrollReveal key={block.title} className="border border-white/15 bg-white/8 p-9 backdrop-blur">
                  <div className="mb-7 h-1 w-16 bg-accent" />
                  <h3 className="text-3xl font-black text-white">{block.title}</h3>
                  <p className="mt-6 text-lg leading-9 text-white/78">{block.body}</p>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden bg-lightbg py-32">
          <TowerPatternBackground opacity={0.05} />
          <div className="container-x relative z-10">
            <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr]">
              <ScrollReveal>
                <SectionTitle title={esgContent.certifications.heading} />
                <p className="mt-8 text-lg leading-9 text-ink">{esgContent.certifications.body}</p>
              </ScrollReveal>
              <div className="grid gap-5 sm:grid-cols-2">
                {esgContent.certifications.items.map((item) => (
                  <ScrollReveal key={item} className="grid min-h-32 place-items-center border border-navy/10 bg-white p-6 text-center shadow-sm">
                    <p className="text-lg font-black tracking-[0.08em] text-navy">{item}</p>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white py-32">
          <div className="container-x">
            <ScrollReveal>
              <SectionTitle title={esgContent.approachAndPartners.heading} />
            </ScrollReveal>
            <div className="mt-16 grid gap-8 md:grid-cols-3">
              {esgContent.approachAndPartners.blocks.map((block) => (
                <ScrollReveal key={block.title} className="min-h-[360px] border-t-4 border-accent bg-white p-8 shadow-premium">
                  <h3 className="text-2xl font-black leading-tight text-industrial">{block.title}</h3>
                  <p className="mt-6 leading-8 text-ink">{block.body}</p>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden bg-lightbg py-32">
          <TowerPatternBackground opacity={0.055} />
          <div className="container-x relative z-10">
            <ScrollReveal className="grid min-h-[420px] gap-10 bg-white p-8 shadow-premium md:grid-cols-[0.8fr_1.2fr] md:p-12">
              <SectionTitle title={esgContent.whyThisMatters.heading} />
              <p className="self-end text-xl font-bold leading-10 text-navy">{esgContent.whyThisMatters.body}</p>
            </ScrollReveal>
          </div>
        </section>
      </main>
      <ESGFooter />
    </>
  );
}
