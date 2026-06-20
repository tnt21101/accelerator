import { promises as fs } from "fs";
import path from "path";
import { scoreAccelerator, scoreManufacturing } from "./scoring";

/**
 * Lead intake "backend" for the v1 build.
 *
 * With no CRM connected yet, every submission is:
 *   1. validated (in the API route),
 *   2. persisted to ./data/leads.jsonl (append-only, gitignored),
 *   3. tagged with the correct lead type + initial review status,
 *   4. scored/routed (lib/scoring.ts) for the internal reviewer,
 *   5. notified to the internal team (console + log file, and an optional
 *      webhook POST if LEAD_WEBHOOK_URL is set).
 *
 * Each integration seam below is marked TODO(crm)/TODO(email) so a real CRM,
 * email provider, or automation platform can be wired in without touching the
 * form UI or API contract.
 */

export type LeadType = "accelerator" | "manufacturing";

export const LEAD_TAGS: Record<LeadType, string> = {
  accelerator: "Shay Labs Accelerator Lead",
  manufacturing: "Shay Labs Manufacturing Review Lead",
};

export const INITIAL_STATUS: Record<LeadType, string> = {
  accelerator: "New Accelerator Applicant",
  manufacturing: "New Manufacturing Review Lead",
};

export interface LeadRecord {
  id: string;
  type: LeadType;
  tag: string;
  status: string;
  createdAt: string;
  triage: ReturnType<typeof scoreAccelerator> | ReturnType<typeof scoreManufacturing>;
  contact: { name: string; email: string; phone: string; businessName?: string };
  data: Record<string, string>;
}

const DATA_DIR = path.join(process.cwd(), "data");
const LEADS_FILE = path.join(DATA_DIR, "leads.jsonl");
const NOTIFY_LOG = path.join(DATA_DIR, "notifications.log");

function makeId(type: LeadType): string {
  const rand = Math.random().toString(36).slice(2, 8);
  return `${type === "accelerator" ? "acc" : "mfg"}_${Date.now().toString(36)}${rand}`;
}

async function appendFile(file: string, line: string): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.appendFile(file, line, "utf8");
}

/** Build, store, tag, score, and notify for a new lead. Returns the record. */
export async function processLead(type: LeadType, data: Record<string, string>): Promise<LeadRecord> {
  const triage = type === "accelerator" ? scoreAccelerator(data) : scoreManufacturing(data);

  const record: LeadRecord = {
    id: makeId(type),
    type,
    tag: LEAD_TAGS[type],
    status: INITIAL_STATUS[type],
    createdAt: new Date().toISOString(),
    triage,
    contact: {
      name: [data.firstName, data.lastName].filter(Boolean).join(" ").trim(),
      email: data.email ?? "",
      phone: data.phone ?? "",
      businessName: data.businessName || undefined,
    },
    data,
  };

  // (2) Persist. TODO(crm): replace file storage with a CRM/contact create.
  try {
    await appendFile(LEADS_FILE, JSON.stringify(record) + "\n");
  } catch (err) {
    console.error("[leads] failed to persist lead", record.id, err);
  }

  // (5) Notify the internal team.
  await notifyInternalTeam(record);

  // Applicant confirmation is shown on-screen by the form; an email copy can be
  // sent here once an email provider is wired.
  // TODO(email): send confirmation email to record.contact.email using the
  // verbatim copy in lib/content.ts CONFIRMATIONS[type].

  return record;
}

async function notifyInternalTeam(record: LeadRecord): Promise<void> {
  const summary =
    `[lead] ${record.tag} | ${record.status} | ${record.contact.name || "(no name)"} <${record.contact.email}> ` +
    `| triage=${record.triage.suggestedStatus} (${record.triage.routeNote})`;

  // Always log to console + a local log file so nothing is lost in v1.
  console.log(summary);
  try {
    await appendFile(NOTIFY_LOG, `${record.createdAt} ${summary}\n`);
  } catch {
    /* non-fatal */
  }

  // Optional: forward to a webhook (Slack incoming webhook, Zapier/Make catch
  // hook, or a CRM intake URL). Set LEAD_WEBHOOK_URL in the environment.
  // TODO(crm): point this at the real intake endpoint.
  const webhook = process.env.LEAD_WEBHOOK_URL;
  if (webhook) {
    try {
      await fetch(webhook, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ text: summary, lead: record }),
      });
    } catch (err) {
      console.error("[leads] webhook notify failed", err);
    }
  }

  // TODO(email): also email INTERNAL_NOTIFY_EMAIL once an email provider is set.
}
