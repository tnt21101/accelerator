import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { CtaRow } from "./CtaRow";
import { FORMULATION, KEY } from "@/lib/content";

export function FormulationSection() {
  return (
    <Section id="formulation" tone="cream">
      <Reveal className="overflow-hidden rounded-xl2 border border-clay/20 bg-gradient-to-br from-linen to-cream shadow-card">
        <div className="grid gap-0 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="p-8 sm:p-12">
            <Eyebrow>{FORMULATION.eyebrow}</Eyebrow>
            <h2 className="mt-5 font-display text-3xl font-semibold leading-tight tracking-tight display-balance sm:text-4xl">
              {FORMULATION.headline}
            </h2>
            <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-ink-soft">
              {FORMULATION.copy.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <p className="mt-4 text-sm font-medium text-ink-soft">{FORMULATION.mayIncludeLead}</p>
            <ul className="mt-3 grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
              {FORMULATION.mayInclude.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-ink-soft">
                  <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-clay" aria-hidden />
                  <span className="leading-snug">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Value anchor */}
          <div className="flex flex-col justify-center gap-6 border-t border-clay/15 bg-clay/[0.06] p-8 sm:p-12 lg:border-l lg:border-t-0">
            <div>
              <div className="font-display text-6xl font-semibold text-clay-deep">
                {KEY.formulationValue}
              </div>
              <p className="mt-2 text-sm font-medium uppercase tracking-wide text-ink-soft">
                Included value · one approved hero product
              </p>
            </div>
            <p className="rounded-lg bg-cream/70 p-4 text-xs leading-relaxed text-muted">
              {FORMULATION.scope}
            </p>
          </div>
        </div>
      </Reveal>

      <div className="mt-10">
        <CtaRow />
      </div>
    </Section>
  );
}
