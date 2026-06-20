import { NextResponse } from "next/server";
import { MANUFACTURING_FORM } from "@/lib/forms";
import { validateSubmission } from "@/lib/validate";
import { processLead } from "@/lib/leads";
import { CONFIRMATIONS } from "@/lib/content";

// File-based lead storage uses the Node runtime.
export const runtime = "nodejs";

export async function POST(request: Request) {
  let raw: Record<string, unknown>;
  try {
    raw = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request body." }, { status: 400 });
  }

  const { ok, errors, clean } = validateSubmission(MANUFACTURING_FORM, raw);
  if (!ok) {
    return NextResponse.json({ ok: false, errors }, { status: 400 });
  }

  try {
    const lead = await processLead("manufacturing", clean);
    return NextResponse.json({
      ok: true,
      leadId: lead.id,
      tag: lead.tag,
      confirmation: CONFIRMATIONS.manufacturing,
    });
  } catch (err) {
    console.error("[api/manufacturing-review] failed", err);
    return NextResponse.json(
      { ok: false, error: "Something went wrong submitting your request. Please try again." },
      { status: 500 },
    );
  }
}
