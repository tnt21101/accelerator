"use client";

import { useState } from "react";
import Link from "next/link";
import { type FormSchema, type FormField } from "@/lib/forms";
import { validateSubmission } from "@/lib/validate";
import { Button } from "@/components/ui/Button";
import { ROUTES } from "@/lib/content";

type Status = "idle" | "submitting" | "success" | "error";

interface Confirmation {
  title: string;
  message: string;
  nextSteps?: readonly string[];
}

export function SchemaForm({
  schema,
  endpoint,
  confirmation,
}: {
  schema: FormSchema;
  endpoint: string;
  confirmation: Confirmation;
}) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState<string>("");
  const [attempted, setAttempted] = useState(false);

  const fieldId = (name: string) => `${schema.id}-${name}`;

  function setValue(name: string, value: string) {
    setValues((v) => ({ ...v, [name]: value }));
    if (attempted) {
      // live-clear an error once the field is corrected
      setErrors((e) => {
        if (!e[name]) return e;
        const next = { ...e };
        delete next[name];
        return next;
      });
    }
  }

  function focusFirstError(errs: Record<string, string>) {
    const first = Object.keys(errs)[0];
    if (!first) return;
    if (typeof document !== "undefined") {
      const el = document.getElementById(fieldId(first));
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
      (el as HTMLElement | null)?.focus?.();
    }
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setAttempted(true);
    setServerError("");

    const { ok, errors: clientErrors } = validateSubmission(schema, values);
    if (!ok) {
      setErrors(clientErrors);
      focusFirstError(clientErrors);
      return;
    }
    setErrors({});

    // Static preview build (GitHub Pages) has no API server — confirm
    // client-side after validation. A real Node/Vercel deploy POSTs to the API.
    if (process.env.NEXT_PUBLIC_STATIC_FORMS === "true") {
      setStatus("success");
      if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    setStatus("submitting");

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(values),
      });
      const json = await res.json().catch(() => ({}));

      if (res.ok && json.ok) {
        setStatus("success");
        if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      if (res.status === 400 && json.errors) {
        setErrors(json.errors);
        setStatus("idle");
        focusFirstError(json.errors);
        return;
      }
      setServerError(json.error || "Something went wrong. Please try again.");
      setStatus("error");
    } catch {
      setServerError("We couldn't reach the server. Please check your connection and try again.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return <SuccessPanel confirmation={confirmation} />;
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-12">
      {schema.fieldsets.map((fs) => (
        <fieldset key={fs.legend} className="border-0 p-0">
          <legend className="mb-6 flex w-full items-baseline gap-3 border-b border-ink/10 pb-3">
            <span className="font-display text-xl font-semibold tracking-tight text-ink">
              {fs.legend}
            </span>
          </legend>
          {fs.description && <p className="mb-6 -mt-3 text-sm text-muted">{fs.description}</p>}
          <div className="grid grid-cols-1 gap-x-6 gap-y-6 sm:grid-cols-2">
            {fs.fields.map((field) => (
              <FieldControl
                key={field.name}
                field={field}
                id={fieldId(field.name)}
                value={values[field.name] ?? ""}
                error={errors[field.name]}
                onChange={(v) => setValue(field.name, v)}
              />
            ))}
          </div>
        </fieldset>
      ))}

      {serverError && (
        <p
          role="alert"
          className="rounded-lg border border-clay/40 bg-clay/10 px-4 py-3 text-sm text-clay-deep"
        >
          {serverError}
        </p>
      )}

      {attempted && Object.keys(errors).length > 0 && (
        <p role="alert" className="text-sm text-clay-deep">
          Please complete the highlighted fields above.
        </p>
      )}

      <div className="flex flex-col gap-4 border-t border-ink/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-md text-xs leading-relaxed text-muted">
          By submitting, you agree to be contacted about your submission. Production, packaging,
          labels, components, samples, testing, certifications, freight, inventory, and launch costs
          are separate.
        </p>
        <Button type="submit" size="lg" disabled={status === "submitting"} className="sm:flex-shrink-0">
          {status === "submitting" ? "Submitting…" : "Submit"}
        </Button>
      </div>
    </form>
  );
}

/* -------------------------------------------------------------------------- */

function FieldControl({
  field,
  id,
  value,
  error,
  onChange,
}: {
  field: FormField;
  id: string;
  value: string;
  error?: string;
  onChange: (v: string) => void;
}) {
  const isWide = field.type === "textarea" || field.type === "radio" || field.type === "select" || !field.half;
  const describedBy = error ? `${id}-error` : field.help ? `${id}-help` : undefined;

  const labelBlock = (
    <div className="mb-2 flex items-baseline justify-between gap-3">
      <label htmlFor={id} className="block text-sm font-medium text-ink">
        {field.label}
        {field.required && <span className="ml-1 text-clay" aria-hidden>*</span>}
      </label>
      {field.qualifying && (
        <span className="flex-shrink-0 rounded-full bg-clay/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-clay-deep">
          Qualifying
        </span>
      )}
    </div>
  );

  const inputCls = `w-full rounded-lg border bg-white px-4 py-3 text-[15px] text-ink shadow-sm transition-colors placeholder:text-muted/60 focus:outline-none focus:ring-2 focus:ring-clay/40 ${
    error ? "border-clay/60" : "border-ink/15 focus:border-ink/30"
  }`;

  return (
    <div className={isWide ? "sm:col-span-2" : ""}>
      {labelBlock}

      {field.help && !error && (
        <p id={`${id}-help`} className="mb-2 -mt-1 text-xs text-muted">
          {field.help}
        </p>
      )}

      {(field.type === "text" || field.type === "email" || field.type === "tel" || field.type === "url") && (
        <input
          id={id}
          name={field.name}
          type={field.type === "url" ? "text" : field.type}
          value={value}
          placeholder={field.placeholder}
          required={field.required}
          aria-invalid={!!error}
          aria-describedby={describedBy}
          onChange={(e) => onChange(e.target.value)}
          className={inputCls}
        />
      )}

      {field.type === "number" && (
        <input
          id={id}
          name={field.name}
          type="number"
          inputMode="numeric"
          value={value}
          placeholder={field.placeholder}
          required={field.required}
          min={field.min}
          step={field.integer ? 1 : undefined}
          aria-invalid={!!error}
          aria-describedby={describedBy}
          onChange={(e) => onChange(e.target.value)}
          className={inputCls}
        />
      )}

      {field.type === "textarea" && (
        <textarea
          id={id}
          name={field.name}
          rows={field.rows ?? 4}
          value={value}
          placeholder={field.placeholder}
          required={field.required}
          aria-invalid={!!error}
          aria-describedby={describedBy}
          onChange={(e) => onChange(e.target.value)}
          className={inputCls}
        />
      )}

      {field.type === "select" && (
        <select
          id={id}
          name={field.name}
          value={value}
          required={field.required}
          aria-invalid={!!error}
          aria-describedby={describedBy}
          onChange={(e) => onChange(e.target.value)}
          className={`${inputCls} appearance-none bg-[length:1rem] bg-[right_1rem_center] bg-no-repeat`}
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 16 16'%3E%3Cpath fill='none' stroke='%236B635B' stroke-width='1.5' d='M4 6l4 4 4-4'/%3E%3C/svg%3E\")",
          }}
        >
          <option value="" disabled>
            Select…
          </option>
          {field.options?.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      )}

      {field.type === "radio" && (
        <div
          id={id}
          role="radiogroup"
          aria-label={field.label}
          aria-invalid={!!error}
          aria-describedby={describedBy}
          tabIndex={-1}
          className="grid grid-cols-1 gap-2"
        >
          {field.options?.map((opt, i) => {
            const optId = `${id}-opt-${i}`;
            const selected = value === opt;
            return (
              <label
                key={opt}
                htmlFor={optId}
                className={`flex cursor-pointer items-start gap-3 rounded-lg border px-4 py-3 text-[15px] transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-clay/50 has-[:focus-visible]:ring-offset-2 has-[:focus-visible]:ring-offset-cream ${
                  selected
                    ? "border-ink bg-clay/[0.06] text-ink"
                    : "border-ink/15 bg-white text-ink-soft hover:border-ink/30"
                }`}
              >
                <input
                  id={optId}
                  type="radio"
                  name={field.name}
                  value={opt}
                  checked={selected}
                  required={field.required}
                  onChange={() => onChange(opt)}
                  className="sr-only"
                />
                <span
                  className={`mt-0.5 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full border ${
                    selected ? "border-ink" : "border-ink/30"
                  }`}
                  aria-hidden
                >
                  {selected && <span className="h-2 w-2 rounded-full bg-ink" />}
                </span>
                <span className="leading-snug">{opt}</span>
              </label>
            );
          })}
        </div>
      )}

      {error && (
        <p id={`${id}-error`} role="alert" className="mt-2 text-xs font-medium text-clay-deep">
          {error}
        </p>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */

function SuccessPanel({ confirmation }: { confirmation: Confirmation }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-clay/12">
        <svg viewBox="0 0 24 24" className="h-8 w-8 text-clay-deep" aria-hidden>
          <path
            d="M6 12.5l3.8 3.8L18 7.8"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <h2 className="mt-6 font-display text-3xl font-semibold tracking-tight text-ink">
        {confirmation.title}
      </h2>
      <p className="mt-5 text-[15px] leading-relaxed text-ink-soft">{confirmation.message}</p>

      {confirmation.nextSteps && (
        <ol className="mx-auto mt-8 max-w-md space-y-3 text-left">
          {confirmation.nextSteps.map((step, i) => (
            <li key={step} className="flex items-start gap-3 rounded-lg bg-sand/60 px-4 py-3">
              <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-ink text-xs font-semibold text-cream">
                {i + 1}
              </span>
              <span className="text-sm leading-snug text-ink-soft">{step}</span>
            </li>
          ))}
        </ol>
      )}

      <div className="mt-10">
        <Button href={ROUTES.home} variant="secondary">
          Back to home
        </Button>
      </div>
    </div>
  );
}
