import Image from "next/image";
import { Section } from "@/components/ui/Section";
import { CREDIBILITY } from "@/lib/content";

export function CredibilityStrip() {
  return (
    <Section tone="dark" size="sm">
      <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-14">
        <div className="flex items-center gap-5 lg:max-w-xl">
          <Image
            src="/images/tim-tierney.jpg"
            alt="Tim Tierney, founder of Shay Labs"
            width={88}
            height={88}
            className="h-[72px] w-[72px] flex-shrink-0 rounded-full object-cover ring-2 ring-cream/20 sm:h-[88px] sm:w-[88px]"
          />
          <p className="text-sm leading-relaxed text-cream/80 sm:text-base">{CREDIBILITY.text}</p>
        </div>

        <dl className="grid flex-1 grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-4 lg:border-l lg:border-cream/15 lg:pl-14">
          {CREDIBILITY.stats.map((stat) => (
            <div key={stat.label}>
              <dt className="font-display text-2xl font-semibold text-cream sm:text-3xl">
                {stat.value}
              </dt>
              <dd className="mt-1 text-xs leading-snug text-cream/55">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
