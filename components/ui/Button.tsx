import Link from "next/link";
import { type ReactNode } from "react";

type Variant = "primary" | "secondary" | "light" | "lightOutline";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-sans font-medium tracking-tight transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay focus-visible:ring-offset-2 focus-visible:ring-offset-cream disabled:opacity-60 disabled:cursor-not-allowed";

const variants: Record<Variant, string> = {
  // Dominant accelerator CTA: high-contrast ink → clay on hover.
  primary: "bg-ink text-cream hover:bg-clay shadow-card hover:shadow-lift",
  // Secondary / manufacturing path: quieter outline so it never overpowers.
  secondary: "border border-ink/25 text-ink hover:border-ink hover:bg-ink/[0.04]",
  // On dark sections:
  light: "bg-cream text-ink hover:bg-clay hover:text-cream shadow-lift",
  lightOutline: "border border-cream/35 text-cream hover:bg-cream/10",
};

const sizes: Record<Size, string> = {
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-base",
};

export interface ButtonProps {
  children: ReactNode;
  href?: string;
  type?: "button" | "submit";
  variant?: Variant;
  size?: Size;
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
  "aria-label"?: string;
}

export function Button({
  children,
  href,
  type = "button",
  variant = "primary",
  size = "md",
  className = "",
  onClick,
  disabled,
  ...rest
}: ButtonProps) {
  const cls = `${base} ${variants[variant]} ${sizes[size]} ${className}`;
  if (href) {
    return (
      <Link href={href} className={cls} {...rest}>
        {children}
      </Link>
    );
  }
  return (
    <button type={type} className={cls} onClick={onClick} disabled={disabled} {...rest}>
      {children}
    </button>
  );
}
