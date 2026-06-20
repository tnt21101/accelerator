import { DISCLAIMER, FORMULATION } from "@/lib/content";

/**
 * Compliance disclaimer block. Renders the verbatim brief disclaimer and the
 * formulation scope language. Used in the footer and on both form pages.
 */
export function Disclaimer({
  showScope = false,
  dark = false,
}: {
  showScope?: boolean;
  dark?: boolean;
}) {
  const tone = dark ? "text-cream/55" : "text-muted";
  return (
    <div className={`space-y-3 text-xs leading-relaxed ${tone}`}>
      <p>{DISCLAIMER}</p>
      {showScope && <p>{FORMULATION.scope}</p>}
    </div>
  );
}
