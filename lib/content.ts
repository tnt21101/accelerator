/**
 * SINGLE SOURCE OF TRUTH for all public-facing copy.
 *
 * Copy is drawn verbatim from the Shay Labs Beauty Brand Accelerator project
 * brief. Editing copy here updates it everywhere it is rendered.
 *
 * COMPLIANCE GUARDRAILS (see brief "Compliance and Disclaimer Requirements").
 * Public copy MUST NOT say or imply any of the following:
 *   - "Shade Labs" (the brand is "Shay Labs")
 *   - "free formulation" / "free consultation"
 *   - "our facility" / "in-house manufacturing" / Shay Labs manufactures directly
 *   - "FDA approved" / "MoCRA approved"
 *   - guaranteed launch / sales / retail placement / manufacturing approval
 *   - "unlimited formulation" / "unlimited consulting" / "unlimited revisions"
 *   - the internal formulation partner cost
 *   - a public calendar/scheduling link
 * A test in this repo (see scripts/check-compliance) scans the rendered copy
 * for these phrases. Keep this file clean.
 */

export const BRAND = "Shay Labs";

export const KEY = {
  cohortPrice: "$3,500",
  formulationValue: "$2,500",
  length: "12 weeks",
  startDate: "July 31, 2026",
  applicationClose: "July 24, 2026",
  callLength: "30-minute",
  callName: "Application Review Call",
  minUnits: "10,000+ units",
} as const;

export const CTA = {
  apply: "Apply for the Beauty Brand Accelerator",
  manufacturing: "Request Manufacturing Partner Review",
  manufacturingLong: "Already Production-Ready? Request Manufacturing Partner Review",
} as const;

export const ROUTES = {
  home: "/",
  apply: "/apply",
  manufacturing: "/manufacturing-review",
} as const;

export const NAV = [
  { label: "The Accelerator", href: "/#accelerator" },
  { label: "How It Works", href: "/#roadmap" },
  { label: "Who It's For", href: "/#who-for" },
  { label: "FAQ", href: "/#faq" },
] as const;

export const HERO = {
  eyebrow: "Shay Labs Beauty Brand Accelerator",
  headline: "Turn Your Beauty Product Idea Into a Manufacturer-Ready Launch Plan",
  subhead:
    "Shay Labs helps early-stage beauty founders refine their product concept, prepare for formulation, connect with trusted suppliers, and build a realistic path toward production and launch.",
  subheadSecondary:
    "If you are already production-ready with your formula, product specs, packaging direction, and a 10,000+ unit order ready, you may be able to skip the accelerator and request a manufacturing partner review.",
  primaryCta: CTA.apply,
  secondaryCta: CTA.manufacturingLong,
} as const;

export const CREDIBILITY = {
  text: "Led by Tim Tierney, an operator who has launched 100+ products, generated $30M+ in product sales, exited a company to private equity, and helped build an Inc. 5000-ranked brand with 760% growth.",
  stats: [
    { value: "100+", label: "Products launched" },
    { value: "$30M+", label: "In product sales" },
    { value: "Exit", label: "Sold a company to private equity" },
    { value: "760%", label: "Growth, Inc. 5000-ranked brand" },
  ],
} as const;

export const PROBLEM = {
  eyebrow: "The Real Gap",
  headline: "You Already Have the Product Idea. Now It Needs to Become Manufacturer-Ready.",
  intro: [
    "Most founders come to Shay Labs with a beauty product idea already in mind.",
    "The problem is that the idea usually is not ready for manufacturing yet.",
  ],
  clarifyLead: "Founders may still need to clarify:",
  clarify: [
    "formulation direction",
    "target customer",
    "product claims",
    "packaging and components",
    "ingredient preferences",
    "supplier needs",
    "MOQ and cost expectations",
    "production timeline",
    "launch plan",
  ],
  closing:
    "The Shay Labs Beauty Brand Accelerator helps founders turn their idea into a clearer, more realistic, manufacturer-ready product plan.",
} as const;

export const TWO_PATH = {
  eyebrow: "Two Paths",
  headline: "Choose the Right Path",
  intro:
    "Shay Labs helps beauty founders choose the right path: prepare your product for manufacturing through the Beauty Brand Accelerator, or request a manufacturing partner review if you are already production-ready with 10,000+ units.",
  path1: {
    tag: "Most founders start here",
    title: "Path 1: Have a Beauty Product Idea?",
    body: [
      "If you have a skincare, haircare, body care, or personal care product idea but still need help with formulation, packaging, suppliers, manufacturing readiness, or launch planning, the Shay Labs Beauty Brand Accelerator is the best place to start.",
      "In 12 weeks, we help you turn your product idea into a manufacturer-ready launch plan, with initial formulation setup included for one approved hero product.",
    ],
    cta: CTA.apply,
    href: ROUTES.apply,
  },
  path2: {
    tag: "For production-ready brands",
    title: "Path 2: Already Production-Ready?",
    body: [
      "If you already have your formula, product specs, packaging direction, and budget ready — and you are prepared to order 10,000+ units — you may be ready to skip the accelerator and request a manufacturing partner review.",
      "This path is for founders and brands who are prepared to move directly into production conversations.",
    ],
    cta: CTA.manufacturing,
    href: ROUTES.manufacturing,
  },
} as const;

export const OFFER = {
  eyebrow: "The Primary Offer",
  title: "The Shay Labs Beauty Brand Accelerator",
  copy: [
    "A 12-week, operator-led accelerator for beauty founders who already have a product idea and want help turning it into a manufacturer-ready launch plan.",
    "The accelerator helps founders refine their product concept, prepare for formulation, connect with supplier resources, understand production requirements, and build a realistic roadmap toward manufacturing and launch.",
  ],
  promise: "Turn your beauty product idea into a manufacturer-ready launch plan in 12 weeks.",
  included: [
    "12-week guided accelerator",
    "6 live training/workshop sessions",
    "2 live sessions per month",
    "Shay Labs Founder Email Circle",
    "weekly action-step emails",
    "product concept refinement",
    "hero product development",
    "brand positioning guidance",
    "manufacturer-readiness planning",
    "product development brief creation",
    "formulation direction guidance",
    "packaging and component direction",
    "vetted supplier introductions",
    "label supplier introduction",
    "component supplier introduction",
    "production planning guidance",
    "basic pricing and margin planning",
    "launch-readiness roadmap",
    "30/60/90-day action plan",
    "initial formulation setup for one approved hero product, a $2,500 value",
  ],
  investment: {
    eyebrow: "Founding Cohort Investment",
    price: KEY.cohortPrice,
    lead: "The founding cohort investment is $3,500.",
    includesLead: "Enrollment includes:",
    includes: [
      "12-week accelerator",
      "6 live sessions",
      "Shay Labs Founder Email Circle",
      "supplier introductions",
      "manufacturer-readiness guidance",
      "launch-readiness roadmap",
      "initial formulation setup for one approved hero product, a $2,500 value",
    ],
    paymentNote: "Payment options may be available for accepted applicants.",
    paymentPlanLabel: "Suggested payment plan:",
    paymentPlan: "$1,500 deposit plus 2 monthly payments of $1,000.",
    dates: [
      { label: "Length", value: KEY.length },
      { label: "Start date", value: KEY.startDate },
      { label: "Applications close", value: `${KEY.applicationClose}, or when seats are filled` },
    ],
  },
  notIncludedLead: "The accelerator fee does not include:",
  notIncluded: [
    "production inventory",
    "packaging",
    "labels",
    "components",
    "samples unless separately quoted",
    "formula revisions unless separately quoted",
    "testing",
    "certifications",
    "freight",
    "legal services",
    "regulatory services",
    "website design",
    "paid advertising",
    "influencer marketing",
    "guaranteed sales",
    "guaranteed retail placement",
    "done-for-you launch execution",
  ],
} as const;

export const ROADMAP = {
  eyebrow: "Inside the Program",
  headline: "The 12-Week Roadmap",
  intro:
    "A guided path from a raw product idea to a manufacturer-ready plan — structured month by month so you always know the next step.",
  months: [
    {
      label: "Month 1",
      title: "Product and Brand Refinement",
      focus: "Clarify the product concept, target customer, product promise, and brand direction.",
      topics: [
        "product concept refinement",
        "hero product strategy",
        "target customer clarity",
        "product promise",
        "competitor positioning",
        "category fit",
        "creating a clearer product direction",
      ],
      deliverable: "A refined product concept and brand direction.",
    },
    {
      label: "Month 2",
      title: "Formulation, Packaging, and Supplier Readiness",
      focus: "Prepare the product idea for formulation, packaging, components, supplier conversations, and manufacturer intake.",
      topics: [
        "formulation direction",
        "ingredient preferences",
        "product format",
        "texture, scent, color, and performance goals",
        "packaging direction",
        "component planning",
        "label and component supplier introductions",
        "manufacturer intake preparation",
        "MOQ and production planning",
      ],
      deliverable: "A product development brief and supplier roadmap.",
    },
    {
      label: "Month 3",
      title: "Manufacturing and Launch Readiness",
      focus: "Prepare for the next stage of production and launch.",
      topics: [
        "production planning",
        "sample review process",
        "cost expectations",
        "pricing and margin basics",
        "launch timeline",
        "sales channel considerations",
        "pre-launch checklist",
        "next steps for manufacturing",
      ],
      deliverable: "A manufacturer-ready product plan and 30/60/90-day launch-readiness roadmap.",
    },
  ],
} as const;

export const FORMULATION = {
  eyebrow: "Main Value Hook",
  headline: "Initial Formulation Setup Included, a $2,500 Value",
  copy: [
    "Accepted participants receive initial formulation setup for one approved hero product through the Shay Labs manufacturing partner network.",
    "This helps move the founder's product idea from concept into a clearer formulation-ready direction with professional intake and setup support.",
  ],
  mayIncludeLead: "Formulation setup may include:",
  mayInclude: [
    "product intake",
    "product type review",
    "ingredient direction",
    "texture, scent, color, and performance goal discussion",
    "initial formulation setup through a manufacturing partner",
    "manufacturer handoff support",
  ],
  // Verbatim scope language required by the brief.
  scope:
    "Initial formulation setup is included for one approved hero product. Additional products, advanced R&D, samples, revisions, testing, packaging, labels, components, production, freight, certifications, and inventory are separate.",
} as const;

export const OPERATOR = {
  eyebrow: "Who's Behind It",
  headline: "Led by an Operator, Not a Course Creator",
  paragraphs: [
    "Shay Labs is led by Tim Tierney, an operator who has launched 100+ products, generated $30M+ in product sales, exited a company to private equity, and helped build a brand that ranked #617 on the Inc. 5000 list with a 760% growth rate.",
    "The Shay Labs Beauty Brand Accelerator was built from real-world product, supplier, packaging, launch, and manufacturing experience — not theory.",
    "After years of building, launching, scaling, and selling products, Tim saw the same problem repeatedly:",
    "Many beauty founders have a product idea, but they are not actually ready for manufacturing yet.",
  ],
  observations: [
    "They may not have a clear product brief.",
    "They may not understand MOQ, packaging, components, formulation direction, supplier requirements, claims, pricing, or launch costs.",
    "They may be asking manufacturers for quotes before their product concept is ready.",
  ],
  closing: [
    "The accelerator was created to help solve that gap.",
    "Its goal is to help founders refine their product idea, prepare for formulation, connect with trusted supplier and manufacturing partners, and move toward production with a clearer, more realistic roadmap.",
  ],
} as const;

export const PARTNER_NETWORK = {
  eyebrow: "The Network",
  headline: "Manufacturing Access Without the Guesswork",
  // Verbatim business-model language required by the brief.
  paragraphs: [
    "Shay Labs has evolved from a single-facility manufacturing model into a guided product development and manufacturing partner network.",
    "Through trusted manufacturing, formulation, packaging, label, and component partners, Shay Labs helps founders prepare their product concepts, understand supplier needs, and move toward production with a clearer plan.",
    "If you are already production-ready and prepared to order 10,000+ units, you may be able to skip the accelerator and request a manufacturing partner review.",
  ],
} as const;

export const EMAIL_CIRCLE = {
  eyebrow: "Support Model",
  headline: "Shay Labs Founder Email Circle",
  paragraphs: [
    "Founding cohort members receive access to the Shay Labs Founder Email Circle during the 12-week program.",
    "This email-based support system includes weekly action steps, resources, Q&A support, supplier guidance, manufacturer-readiness prompts, and progress reminders.",
    "It is designed to keep founders moving through the program without needing another platform, app, or community login.",
  ],
} as const;

export const WHO_FOR = {
  eyebrow: "Fit",
  headline: "Who the Accelerator Is For",
  lead: "This program is for founders who:",
  bullets: [
    "already have a beauty product idea",
    "want to create a skincare, haircare, body care, or personal care product",
    "need help preparing for formulation and manufacturing",
    "want access to vetted supplier and manufacturing partners",
    "are prepared to invest in building a real product",
    "want a clearer path before spending money on production",
    "understand that production, packaging, labels, testing, samples, and inventory are separate",
  ],
} as const;

export const WHO_SKIP = {
  eyebrow: "The Other Path",
  headline: "Who Should Skip the Accelerator",
  body: "If a visitor already has their formula, product specs, packaging direction, production budget, and is prepared to order 10,000+ units, they should skip the accelerator application and request a manufacturing partner review.",
  notForLead: "The accelerator is not for people who:",
  notFor: [
    "are casually thinking about starting a brand",
    "do not have a product idea yet",
    "are not prepared to invest in product development",
    "expect production, packaging, labels, testing, or inventory to be included",
    "want guaranteed sales or guaranteed retail placement",
    "want someone else to build the entire business for them",
    "are already production-ready with a 10,000+ unit order",
  ],
  cta: CTA.manufacturing,
  href: ROUTES.manufacturing,
} as const;

export const FAQ = {
  eyebrow: "Questions",
  headline: "Frequently Asked Questions",
  items: [
    {
      q: "Does Shay Labs manufacture products directly?",
      a: "Shay Labs now operates through a product development and manufacturing partner network. We help founders prepare for production and connect with trusted manufacturing, formulation, packaging, label, and component partners where appropriate.",
    },
    {
      q: "Is formulation included?",
      a: "Initial formulation setup is included for one approved hero product through our manufacturing partner network. Additional products, samples, revisions, advanced R&D, testing, production, packaging, labels, components, and inventory are separate.",
    },
    {
      q: "Will I have a finished product after 12 weeks?",
      a: "The goal of the accelerator is to help you create a manufacturer-ready product plan, not to guarantee a finished product ready for sale. Production timelines depend on formulation, sampling, testing, packaging, suppliers, and manufacturing requirements.",
    },
    {
      q: "Do I need a product idea already?",
      a: "Yes. This program is best for founders who already have a product idea and need help refining it, preparing it for formulation, and understanding the path toward manufacturing.",
    },
    {
      q: "Are production costs included?",
      a: "No. Production, packaging, labels, components, samples, testing, freight, certifications, and inventory are separate from the accelerator fee.",
    },
    {
      q: "Is this a course or a done-with-you program?",
      a: "It is a guided accelerator with live sessions, email-based support, supplier introductions, formulation setup for one approved hero product, and structured action steps.",
    },
    {
      q: "Can I skip the accelerator?",
      a: "Yes, if you are already production-ready. This means you have your formula, product specs, packaging direction, budget, and timeline ready, and you are prepared to place an order of 10,000+ units. If you are not yet at that stage, the Beauty Brand Accelerator is likely the better starting point.",
    },
    {
      q: "What if I have a product idea but no formula yet?",
      a: "You should apply for the Beauty Brand Accelerator. The accelerator includes initial formulation setup for one approved hero product and helps you prepare for manufacturing.",
    },
    {
      q: "What if I want to order fewer than 10,000 units?",
      a: "You may still apply, but you may be better suited for the accelerator unless a manufacturing partner can support your order size.",
    },
    {
      q: "Is the manufacturing partner review the same as the accelerator?",
      a: "No. The manufacturing partner review is for production-ready brands. The accelerator is for founders who need help refining their product idea, preparing for formulation, and becoming manufacturer-ready.",
    },
    {
      q: "Do I get a call before enrolling?",
      a: "Qualified applicants may be invited to schedule a 30-minute Application Review Call after submitting the application. The call is used to determine program fit and answer enrollment questions.",
    },
    {
      q: "What happens after the accelerator?",
      a: "Qualified participants may be invited into the Beauty Brand Launch Sprint, a separate next-stage program designed to help founders prepare for market launch.",
    },
  ],
} as const;

export const FINAL_CTA = {
  eyebrow: "Apply Today",
  headline: "Ready to Build a Manufacturer-Ready Plan?",
  body: "The Shay Labs Beauty Brand Accelerator founding cohort begins July 31, 2026. Applications close July 24, 2026, or when seats are filled.",
  // Brief: calendar link is gated behind application review and never public.
  callNote:
    "Qualified applicants may be invited to schedule a 30-minute Application Review Call after submitting the application.",
  primaryCta: CTA.apply,
  secondaryCta: CTA.manufacturing,
} as const;

// Verbatim disclaimer required by the brief.
export const DISCLAIMER =
  "Shay Labs provides education, guidance, supplier access, manufacturer-readiness support, and product development direction. Shay Labs does not provide legal or regulatory advice and does not guarantee product launch, sales, retail placement, manufacturing approval, or business results. Production, packaging, labels, components, samples, testing, certifications, freight, inventory, and launch expenses are separate from the accelerator fee.";

// Exact on-screen confirmation messages required by the brief.
export const CONFIRMATIONS = {
  accelerator: {
    title: "Application received",
    message:
      "Thanks for applying to the Shay Labs Beauty Brand Accelerator. We'll review your application to determine whether the founding cohort is the right fit for your current stage, product idea, and goals. If your application looks like a potential fit, we'll send you a link to schedule a 30-minute Application Review Call.",
    nextSteps: [
      "We review your application.",
      "If it looks like a potential fit, we'll email you a link to schedule a 30-minute Application Review Call.",
      "On the call, we confirm fit and answer your enrollment questions.",
      "Accepted applicants receive payment instructions, then onboarding.",
    ],
  },
  manufacturing: {
    title: "Production details received",
    message:
      "Thanks for submitting your production details to Shay Labs. We'll review your information to determine whether you are ready for a manufacturing partner conversation. This path is intended for brands that already have product specs, formula direction, packaging direction, production budget, and are prepared to order 10,000+ units.",
    nextSteps: [
      "We review your production details.",
      "If you're production-ready, we'll reach out about a manufacturing partner conversation.",
      "If you're not yet production-ready, we may recommend the Beauty Brand Accelerator as the better next step.",
    ],
  },
} as const;
