import { Button } from "@/components/ui/Button";
import { CTA, ROUTES } from "@/lib/content";

/**
 * Standard CTA pairing used throughout the homepage. The accelerator CTA is
 * always dominant (primary); the manufacturing review is a quieter secondary
 * path so it never overpowers (brief CTA priority ~80/15/5).
 */
export function CtaRow({
  dark = false,
  align = "start",
  showSecondary = true,
  size = "lg",
}: {
  dark?: boolean;
  align?: "start" | "center";
  showSecondary?: boolean;
  size?: "md" | "lg";
}) {
  return (
    <div
      className={`flex flex-col gap-3 sm:flex-row sm:flex-wrap ${
        align === "center" ? "sm:justify-center" : ""
      }`}
    >
      <Button href={ROUTES.apply} size={size} variant={dark ? "light" : "primary"}>
        {CTA.apply}
      </Button>
      {showSecondary && (
        <Button
          href={ROUTES.manufacturing}
          size={size}
          variant={dark ? "lightOutline" : "secondary"}
        >
          {CTA.manufacturing}
        </Button>
      )}
    </div>
  );
}
