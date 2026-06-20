import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { PARTNER_NETWORK } from "@/lib/content";

const PARTNER_TYPES = ["Manufacturing", "Formulation", "Packaging", "Label", "Component"];

export function PartnerNetworkSection() {
  return (
    <Section id="network" tone="cream">
      <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <Reveal>
          <Eyebrow>{PARTNER_NETWORK.eyebrow}</Eyebrow>
          <h2 className="mt-5 max-w-md font-display text-3xl font-semibold leading-tight tracking-tight display-balance sm:text-4xl">
            {PARTNER_NETWORK.headline}
          </h2>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink-soft">
            {PARTNER_NETWORK.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="rounded-xl2 border border-ink/10 bg-linen p-8 shadow-card">
            <p className="text-sm font-medium text-ink-soft">A guided network of trusted partners:</p>
            <ul className="mt-5 space-y-3">
              {PARTNER_TYPES.map((type) => (
                <li
                  key={type}
                  className="flex items-center gap-3 rounded-lg border border-ink/10 bg-cream px-4 py-3"
                >
                  <span className="inline-flex h-2 w-2 rounded-full bg-clay" aria-hidden />
                  <span className="text-[15px] font-medium text-ink">{type} partners</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-xs leading-relaxed text-muted">
              Shay Labs connects founders with these partners and helps prepare for production. Partner
              services, samples, and production are arranged separately.
            </p>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
