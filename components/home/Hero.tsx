import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { HERO, KEY, ROUTES, CTA } from "@/lib/content";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-cream">
      {/* soft editorial gradient wash */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(60% 70% at 12% 0%, rgba(178,96,73,0.10) 0%, transparent 60%), radial-gradient(55% 60% at 100% 20%, rgba(110,119,99,0.10) 0%, transparent 55%)",
        }}
      />
      <Container className="pb-20 pt-14 sm:pb-28 sm:pt-20">
        <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Copy */}
          <div className="animate-fade-up">
            <Eyebrow>{HERO.eyebrow}</Eyebrow>
            <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.04] tracking-tight text-ink display-balance sm:text-5xl lg:text-6xl">
              {HERO.headline}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">{HERO.subhead}</p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
              {HERO.subheadSecondary}
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button href={ROUTES.apply} size="lg">
                {CTA.apply}
              </Button>
              <Button href={ROUTES.manufacturing} variant="secondary" size="lg">
                {HERO.secondaryCta}
              </Button>
            </div>

            <p className="mt-6 text-sm text-muted">
              Founding cohort · {KEY.length} · Starts {KEY.startDate}
            </p>

            {/* Operator presence above the fold — the differentiator vs a course */}
            <div className="mt-6 inline-flex items-center gap-3 rounded-full border border-ink/10 bg-white/70 py-1.5 pl-1.5 pr-4">
              <Image
                src="/images/tim-tierney.jpg"
                alt="Tim Tierney"
                width={56}
                height={56}
                className="h-9 w-9 rounded-full object-cover"
              />
              <span className="text-sm text-ink-soft">
                Led by <span className="font-medium text-ink">Tim Tierney</span> · Inc. 5000 operator
              </span>
            </div>
          </div>

          {/* Founding cohort card */}
          <div className="animate-fade-up [animation-delay:120ms]">
            <div className="relative mx-auto max-w-md rounded-xl2 border border-ink/10 bg-white/80 p-8 shadow-lift backdrop-blur">
              <div className="flex items-center justify-between">
                <span className="font-sans text-xs font-semibold uppercase tracking-eyebrow text-clay">
                  Founding Cohort
                </span>
                <span className="rounded-full bg-sand px-3 py-1 text-xs font-medium text-ink-soft">
                  Applications open
                </span>
              </div>

              <div className="mt-6 flex items-baseline gap-2">
                <span className="font-display text-5xl font-semibold text-ink">{KEY.cohortPrice}</span>
                <span className="text-sm text-muted">founding cohort</span>
              </div>

              <dl className="mt-6 space-y-3 border-t border-ink/10 pt-6 text-sm">
                <div className="flex items-center justify-between">
                  <dt className="text-muted">Program length</dt>
                  <dd className="font-medium text-ink">{KEY.length}</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-muted">Start date</dt>
                  <dd className="font-medium text-ink">{KEY.startDate}</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-muted">Applications close</dt>
                  <dd className="font-medium text-ink">{KEY.applicationClose}</dd>
                </div>
              </dl>

              <div className="mt-6 rounded-lg bg-clay/[0.08] px-4 py-3 text-sm text-ink-soft">
                <span className="font-medium text-clay-deep">Initial Formulation Setup Included</span>
                <span className="text-muted"> — a {KEY.formulationValue} value, for one approved hero product.</span>
              </div>

              <p className="mt-5 text-xs leading-relaxed text-muted">
                Application-based. Qualified applicants may be invited to schedule a {KEY.callLength}{" "}
                {KEY.callName}.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
