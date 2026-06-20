import Link from "next/link";

export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <Link
      href="/"
      className="group inline-flex items-baseline gap-2"
      aria-label="Shay Labs — home"
    >
      <span
        className={`font-display text-xl font-semibold tracking-tight ${
          dark ? "text-cream" : "text-ink"
        }`}
      >
        Shay Labs
      </span>
      <span
        className={`hidden sm:inline-block h-1.5 w-1.5 rounded-full transition-colors ${
          dark ? "bg-clay-soft" : "bg-clay"
        } group-hover:bg-clay-deep`}
        aria-hidden
      />
    </Link>
  );
}
