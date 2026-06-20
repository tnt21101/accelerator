import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { TWO_PATH } from "@/lib/content";

export function TwoPathSection() {
  const { path1, path2 } = TWO_PATH;
  return (
    <Section id="paths" tone="sand">
      <div className="mx-auto max-w-2xl text-center">
        <Eyebrow>{TWO_PATH.eyebrow}</Eyebrow>
        <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          {TWO_PATH.headline}
        </h2>
        <p className="mt-5 text-lg leading-relaxed text-muted">{TWO_PATH.intro}</p>
      </div>

      <div className="mt-14 grid gap-6 lg:grid-cols-2">
        {/* Path 1 — dominant */}
        <Reveal>
          <div className="flex h-full flex-col rounded-xl2 border-2 border-ink bg-cream p-8 shadow-lift sm:p-10">
            <span className="inline-flex w-fit rounded-full bg-ink px-3 py-1 text-xs font-medium uppercase tracking-wide text-cream">
              {path1.tag}
            </span>
            <h3 className="mt-5 font-display text-2xl font-semibold tracking-tight">{path1.title}</h3>
            <div className="mt-4 flex-1 space-y-4 text-[15px] leading-relaxed text-ink-soft">
              {path1.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div className="mt-8">
              <Button href={path1.href} size="lg" className="w-full sm:w-auto">
                {path1.cta}
              </Button>
            </div>
          </div>
        </Reveal>

        {/* Path 2 — secondary */}
        <Reveal delay={120}>
          <div className="flex h-full flex-col rounded-xl2 border border-ink/15 bg-cream/60 p-8 sm:p-10">
            <span className="inline-flex w-fit rounded-full border border-ink/20 px-3 py-1 text-xs font-medium uppercase tracking-wide text-ink-soft">
              {path2.tag}
            </span>
            <h3 className="mt-5 font-display text-2xl font-semibold tracking-tight">{path2.title}</h3>
            <div className="mt-4 flex-1 space-y-4 text-[15px] leading-relaxed text-ink-soft">
              {path2.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div className="mt-8">
              <Button href={path2.href} variant="secondary" size="lg" className="w-full sm:w-auto">
                {path2.cta}
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
