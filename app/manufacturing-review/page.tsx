import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Disclaimer } from "@/components/ui/Disclaimer";
import { SchemaForm } from "@/components/forms/SchemaForm";
import { MANUFACTURING_FORM } from "@/lib/forms";
import { CONFIRMATIONS, ROUTES } from "@/lib/content";

export const metadata: Metadata = {
  title: "Request Manufacturing Partner Review",
  description:
    "For production-ready beauty brands prepared to order 10,000+ units. Share your product specs, formula direction, packaging, and budget to request a manufacturing partner review.",
};

export default function ManufacturingReviewPage() {
  return (
    <div className="bg-cream">
      {/* Intro */}
      <section className="border-b border-ink/10 bg-linen">
        <Container className="py-16 sm:py-20">
          <div className="max-w-2xl">
            <Link href={ROUTES.home} className="text-sm text-muted underline-offset-4 hover:text-ink hover:underline">
              ← Back to home
            </Link>
            <Eyebrow>Production-Ready Brands</Eyebrow>
            <h1 className="mt-5 font-display text-4xl font-semibold leading-tight tracking-tight display-balance sm:text-5xl">
              Request Manufacturing Partner Review
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-ink-soft">
              This path is for brands that are already production-ready and prepared to order 10,000+
              units. Share your product specs, formula direction, packaging, and budget so we can
              determine whether you are ready for a manufacturing partner conversation.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-muted">
              Not yet production-ready? You may be a better fit for the{" "}
              <Link href={ROUTES.apply} className="font-medium text-clay-deep underline-offset-4 hover:underline">
                Beauty Brand Accelerator
              </Link>
              . You can also tell us below.
            </p>
          </div>
        </Container>
      </section>

      {/* Form */}
      <Container className="py-16 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <SchemaForm
            schema={MANUFACTURING_FORM}
            endpoint="/api/manufacturing-review"
            confirmation={CONFIRMATIONS.manufacturing}
          />
          <div className="mt-14 border-t border-ink/10 pt-8">
            <Disclaimer showScope />
          </div>
        </div>
      </Container>
    </div>
  );
}
