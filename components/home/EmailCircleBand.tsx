import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { EMAIL_CIRCLE } from "@/lib/content";

function EmailCircleBody() {
  return (
    <Reveal className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
      <div>
        <Eyebrow>{EMAIL_CIRCLE.eyebrow}</Eyebrow>
        <h2 className="mt-4 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
          {EMAIL_CIRCLE.headline}
        </h2>
      </div>
      <div className="space-y-3 text-[15px] leading-relaxed text-ink-soft">
        {EMAIL_CIRCLE.paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
    </Reveal>
  );
}

/**
 * Founder Email Circle support model. Renders standalone or `bare` (no Section
 * wrapper) so it can live inside the Accelerator offer section.
 */
export function EmailCircleBand({ bare = false }: { bare?: boolean }) {
  if (bare) {
    return (
      <div className="mt-14 rounded-xl2 border border-ink/10 bg-linen p-8 sm:p-10">
        <EmailCircleBody />
      </div>
    );
  }
  return (
    <Section tone="linen" size="sm">
      <EmailCircleBody />
    </Section>
  );
}
