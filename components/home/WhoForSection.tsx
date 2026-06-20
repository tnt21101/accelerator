import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { WHO_FOR } from "@/lib/content";

function Check() {
  return (
    <svg viewBox="0 0 20 20" className="mt-0.5 h-5 w-5 flex-shrink-0 text-clay" aria-hidden>
      <circle cx="10" cy="10" r="9" fill="currentColor" opacity="0.12" />
      <path
        d="M6 10.3l2.7 2.7L14 7.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function WhoForSection() {
  return (
    <Section id="who-for" tone="sand">
      <div className="max-w-2xl">
        <Eyebrow>{WHO_FOR.eyebrow}</Eyebrow>
        <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          {WHO_FOR.headline}
        </h2>
        <p className="mt-5 text-lg text-muted">{WHO_FOR.lead}</p>
      </div>

      <Reveal className="mt-10 grid grid-cols-1 gap-x-10 gap-y-4 md:grid-cols-2">
        {WHO_FOR.bullets.map((b) => (
          <div key={b} className="flex items-start gap-3 rounded-lg bg-cream/60 px-4 py-3.5">
            <Check />
            <span className="text-[15px] leading-snug text-ink-soft">{b}</span>
          </div>
        ))}
      </Reveal>
    </Section>
  );
}
