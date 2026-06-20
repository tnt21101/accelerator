export function Eyebrow({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-eyebrow ${
        dark ? "text-clay-soft" : "text-clay"
      }`}
    >
      <span className={`h-px w-6 ${dark ? "bg-clay-soft/60" : "bg-clay/50"}`} aria-hidden />
      {children}
    </span>
  );
}
