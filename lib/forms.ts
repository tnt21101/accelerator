/**
 * Form schemas — the single source of truth for both form paths.
 *
 * Both the client form UI (components/forms/*) and the server-side API
 * validators (app/api/*) render and validate from THESE definitions, so the
 * questions, options, and required fields can never drift apart.
 *
 * Questions and option sets are taken verbatim from the project brief
 * ("Accelerator Application Form" and "Manufacturing Partner Review Form").
 */

export type FieldType =
  | "text"
  | "email"
  | "tel"
  | "url"
  | "number"
  | "textarea"
  | "radio"
  | "select";

export interface FormField {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  options?: readonly string[];
  placeholder?: string;
  help?: string;
  rows?: number;
  /** Render at half column width on wide screens (used for short text inputs). */
  half?: boolean;
  /** Highlight as a key qualifying question. */
  qualifying?: boolean;
  /** For number fields: minimum allowed value. */
  min?: number;
  /** For number fields: require a whole number. */
  integer?: boolean;
}

export interface Fieldset {
  legend: string;
  description?: string;
  fields: readonly FormField[];
}

export interface FormSchema {
  id: "accelerator" | "manufacturing";
  fieldsets: readonly Fieldset[];
}

/* -------------------------------------------------------------------------- */
/* Accelerator Application Form                                               */
/* -------------------------------------------------------------------------- */

export const ACCELERATOR_FORM: FormSchema = {
  id: "accelerator",
  fieldsets: [
    {
      legend: "Contact Information",
      fields: [
        { name: "firstName", label: "First name", type: "text", required: true, half: true },
        { name: "lastName", label: "Last name", type: "text", required: true, half: true },
        { name: "email", label: "Email", type: "email", required: true, half: true },
        { name: "phone", label: "Phone", type: "tel", required: true, half: true },
        { name: "businessName", label: "Business name", type: "text", half: true, help: "If applicable" },
        { name: "website", label: "Website or social media", type: "text", half: true, help: "If available" },
        { name: "cityState", label: "City and state", type: "text", required: true, half: true },
      ],
    },
    {
      legend: "Your Product",
      fields: [
        {
          name: "founderStage",
          label: "Which best describes where you are right now?",
          type: "radio",
          required: true,
          options: [
            "I have a product idea but have not started development",
            "I have a product concept and need formulation help",
            "I already have a formula and need manufacturing help",
            "I have packaging or branding started",
            "I already sell products and want to launch a new product",
            "Other",
          ],
        },
        {
          name: "productType",
          label: "What type of beauty product are you trying to create?",
          type: "radio",
          required: true,
          options: ["skincare", "haircare", "body care", "personal care", "men's grooming", "other"],
        },
        {
          name: "productDescription",
          label: "Describe your product idea in 2 to 5 sentences.",
          type: "textarea",
          required: true,
          rows: 4,
        },
        { name: "productAudience", label: "Who is the product for?", type: "textarea", required: true, rows: 3 },
        {
          name: "productProblem",
          label: "What problem does the product solve or what result is it designed to support?",
          type: "textarea",
          required: true,
          rows: 3,
        },
      ],
    },
    {
      legend: "Current Readiness",
      fields: [
        {
          name: "formulaStatus",
          label: "Do you currently have a formula?",
          type: "radio",
          required: true,
          options: ["no", "I have a rough idea", "I have a sample formula", "I have a finalized formula", "I am not sure"],
        },
        {
          name: "packagingStatus",
          label: "Do you currently have packaging or components selected?",
          type: "radio",
          required: true,
          options: ["no", "I have ideas only", "I have suppliers in mind", "I already have packaging selected", "I am not sure"],
        },
        {
          name: "brandingStatus",
          label: "Do you currently have branding, logo, or label design?",
          type: "radio",
          required: true,
          options: ["no", "in progress", "yes", "I need help with this later"],
        },
        {
          name: "launchScope",
          label: "Are you planning to launch one hero product first or multiple products?",
          type: "radio",
          required: true,
          options: ["one hero product", "two to three products", "full product line", "not sure yet"],
        },
        {
          name: "launchTimeline",
          label: "What is your ideal timeline for launching?",
          type: "radio",
          required: true,
          options: ["within 3 months", "3 to 6 months", "6 to 12 months", "more than 12 months", "not sure"],
        },
        {
          name: "biggestObstacle",
          label: "What is your biggest obstacle right now?",
          type: "radio",
          required: true,
          options: [
            "formulation",
            "packaging/components",
            "supplier access",
            "manufacturing",
            "budget clarity",
            "branding/positioning",
            "launch strategy",
            "I do not know where to start",
            "other",
          ],
        },
      ],
    },
    {
      legend: "Budget and Commitment",
      fields: [
        {
          name: "investReady",
          label: "The founding cohort investment is $3,500. Are you prepared to invest $3,500 into the accelerator if accepted?",
          type: "radio",
          required: true,
          qualifying: true,
          options: ["Yes", "Yes, if a payment plan is available", "Maybe, I need more information", "No"],
        },
        {
          name: "costsAcknowledge",
          label:
            "Do you understand that production, packaging, labels, components, samples, testing, certifications, freight, inventory, and launch costs are separate from the accelerator fee?",
          type: "radio",
          required: true,
          qualifying: true,
          options: ["Yes", "No", "I need clarification"],
        },
        {
          name: "productionBudget",
          label: "What is your estimated budget for production and launch after the accelerator?",
          type: "radio",
          required: true,
          options: ["under $2,500", "$2,500 to $5,000", "$5,000 to $10,000", "$10,000 to $25,000", "$25,000+", "not sure yet"],
        },
        {
          name: "startDateReady",
          label: "If accepted, are you able to begin the founding cohort on July 31, 2026?",
          type: "radio",
          required: true,
          options: ["yes", "no", "I may need a future cohort"],
        },
        {
          name: "weeklyHours",
          label: "How many hours per week can you realistically commit to the program?",
          type: "radio",
          required: true,
          options: ["1 to 2 hours", "3 to 5 hours", "5 to 10 hours", "10+ hours"],
        },
      ],
    },
    {
      legend: "Expectations",
      fields: [
        {
          name: "successDefinition",
          label: "What would make this program a successful investment for you?",
          type: "textarea",
          required: true,
          rows: 3,
        },
        {
          name: "doneForYouExpectation",
          label: "Are you expecting Shay Labs or its partners to fully launch the business for you?",
          type: "radio",
          required: true,
          options: ["No, I understand this is a guided accelerator", "I need done-for-you help", "I am not sure"],
        },
        {
          name: "openToPartners",
          label:
            "Are you open to working with trusted third-party manufacturing, formulation, packaging, label, and component partners?",
          type: "radio",
          required: true,
          options: ["yes", "no", "I need more information"],
        },
        {
          name: "anythingElse",
          label: "Is there anything else we should know about your product, brand, goals, or current situation?",
          type: "textarea",
          rows: 3,
        },
      ],
    },
  ],
};

/* -------------------------------------------------------------------------- */
/* Manufacturing Partner Review Form                                          */
/* -------------------------------------------------------------------------- */

export const MANUFACTURING_FORM: FormSchema = {
  id: "manufacturing",
  fieldsets: [
    {
      legend: "Contact Information",
      fields: [
        { name: "firstName", label: "First name", type: "text", required: true, half: true },
        { name: "lastName", label: "Last name", type: "text", required: true, half: true },
        { name: "email", label: "Email", type: "email", required: true, half: true },
        { name: "phone", label: "Phone", type: "tel", required: true, half: true },
        { name: "businessName", label: "Business name", type: "text", required: true, half: true },
        { name: "website", label: "Website or social media", type: "text", half: true },
        { name: "cityState", label: "City and state", type: "text", required: true, half: true },
      ],
    },
    {
      legend: "Product Details",
      fields: [
        {
          name: "productCategory",
          label: "Product category",
          type: "select",
          required: true,
          options: [
            "skincare",
            "haircare",
            "body care",
            "personal care",
            "men's grooming",
            "color cosmetics",
            "fragrance",
            "other",
          ],
        },
        { name: "productType", label: "Product type", type: "text", required: true, placeholder: "e.g., serum, cleanser, shampoo, body lotion", half: true },
        { name: "targetFillSize", label: "Target fill size", type: "text", required: true, placeholder: "e.g., 1 oz / 30 mL", half: true },
        { name: "targetUnitCount", label: "Target unit count", type: "text", required: true, placeholder: "e.g., 10,000", half: true },
        { name: "numberOfSkus", label: "Number of SKUs", type: "number", required: true, half: true, min: 1, integer: true },
        { name: "productDescription", label: "Product description", type: "textarea", required: true, rows: 4 },
        {
          name: "desiredLaunchTimeline",
          label: "Desired launch timeline",
          type: "select",
          required: true,
          options: ["within 3 months", "3 to 6 months", "6 to 12 months", "more than 12 months", "not sure"],
        },
      ],
    },
    {
      legend: "Production Readiness",
      fields: [
        {
          name: "formulaStatus",
          label: "Do you currently have a finalized formula?",
          type: "radio",
          required: true,
          options: ["yes", "near-final formula", "rough formula only", "no", "not sure"],
        },
        {
          name: "packagingStatus",
          label: "Do you currently have packaging/components selected?",
          type: "radio",
          required: true,
          options: ["yes", "in progress", "no", "not sure"],
        },
        {
          name: "labelStatus",
          label: "Do you currently have label or artwork files ready?",
          type: "radio",
          required: true,
          options: ["yes", "in progress", "no", "not sure"],
        },
        {
          name: "orderQuantity",
          label: "What quantity are you prepared to order?",
          type: "radio",
          required: true,
          qualifying: true,
          options: [
            "Under 5,000 units",
            "5,000 to 9,999 units",
            "10,000 to 24,999 units",
            "25,000 to 50,000 units",
            "50,000+ units",
          ],
        },
        {
          name: "poReady",
          label: "Are you prepared to place a production order if the manufacturing partner is a fit?",
          type: "radio",
          required: true,
          options: ["yes", "yes, within 30 days", "yes, within 60 to 90 days", "not yet", "unsure"],
        },
      ],
    },
    {
      legend: "Budget",
      fields: [
        {
          name: "productionBudget",
          label: "What is your estimated production budget?",
          type: "radio",
          required: true,
          options: ["under $10,000", "$10,000 to $25,000", "$25,000 to $50,000", "$50,000 to $100,000", "$100,000+", "not sure"],
        },
      ],
    },
    {
      legend: "Fit",
      fields: [
        {
          name: "acceleratorInterest",
          label: "If you are not yet production-ready, would you like to be considered for the Shay Labs Beauty Brand Accelerator?",
          type: "radio",
          required: true,
          options: ["Yes", "No", "Maybe"],
        },
      ],
    },
  ],
};

export const FORMS: Record<FormSchema["id"], FormSchema> = {
  accelerator: ACCELERATOR_FORM,
  manufacturing: MANUFACTURING_FORM,
};

/** Flat list of every field in a schema (across all fieldsets). */
export function allFields(schema: FormSchema): FormField[] {
  return schema.fieldsets.flatMap((fs) => fs.fields);
}
