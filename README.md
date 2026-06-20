# Shay Labs — Beauty Brand Accelerator

The Shay Labs website, repositioned around the **Shay Labs Beauty Brand Accelerator** —
a 12-week, operator-led program that helps beauty founders turn a product idea into a
manufacturer-ready launch plan. Production-ready brands (10,000+ unit intent) can skip the
accelerator and request a manufacturing partner review.

Built with **Next.js 14 (App Router) + TypeScript + Tailwind CSS**.

---

## Quick start

```bash
npm install
npm run dev          # http://localhost:3000
```

Other scripts:

```bash
npm run build             # production build
npm start                 # run the production build
npm run check:compliance  # scan public copy for forbidden phrases (see below)
```

---

## What's here

```
app/
  layout.tsx                 # fonts (Fraunces + Inter), header/footer, metadata
  page.tsx                   # homepage — 12 sections in the brief's order
  apply/page.tsx             # Accelerator Application form
  manufacturing-review/page.tsx  # Manufacturing Partner Review form
  api/apply/route.ts             # POST → validate, store, tag, score, notify
  api/manufacturing-review/route.ts
components/
  ui/      # Button, Section, Container, Eyebrow, Logo, Reveal, Disclaimer
  site/    # Header (sticky, responsive), Footer (disclaimer)
  home/    # one component per homepage section
  forms/   # SchemaForm — schema-driven, accessible, with on-screen confirmation
lib/
  content.ts   # SINGLE SOURCE OF TRUTH for all public copy
  forms.ts     # form field schemas (shared by UI + API validation)
  validate.ts  # shared validation (client + server)
  scoring.ts   # internal triage / routing (brief scoring rules)
  leads.ts     # store + tag + notify a new lead (the v1 "backend")
scripts/
  check-compliance.mjs   # guardrail: forbidden-phrase scan
public/images/           # Tim Tierney headshot, Inc. 5000 plaque
```

**`lib/content.ts` is the source of truth.** Every public string lives there, drawn verbatim
from the project brief. Edit copy there and it updates everywhere. The form questions/options
live in `lib/forms.ts` and drive both the rendered form and the server-side validation, so the
two can never drift.

---

## The two paths

| | Accelerator | Manufacturing Partner Review |
|---|---|---|
| For | Founders with an idea who need help to become manufacturer-ready | Production-ready brands ordering 10,000+ units |
| CTA | **Apply for the Beauty Brand Accelerator** (dominant) | **Request Manufacturing Partner Review** (secondary) |
| Form | `/apply` | `/manufacturing-review` |
| Lead tag | `Shay Labs Accelerator Lead` | `Shay Labs Manufacturing Review Lead` |

CTA priority is roughly 80% accelerator / 15% manufacturing review, per the brief.

---

## Form submission & lead automation (v1)

On submit, each form:

1. **Validates** required fields (client-side, then again server-side from the same schema).
2. **Stores** the lead — appended to `./data/leads.jsonl` (gitignored).
3. **Tags** it with the correct lead type and an initial review status.
4. **Scores / routes** it (`lib/scoring.ts`) as a first-pass triage aid for the reviewer.
5. **Notifies** the internal team — console + `./data/notifications.log`, and an optional
   webhook POST if `LEAD_WEBHOOK_URL` is set.
6. Shows the **exact confirmation message** from the brief on screen.

### Wiring a real CRM / email (TODOs)

The v1 uses file storage so it works with zero config. Integration seams are marked in code:

- `lib/leads.ts` — `TODO(crm)`: replace file storage with a CRM/contact create; point the
  webhook at the real intake URL. `TODO(email)`: send the applicant confirmation email and the
  internal notification once an email provider (Resend/Postmark/SendGrid) is added.
- `lib/scoring.ts` — `TODO(crm)`: send scores/route hints to the CRM and drive automations.

Copy `.env.example` → `.env.local` and fill in `LEAD_WEBHOOK_URL`, `INTERNAL_NOTIFY_EMAIL`,
`FROM_EMAIL`, and `APPLICATION_REVIEW_CALENDAR_LINK`.

---

## The gated Application Review Call

The 30-minute **Application Review Call** calendar link is **never rendered publicly.** The
flow is: apply → manual review → qualified applicants are emailed the calendar link → call →
payment instructions → onboarding. The link is stored in
`APPLICATION_REVIEW_CALENDAR_LINK` for the review/automation step only.

---

## Compliance guardrails

The brief requires that public copy never says or implies certain things. `lib/content.ts`
documents the full list, and `npm run check:compliance` hard-fails on the unambiguous ones
(`Shade Labs`, `free formulation`, `free consultation`, `in-house manufacturing`, `our facility`,
`FDA/MoCRA approved`, `unlimited formulation/consulting/revisions`). The verbatim disclaimer and
the formulation scope sentence render in the footer and on both form pages.

> Shay Labs has evolved from a single-facility manufacturing model into a guided product
> development and manufacturing partner network — it does not position itself as currently
> manufacturing in-house.

---

## Notes

- `data/` holds runtime lead storage for v1 and is gitignored; nothing sensitive is committed.
- Images: `public/images/tim-tierney.jpg` and `public/images/inc-5000.png`.
- Deploy target: any Node host. Vercel works out of the box (`npm run build`). The API routes
  use the Node runtime for file storage; swap to a database/CRM before scaling.
