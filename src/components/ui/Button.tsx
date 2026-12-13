import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

type Variant = "primary" | "dark" | "ghost" | "light" | "outline-light";

const styles: Record<Variant, string> = {
  primary:
    "bg-brand text-white shadow-[0_10px_30px_-10px_rgba(74,44,245,0.8)] hover:shadow-[0_18px_40px_-12px_rgba(74,44,245,0.9)] hover:bg-[#3f22e6]",
  dark: "bg-ink text-white hover:bg-ink-3",
  ghost: "bg-transparent text-ink ring-1 ring-line hover:ring-brand/40 hover:bg-brand-soft/60",
  light: "bg-white text-ink hover:bg-brand-soft",
  "outline-light": "bg-white/5 text-white ring-1 ring-white/20 hover:bg-white/10",
};

export function Button({
  href,
  children,
  variant = "primary",
  arrow = true,
  className = "",
  size = "md",
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  arrow?: boolean;
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  const sz = size === "lg" ? "h-14 px-7 text-base" : size === "sm" ? "h-9 px-4 text-sm" : "h-12 px-6 text-[0.95rem]";
  return (
    <Link
      href={href}
      className={`group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-semibold transition-all duration-300 hover:-translate-y-0.5 ${sz} ${styles[variant]} ${className}`}
    >
      <span className="relative z-10">{children}</span>
      {arrow && (
        <ArrowRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
      )}
    </Link>
  );
}

export function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <span
      className={`inline-flex w-fit items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] ${
        dark ? "bg-white/10 text-brand-3 ring-1 ring-white/10" : "bg-brand-soft text-brand ring-1 ring-brand/10"
      }`}
    >
      <span className="relative flex h-1.5 w-1.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-current opacity-60" />
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-current" />
      </span>
      {children}
    </span>
  );
}
