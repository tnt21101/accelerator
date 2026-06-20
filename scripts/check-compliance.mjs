#!/usr/bin/env node
/**
 * Compliance guardrail.
 *
 * Scans public-facing copy (lib/content.ts, lib/forms.ts, and everything under
 * app/ and components/) for phrases that the brief says must NEVER appear, and
 * confirms the brand is spelled "Shay Labs" (never "Shade Labs").
 *
 * Comments are stripped before scanning so the documented guardrail list in
 * lib/content.ts does not trip the check. Contextual phrases like "guaranteed
 * sales" are intentionally NOT hard-failed here because they have a legitimate
 * use in the explicit "not included" exclusion list — those are covered by the
 * human/agent review pass instead.
 *
 * Run: npm run check:compliance
 */
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, extname } from "node:path";

const ROOT = process.cwd();
const SCAN_DIRS = ["app", "components"];
const SCAN_FILES = ["lib/content.ts", "lib/forms.ts"];

// Phrases with NO legitimate use anywhere on the public site.
const FORBIDDEN = [
  "shade labs",
  "free formulation",
  "free consultation",
  "in-house manufacturing",
  "our facility",
  "fda approved",
  "fda-approved",
  "mocra approved",
  "mocra-approved",
  "unlimited formulation",
  "unlimited consulting",
  "unlimited revisions",
];

function stripComments(src) {
  // remove block comments
  let out = src.replace(/\/\*[\s\S]*?\*\//g, "");
  // remove whole-line comments (// ... or JSDoc * lines)
  out = out
    .split("\n")
    .filter((line) => {
      const t = line.trim();
      return !t.startsWith("//") && !t.startsWith("*");
    })
    .join("\n");
  return out;
}

function walk(dir, acc) {
  for (const entry of readdirSync(dir)) {
    const p = join(dir, entry);
    const s = statSync(p);
    if (s.isDirectory()) walk(p, acc);
    else if ([".ts", ".tsx"].includes(extname(p))) acc.push(p);
  }
}

const files = [...SCAN_FILES.map((f) => join(ROOT, f))];
for (const d of SCAN_DIRS) {
  try {
    walk(join(ROOT, d), files);
  } catch {
    /* dir may not exist */
  }
}

const offenses = [];
let sawShayLabs = false;

for (const file of files) {
  let raw;
  try {
    raw = readFileSync(file, "utf8");
  } catch {
    continue;
  }
  const text = stripComments(raw).toLowerCase();
  if (text.includes("shay labs")) sawShayLabs = true;
  for (const phrase of FORBIDDEN) {
    if (text.includes(phrase)) {
      offenses.push({ file: file.replace(ROOT + "/", ""), phrase });
    }
  }
}

if (offenses.length > 0) {
  console.error("✖ Compliance check FAILED — forbidden phrases found:\n");
  for (const o of offenses) console.error(`   ${o.file}: "${o.phrase}"`);
  console.error("");
  process.exit(1);
}

if (!sawShayLabs) {
  console.error('✖ Compliance check FAILED — brand string "Shay Labs" not found in copy.');
  process.exit(1);
}

console.log("✓ Compliance check passed — no forbidden phrases; brand is \"Shay Labs\".");
