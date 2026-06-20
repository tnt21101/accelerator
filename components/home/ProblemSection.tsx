import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { PROBLEM } from "@/lib/content";

export function ProblemSection() {
  return (
    <Section id="problem" tone="cream">
      <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <Reveal>
          <Eyebrow>{PROBLEM.eyebrow}</Eyebrow>
          <h2 className="mt-5 max-w-md font-display text-3xl font-semibold leading-tight tracking-tight display-balance sm:text-4xl">
            {PROBLEM.headline}
          </h2>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink-soft">
            {PROBLEM.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <p className="mt-8 max-w-md text-base leading-relaxed text-muted">{PROBLEM.closing}</p>
        </Reveal>

        <Reveal delay={120}>
          <div className="rounded-xl2 border border-ink/10 bg-linen p-8 shadow-card">
            <p className="text-sm font-medium text-ink-soft">{PROBLEM.clarifyLead}</p>
            <ul className="mt-5 grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
              {PROBLEM.clarify.map((item) => (
                <li key={item} className="flex items-start gap-3 text-ink-soft">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-clay" aria-hidden />
                  <span className="text-[15px] leading-snug capitalize">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
