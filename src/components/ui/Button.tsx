import { ReactNode } from "react";

type Variant = "primary" | "dark" | "ghost" | "light";

const VARIANTS: Record<Variant, string> = {
  primary: "bg-brick text-brick-ink border-brick hover:bg-brick-deep hover:border-brick-deep",
  dark: "bg-ink text-paper border-ink hover:bg-black",
  ghost: "bg-transparent text-ink border-[rgba(22,24,27,.18)] hover:border-ink",
  light: "bg-transparent text-paper border-[rgba(246,242,236,.22)] hover:border-paper",
};

export default function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: "md" | "lg";
  className?: string;
}) {
  const pad = size === "lg" ? "px-[1.9em] py-[1.1em] text-f0" : "px-[1.5em] py-[0.95em] text-f1";
  return (
    <a
      href={href}
      className={`inline-flex items-center gap-[0.6em] rounded-[3px] border-[1.5px] font-semibold leading-none tracking-[0.02em] transition-colors duration-200 ${pad} ${VARIANTS[variant]} ${className}`}
    >
      {children}
    </a>
  );
}
