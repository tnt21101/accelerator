import Image from "next/image";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { OPERATOR } from "@/lib/content";

export function OperatorSection() {
  return (
    <Section id="operator" tone="dark">
      <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        {/* Visual proof */}
        <Reveal className="order-2 lg:order-1">
          <div className="relative mx-auto max-w-sm">
            {/* aspect-square fixes the overlap geometry so the plaque offset is
                stable across breakpoints */}
            <div className="aspect-square overflow-hidden rounded-xl2 ring-1 ring-cream/15">
              <Image
                src="/images/tim-tierney.jpg"
                alt="Tim Tierney, founder of Shay Labs"
                width={520}
                height={520}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-3 w-32 overflow-hidden rounded-lg bg-cream p-2 shadow-lift ring-1 ring-ink/10 sm:w-40">
              <Image
                src="/images/inc-5000.png"
                alt="Inc. 5000 award — ranked #617 with 760% growth"
                width={300}
                height={375}
                sizes="(min-width: 640px) 160px, 128px"
                className="h-auto w-full rounded object-contain"
              />
            </div>
            <p className="mt-12 text-center text-xs text-cream/45">
              Tim Tierney · Inc. 5000 — ranked #617, 760% growth
            </p>
          </div>
        </Reveal>

        {/* Copy */}
        <Reveal delay={100} className="order-1 lg:order-2">
          <Eyebrow dark>{OPERATOR.eyebrow}</Eyebrow>
          <h2 className="mt-5 font-display text-3xl font-semibold leading-tight tracking-tight text-cream display-balance sm:text-4xl">
            {OPERATOR.headline}
          </h2>
          <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-cream/75">
            {OPERATOR.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <ul className="mt-6 space-y-3 border-l-2 border-clay/50 pl-5">
            {OPERATOR.observations.map((o) => (
              <li key={o} className="text-[15px] leading-relaxed text-cream/65">
                {o}
              </li>
            ))}
          </ul>

          <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-cream/85">
            {OPERATOR.closing.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
