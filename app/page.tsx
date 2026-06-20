import { Hero } from "@/components/home/Hero";
import { CredibilityStrip } from "@/components/home/CredibilityStrip";
import { ProblemSection } from "@/components/home/ProblemSection";
import { TwoPathSection } from "@/components/home/TwoPathSection";
import { OfferSection } from "@/components/home/OfferSection";
import { FormulationSection } from "@/components/home/FormulationSection";
import { OperatorSection } from "@/components/home/OperatorSection";
import { PartnerNetworkSection } from "@/components/home/PartnerNetworkSection";
import { WhoForSection } from "@/components/home/WhoForSection";
import { WhoSkipSection } from "@/components/home/WhoSkipSection";
import { FaqSection } from "@/components/home/FaqSection";
import { FinalCta } from "@/components/home/FinalCta";

export default function HomePage() {
  return (
    <>
      {/* 1 — Hero (accelerator-first positioning) */}
      <Hero />
      {/* 2 — Credibility strip featuring Tim Tierney */}
      <CredibilityStrip />
      {/* 3 — Problem: founders have ideas but are not manufacturer-ready */}
      <ProblemSection />
      {/* 4 — Two-path: Accelerator vs Manufacturing Partner Review */}
      <TwoPathSection />
      {/* 5 — Beauty Brand Accelerator offer (investment + what's not included +
            the 12-week roadmap and Founder Email Circle as offer detail) */}
      <OfferSection />
      {/* 6 — Initial formulation setup included ($2,500 value) */}
      <FormulationSection />
      {/* 7 — Led by an operator, not a course creator */}
      <OperatorSection />
      {/* 8 — Manufacturing partner network */}
      <PartnerNetworkSection />
      {/* 9 — Who the accelerator is for */}
      <WhoForSection />
      {/* 10 — Who should skip the accelerator */}
      <WhoSkipSection />
      {/* 11 — FAQ */}
      <FaqSection />
      {/* 12 — Final CTA */}
      <FinalCta />
    </>
  );
}
