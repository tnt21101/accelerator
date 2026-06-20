import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Disclaimer } from "@/components/ui/Disclaimer";
import { Logo } from "@/components/ui/Logo";
import { NAV, ROUTES } from "@/lib/content";

export function Footer() {
  return (
    <footer className="border-t border-cream/10 bg-ink text-cream">
      <Container className="py-16">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo dark />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream/60">
              A guided product development pathway that helps beauty founders turn a product idea
              into a manufacturer-ready launch plan.
            </p>
          </div>

          <nav aria-label="Footer">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-eyebrow text-cream/45">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-cream/70 transition-colors hover:text-cream">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="font-sans text-xs font-semibold uppercase tracking-eyebrow text-cream/45">
              Get Started
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href={ROUTES.apply} className="text-cream/70 transition-colors hover:text-cream">
                  Apply for the Beauty Brand Accelerator
                </Link>
              </li>
              <li>
                <Link
                  href={ROUTES.manufacturing}
                  className="text-cream/70 transition-colors hover:text-cream"
                >
                  Request Manufacturing Partner Review
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <hr className="my-10 border-cream/10" />

        <Disclaimer dark showScope />

        <p className="mt-8 text-xs text-cream/40">
          © {new Date().getFullYear()} Shay Labs. All rights reserved.
        </p>
      </Container>
    </footer>
  );
}
