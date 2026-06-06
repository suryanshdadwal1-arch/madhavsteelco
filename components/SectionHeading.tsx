import { ScrollReveal } from "./ScrollReveal";

export function SectionHeading({
  eyebrow,
  title,
  text,
  align = "left",
  tone = "light",
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
}) {
  const isDark = tone === "dark";

  return (
    <ScrollReveal className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow ? (
        <p className={`mb-3 text-xs font-bold uppercase tracking-[0.22em] ${isDark ? "text-accent" : "text-madhav"}`}>{eyebrow}</p>
      ) : null}
      <h2 className={`text-3xl font-bold leading-tight md:text-5xl ${isDark ? "text-white" : "text-navy"}`}>{title}</h2>
      {text ? <p className={`mt-5 text-base leading-8 md:text-lg ${isDark ? "text-white/72" : "text-steel"}`}>{text}</p> : null}
    </ScrollReveal>
  );
}
