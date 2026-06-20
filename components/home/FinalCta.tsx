import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { CtaRow } from "./CtaRow";
import { FINAL_CTA } from "@/lib/content";

export function FinalCta() {
  return (
    <Section id="apply-cta" tone="dark" size="lg">
      <div className="mx-auto max-w-2xl text-center">
        <Eyebrow dark>{FINAL_CTA.eyebrow}</Eyebrow>
        <h2 className="mt-5 font-display text-4xl font-semibold leading-tight tracking-tight text-cream display-balance sm:text-5xl">
          {FINAL_CTA.headline}
        </h2>
        <p className="mt-6 text-lg leading-relaxed text-cream/75">{FINAL_CTA.body}</p>

        <div className="mt-9 flex justify-center">
          <CtaRow dark align="center" />
        </div>

        <p className="mx-auto mt-7 max-w-xl text-sm leading-relaxed text-cream/55">
          {FINAL_CTA.callNote}
        </p>
      </div>
    </Section>
  );
}
