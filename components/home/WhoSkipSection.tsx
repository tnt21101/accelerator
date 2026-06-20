import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { WHO_SKIP } from "@/lib/content";

export function WhoSkipSection() {
  return (
    <Section id="who-skip" tone="cream">
      <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
        {/* Skip → manufacturing review */}
        <Reveal>
          <Eyebrow>{WHO_SKIP.eyebrow}</Eyebrow>
          <h2 className="mt-5 max-w-md font-display text-3xl font-semibold leading-tight tracking-tight display-balance sm:text-4xl">
            {WHO_SKIP.headline}
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-ink-soft">{WHO_SKIP.body}</p>
          <div className="mt-8">
            <Button href={WHO_SKIP.href} variant="secondary" size="lg">
              {WHO_SKIP.cta}
            </Button>
          </div>
        </Reveal>

        {/* Not for */}
        <Reveal delay={120}>
          <div className="rounded-xl2 border border-ink/10 bg-sand/70 p-8 sm:p-10">
            <p className="text-sm font-medium text-ink">{WHO_SKIP.notForLead}</p>
            <ul className="mt-5 space-y-3">
              {WHO_SKIP.notFor.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[15px] leading-snug text-muted">
                  <span className="mt-1.5 h-px w-4 flex-shrink-0 bg-muted/50" aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
