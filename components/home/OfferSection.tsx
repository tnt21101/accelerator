import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { CtaRow } from "./CtaRow";
import { RoadmapSection } from "./RoadmapSection";
import { EmailCircleBand } from "./EmailCircleBand";
import { OFFER } from "@/lib/content";

function Check() {
  return (
    <svg viewBox="0 0 20 20" className="mt-0.5 h-4 w-4 flex-shrink-0 text-clay" aria-hidden>
      <path
        d="M5 10.5l3.2 3.2L15 6.8"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function OfferSection() {
  const { investment } = OFFER;
  return (
    <Section id="accelerator" tone="cream">
      <div className="max-w-3xl">
        <Eyebrow>{OFFER.eyebrow}</Eyebrow>
        <h2 className="mt-5 font-display text-3xl font-semibold leading-tight tracking-tight display-balance sm:text-4xl">
          {OFFER.title}
        </h2>
        <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink-soft">
          {OFFER.copy.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <p className="mt-6 border-l-2 border-clay pl-4 font-display text-xl italic text-ink">
          {OFFER.promise}
        </p>
      </div>

      <div className="mt-14 grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
        {/* Included */}
        <Reveal className="rounded-xl2 border border-ink/10 bg-linen p-8 shadow-card sm:p-10">
          <h3 className="font-display text-xl font-semibold tracking-tight">What's included</h3>
          <ul className="mt-6 grid grid-cols-1 gap-x-8 gap-y-3.5 sm:grid-cols-2">
            {OFFER.included.map((item) => (
              <li key={item} className="flex items-start gap-3 text-[15px] leading-snug text-ink-soft">
                <Check />
                <span className="capitalize">{item}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Investment */}
        <Reveal delay={120} className="rounded-xl2 bg-ink p-8 text-cream shadow-lift sm:p-10">
          <span className="font-sans text-xs font-semibold uppercase tracking-eyebrow text-clay-soft">
            {investment.eyebrow}
          </span>
          <div className="mt-4 font-display text-5xl font-semibold">{investment.price}</div>
          <p className="mt-3 text-sm text-cream/70">{investment.lead}</p>

          <dl className="mt-6 space-y-2.5 border-t border-cream/15 pt-6 text-sm">
            {investment.dates.map((d) => (
              <div key={d.label} className="flex items-start justify-between gap-4">
                <dt className="text-cream/55">{d.label}</dt>
                <dd className="text-right font-medium text-cream">{d.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-6 rounded-lg bg-cream/[0.06] p-4 text-sm">
            <p className="text-cream/60">{investment.paymentNote}</p>
            <p className="mt-2 text-cream/60">
              <span className="text-cream/80">{investment.paymentPlanLabel}</span> {investment.paymentPlan}
            </p>
          </div>
        </Reveal>
      </div>

      {/* Not included */}
      <div className="mt-10 rounded-xl2 border border-ink/10 bg-cream p-7 sm:p-8">
        <p className="text-sm font-medium text-ink">{OFFER.notIncludedLead}</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {OFFER.notIncluded.map((item) => (
            <li
              key={item}
              className="rounded-full border border-ink/12 bg-sand/60 px-3 py-1 text-xs text-muted"
            >
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-5 text-xs leading-relaxed text-muted">
          These are separate from the accelerator fee. The accelerator helps you build the plan and
          relationships to pursue them — it does not guarantee launch, sales, retail placement, or
          manufacturing approval.
        </p>
      </div>

      <div className="mt-10">
        <CtaRow />
      </div>

      {/* Program detail (12-week roadmap + Founder Email Circle) rendered as
          part of the accelerator offer section so the homepage's top-level
          section order stays exactly as the brief prescribes. */}
      <RoadmapSection bare />
      <EmailCircleBand bare />
    </Section>
  );
}
