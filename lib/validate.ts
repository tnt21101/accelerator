import { type FormSchema, allFields } from "./forms";

export interface ValidationResult {
  ok: boolean;
  errors: Record<string, string>;
  /** Cleaned string map of known fields only (unknown keys are dropped). */
  clean: Record<string, string>;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Validate a raw submission against a form schema. Shared by the client form
 * and the API route so the rules are identical on both sides.
 */
export function validateSubmission(schema: FormSchema, raw: Record<string, unknown>): ValidationResult {
  const errors: Record<string, string> = {};
  const clean: Record<string, string> = {};

  for (const field of allFields(schema)) {
    const value = typeof raw[field.name] === "string" ? (raw[field.name] as string).trim() : "";
    clean[field.name] = value;

    if (field.required && value === "") {
      errors[field.name] = "This field is required.";
      continue;
    }
    if (value === "") continue; // optional + empty → fine

    if (field.type === "email" && !EMAIL_RE.test(value)) {
      errors[field.name] = "Please enter a valid email address.";
    }
    if ((field.type === "radio" || field.type === "select") && field.options && !field.options.includes(value)) {
      errors[field.name] = "Please choose one of the listed options.";
    }
    if (field.type === "number") {
      const num = Number(value);
      if (Number.isNaN(num)) {
        errors[field.name] = "Please enter a number.";
      } else if (field.integer && !Number.isInteger(num)) {
        errors[field.name] = "Please enter a whole number.";
      } else if (typeof field.min === "number" && num < field.min) {
        errors[field.name] = `Please enter a number of ${field.min} or more.`;
      }
    }
  }

  return { ok: Object.keys(errors).length === 0, errors, clean };
}
