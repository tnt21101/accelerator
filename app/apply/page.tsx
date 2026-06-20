import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Disclaimer } from "@/components/ui/Disclaimer";
import { SchemaForm } from "@/components/forms/SchemaForm";
import { ACCELERATOR_FORM } from "@/lib/forms";
import { CONFIRMATIONS, KEY, ROUTES } from "@/lib/content";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Apply for the Beauty Brand Accelerator",
  description:
    "Apply to the Shay Labs Beauty Brand Accelerator founding cohort — a 12-week, operator-led program that turns a beauty product idea into a manufacturer-ready launch plan.",
};

export default function ApplyPage() {
  return (
    <div className="bg-cream">
      {/* Intro */}
      <section className="border-b border-ink/10 bg-linen">
        <Container className="py-16 sm:py-20">
          <div className="max-w-2xl">
            <Link href={ROUTES.home} className="text-sm text-muted underline-offset-4 hover:text-ink hover:underline">
              ← Back to home
            </Link>
            <Eyebrow>Beauty Brand Accelerator</Eyebrow>
            <h1 className="mt-5 font-display text-4xl font-semibold leading-tight tracking-tight display-balance sm:text-5xl">
              Apply for the Beauty Brand Accelerator
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-ink-soft">
              This application helps us understand your product idea, stage, and goals so we can
              determine whether the founding cohort is the right fit. It takes about 5–7 minutes.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-muted">
              Qualified applicants may be invited to schedule a {KEY.callLength} {KEY.callName} after
              submitting the application.
            </p>

            <dl className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm">
              <div>
                <dt className="text-muted">Founding cohort</dt>
                <dd className="font-medium text-ink">{KEY.cohortPrice}</dd>
              </div>
              <div>
                <dt className="text-muted">Length</dt>
                <dd className="font-medium text-ink">{KEY.length}</dd>
              </div>
              <div>
                <dt className="text-muted">Starts</dt>
                <dd className="font-medium text-ink">{KEY.startDate}</dd>
              </div>
              <div>
                <dt className="text-muted">Applications close</dt>
                <dd className="font-medium text-ink">{KEY.applicationClose}</dd>
              </div>
            </dl>
          </div>
        </Container>
      </section>

      {/* Form */}
      <Container className="py-16 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <SchemaForm
            schema={ACCELERATOR_FORM}
            endpoint="/api/apply"
            confirmation={CONFIRMATIONS.accelerator}
          />
          <div className="mt-14 border-t border-ink/10 pt-8">
            <Disclaimer showScope />
          </div>
        </div>
      </Container>
    </div>
  );
}
