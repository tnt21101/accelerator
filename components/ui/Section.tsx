import { type ReactNode } from "react";
import { Container } from "./Container";

type Tone = "cream" | "sand" | "linen" | "dark";

const tones: Record<Tone, string> = {
  cream: "bg-cream text-ink",
  sand: "bg-sand text-ink",
  linen: "bg-linen text-ink",
  dark: "bg-ink text-cream veil-dark",
};

export function Section({
  id,
  tone = "cream",
  children,
  className = "",
  containerClassName = "",
  size = "md",
}: {
  id?: string;
  tone?: Tone;
  children: ReactNode;
  className?: string;
  containerClassName?: string;
  size?: "sm" | "md" | "lg";
}) {
  const pad = size === "lg" ? "py-24 sm:py-32" : size === "sm" ? "py-14 sm:py-16" : "py-20 sm:py-24";
  return (
    <section id={id} className={`${tones[tone]} ${pad} ${className}`}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
