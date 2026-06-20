import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { FAQ } from "@/lib/content";

export function FaqSection() {
  return (
    <Section id="faq" tone="sand">
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <Eyebrow>{FAQ.eyebrow}</Eyebrow>
          <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            {FAQ.headline}
          </h2>
        </div>

        <div className="mt-12 divide-y divide-ink/10 border-y border-ink/10">
          {FAQ.items.map((item) => (
            <details key={item.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                <span className="font-display text-lg font-medium text-ink">{item.q}</span>
                <span
                  className="relative h-5 w-5 flex-shrink-0 text-clay transition-transform duration-300 group-open:rotate-45"
                  aria-hidden
                >
                  <span className="absolute left-1/2 top-1/2 h-0.5 w-4 -translate-x-1/2 -translate-y-1/2 bg-current" />
                  <span className="absolute left-1/2 top-1/2 h-4 w-0.5 -translate-x-1/2 -translate-y-1/2 bg-current" />
                </span>
              </summary>
              <p className="mt-3 max-w-2xl pr-8 text-[15px] leading-relaxed text-ink-soft">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}
