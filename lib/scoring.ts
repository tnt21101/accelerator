/**
 * Internal triage helpers — NOT shown to applicants.
 *
 * Implements the brief's "Internal Applicant Scoring", "Applicant Routing",
 * and "Manufacturing Review Routing Logic" as a deterministic first pass that
 * a human reviewer can override. The output is attached to each stored lead
 * and included in the internal team notification so review/CRM automation can
 * decide the next step (e.g. whether to send the gated Application Review Call
 * calendar link).
 *
 * TODO(crm): when a real CRM is connected, send these scores/route hints with
 * the contact record and use them to drive list assignment + automations.
 */

type Data = Record<string, string>;

const oneOf = (v: string | undefined, ...opts: string[]) => !!v && opts.includes(v);
const len = (v: string | undefined) => (v ?? "").trim().length;

export interface AcceleratorScore {
  total: number;
  breakdown: Record<string, number>;
  tier: "priority" | "possible" | "nurture" | "not-a-fit";
  /** Suggested CRM status (see brief "Suggested CRM Statuses"). */
  suggestedStatus: string;
  routeNote: string;
  /** Eligible to be SENT the gated Application Review Call calendar link. */
  calendarLinkEligible: boolean;
  suggestManufacturingReview: boolean;
}

/** Score an accelerator application 1–5 across 7 dimensions (max 35). */
export function scoreAccelerator(d: Data): AcceleratorScore {
  // Product Clarity (1 vague / 3 clear category / 5 clear product+customer+direction)
  const descRichness = len(d.productDescription) + len(d.productAudience) + len(d.productProblem);
  let productClarity = 1;
  if (d.productType && len(d.productDescription) > 0) productClarity = 3;
  if (descRichness >= 180 && len(d.productAudience) >= 20 && len(d.productProblem) >= 20) productClarity = 5;

  // Budget Readiness (1 no budget / 3 can afford accelerator, unclear production / 5 both)
  let budgetReadiness = 3;
  if (oneOf(d.investReady, "No")) budgetReadiness = 1;
  else if (oneOf(d.investReady, "Maybe, I need more information")) budgetReadiness = 2;
  else if (oneOf(d.productionBudget, "$10,000 to $25,000", "$25,000+", "$5,000 to $10,000")) budgetReadiness = 5;
  else if (oneOf(d.productionBudget, "under $2,500", "not sure yet")) budgetReadiness = 3;

  // Timeline (1 no urgency / 3 within 6–12mo / 5 within 3–6mo)
  let timeline = 1;
  if (oneOf(d.launchTimeline, "within 3 months", "3 to 6 months")) timeline = 5;
  else if (oneOf(d.launchTimeline, "6 to 12 months")) timeline = 3;

  // Category Fit (1 outside network / 3 possible / 5 strong fit)
  let categoryFit = 3;
  if (oneOf(d.productType, "skincare", "haircare", "body care", "personal care", "men's grooming")) categoryFit = 5;
  else if (oneOf(d.productType, "other")) categoryFit = 3;

  // Founder Seriousness (1 curious / 3 interested but unsure / 5 committed)
  let seriousness = 3;
  if (oneOf(d.investReady, "No")) seriousness = 1;
  else if (oneOf(d.investReady, "Maybe, I need more information")) seriousness = 3;
  else if (
    oneOf(d.investReady, "Yes", "Yes, if a payment plan is available") &&
    oneOf(d.weeklyHours, "3 to 5 hours", "5 to 10 hours", "10+ hours")
  ) {
    seriousness = 5;
  }

  // Manufacturing Potential (1 unlikely / 3 possible future / 5 strong opportunity)
  let manufacturingPotential = 3;
  if (oneOf(d.productionBudget, "$10,000 to $25,000", "$25,000+")) manufacturingPotential = 5;
  else if (oneOf(d.productionBudget, "$5,000 to $10,000")) manufacturingPotential = 4;
  else if (oneOf(d.productionBudget, "under $2,500")) manufacturingPotential = 2;
  if (oneOf(d.openToPartners, "no")) manufacturingPotential = Math.min(manufacturingPotential, 2);

  // Support Burden (1 high-maintenance/unrealistic / 3 normal / 5 clear, realistic, coachable)
  let supportBurden = 3;
  if (oneOf(d.doneForYouExpectation, "I need done-for-you help")) supportBurden = 1;
  else if (oneOf(d.costsAcknowledge, "No")) supportBurden = 2;
  else if (
    oneOf(d.doneForYouExpectation, "No, I understand this is a guided accelerator") &&
    oneOf(d.costsAcknowledge, "Yes") &&
    oneOf(d.openToPartners, "yes")
  ) {
    supportBurden = 5;
  }

  const breakdown = {
    productClarity,
    budgetReadiness,
    timeline,
    categoryFit,
    seriousness,
    manufacturingPotential,
    supportBurden,
  };
  const total = Object.values(breakdown).reduce((a, b) => a + b, 0);

  // Hard gate: never treat someone who plainly won't invest as priority,
  // regardless of score (brief: "Do not send the calendar link to applicants
  // who clearly say they are not prepared to invest.").
  const notPreparedToInvest = oneOf(d.investReady, "No");

  let tier: AcceleratorScore["tier"];
  if (total >= 30 && !notPreparedToInvest) tier = "priority";
  else if (total >= 23 && !notPreparedToInvest) tier = "possible";
  else if (total >= 16) tier = "nurture";
  else tier = "not-a-fit";

  const statusByTier: Record<AcceleratorScore["tier"], string> = {
    priority: "Priority Applicant",
    possible: "Possible Fit",
    nurture: "Nurture",
    "not-a-fit": "Not a Fit",
  };
  const routeByTier: Record<AcceleratorScore["tier"], string> = {
    priority: "Send Application Review Call calendar link, or invite directly to enrollment if clearly qualified.",
    possible: "Manual review. May send calendar link, ask follow-up questions, or waitlist.",
    nurture: "Send educational content, readiness checklist, or waitlist for a future cohort.",
    "not-a-fit": "Politely decline or route to free resources.",
  };

  return {
    total,
    breakdown,
    tier,
    suggestedStatus: statusByTier[tier],
    routeNote: routeByTier[tier],
    calendarLinkEligible: tier === "priority" || tier === "possible",
    suggestManufacturingReview:
      oneOf(d.formulaStatus, "I have a finalized formula") &&
      oneOf(d.packagingStatus, "I already have packaging selected"),
  };
}

export interface ManufacturingFit {
  tier: "strong" | "possible" | "not-ready";
  suggestedStatus: string;
  routeNote: string;
  suggestAccelerator: boolean;
}

/** Triage a manufacturing review submission (brief "Manufacturing Review Routing Logic"). */
export function scoreManufacturing(d: Data): ManufacturingFit {
  const units10kPlus = oneOf(
    d.orderQuantity,
    "10,000 to 24,999 units",
    "25,000 to 50,000 units",
    "50,000+ units",
  );
  const units5to10k = oneOf(d.orderQuantity, "5,000 to 9,999 units");
  const underReady = oneOf(d.orderQuantity, "Under 5,000 units");

  const formulaReady = oneOf(d.formulaStatus, "yes", "near-final formula");
  const noFormula = oneOf(d.formulaStatus, "no", "not sure");
  const packagingKnown = oneOf(d.packagingStatus, "yes", "in progress");
  const noPackaging = oneOf(d.packagingStatus, "no");
  const budgetReady = oneOf(
    d.productionBudget,
    "$10,000 to $25,000",
    "$25,000 to $50,000",
    "$50,000 to $100,000",
    "$100,000+",
  );
  const clearTimeline = !!d.desiredLaunchTimeline && d.desiredLaunchTimeline !== "not sure";

  let tier: ManufacturingFit["tier"];
  if (units10kPlus && formulaReady && packagingKnown && budgetReady && clearTimeline) {
    tier = "strong";
  } else if (underReady || (noFormula && noPackaging)) {
    tier = "not-ready";
  } else {
    tier = "possible";
  }

  const map: Record<ManufacturingFit["tier"], { status: string; note: string }> = {
    strong: { status: "Production-Ready", note: "Send to manufacturing partner review." },
    possible: { status: "Possible Production Fit", note: "Manual review. May route to manufacturing partner or accelerator." },
    "not-ready": { status: "Not Production-Ready", note: "Route to Beauty Brand Accelerator." },
  };

  return {
    tier,
    suggestedStatus: map[tier].status,
    routeNote: map[tier].note,
    suggestAccelerator: tier === "not-ready" || oneOf(d.acceleratorInterest, "Yes") || (!units10kPlus && !oneOf(d.acceleratorInterest, "No")),
  };
}
