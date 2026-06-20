import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { ROADMAP } from "@/lib/content";

function RoadmapBody() {
  return (
    <>
      <div className="max-w-2xl">
        <Eyebrow>{ROADMAP.eyebrow}</Eyebrow>
        <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          {ROADMAP.headline}
        </h2>
        <p className="mt-5 text-lg leading-relaxed text-muted">{ROADMAP.intro}</p>
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {ROADMAP.months.map((month, i) => (
          <Reveal key={month.label} delay={i * 100}>
            <div className="flex h-full flex-col rounded-xl2 border border-ink/10 bg-white p-8 shadow-card">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-ink font-display text-sm font-semibold text-cream">
                  {i + 1}
                </span>
                <span className="font-sans text-xs font-semibold uppercase tracking-eyebrow text-clay">
                  {month.label}
                </span>
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold leading-snug tracking-tight">
                {month.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{month.focus}</p>

              <ul className="mt-5 flex-1 space-y-2">
                {month.topics.map((t) => (
                  <li key={t} className="flex items-start gap-2.5 text-sm text-ink-soft">
                    <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-clay" aria-hidden />
                    <span className="leading-snug">{t}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 border-t border-ink/10 pt-4">
                <span className="text-xs font-semibold uppercase tracking-wide text-clay-deep">
                  Deliverable
                </span>
                <p className="mt-1.5 text-sm leading-snug text-ink-soft">{month.deliverable}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </>
  );
}

/**
 * The 12-week roadmap. Renders standalone (toned section) or `bare` — without
 * its own Section/Container wrapper — so it can sit inside the Accelerator
 * offer section and keep the homepage's top-level section order exactly as the
 * brief prescribes.
 */
export function RoadmapSection({ bare = false }: { bare?: boolean }) {
  if (bare) {
    return (
      <div id="roadmap" className="mt-16 scroll-mt-24 border-t border-ink/10 pt-14">
        <RoadmapBody />
      </div>
    );
  }
  return (
    <Section id="roadmap" tone="sand">
      <RoadmapBody />
    </Section>
  );
}
