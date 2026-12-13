import type { Brand, MarkKind } from "@/lib/brands";

function Mark({ kind, color, size = 26 }: { kind: MarkKind; color: string; size?: number }) {
  const c = color;
  const shapes: Record<MarkKind, React.ReactNode> = {
    split: (<><circle cx="12" cy="12" r="10" fill={c} /><path d="M12 2a10 10 0 0 1 0 20z" fill="#fff" fillOpacity=".35" /></>),
    tri: (<><path d="M12 2 22 20H2z" fill={c} /><path d="M12 9l4.5 8h-9z" fill="#fff" fillOpacity=".4" /></>),
    hex: (<><path d="M12 1.5 21 6.7v10.6L12 22.5 3 17.3V6.7z" fill={c} /><circle cx="12" cy="12" r="3.6" fill="#fff" fillOpacity=".55" /></>),
    bars: (<><rect x="2" y="12" width="5" height="10" rx="1.5" fill={c} /><rect x="9.5" y="7" width="5" height="15" rx="1.5" fill={c} fillOpacity=".75" /><rect x="17" y="2" width="5" height="20" rx="1.5" fill={c} fillOpacity=".5" /></>),
    leaf: (<path d="M3 21C3 9 10 3 21 3c0 11-6 18-18 18zm3-3c4-6 8-9 11-11" fill={c} stroke="#fff" strokeOpacity=".6" strokeWidth="1.5" />),
    wave: (<><rect x="1" y="1" width="22" height="22" rx="6" fill={c} /><path d="M4 14c2.5-3 5.5-3 8 0s5.5 3 8 0" stroke="#fff" strokeWidth="2.2" fill="none" strokeLinecap="round" /></>),
    diamond: (<><path d="M12 1.5 22.5 12 12 22.5 1.5 12z" fill={c} /><path d="M12 7 17 12l-5 5-5-5z" fill="#fff" fillOpacity=".35" /></>),
    ring: (<><circle cx="12" cy="12" r="9" fill="none" stroke={c} strokeWidth="4" /><circle cx="12" cy="12" r="3" fill={c} /></>),
    bolt: (<><rect x="1" y="1" width="22" height="22" rx="4" fill={c} /><path d="M13.5 4 7 13.5h4.5L10 20l7-9.5h-4.5z" fill="#fff" /></>),
    chevron: (<><path d="M2 5h7l6 7-6 7H2l6-7z" fill={c} /><path d="M11 5h5l6 7-6 7h-5l6-7z" fill={c} fillOpacity=".5" /></>),
    arch: (<><path d="M3 22V12a9 9 0 0 1 18 0v10h-5V12a4 4 0 0 0-8 0v10z" fill={c} /></>),
    dots: (<><circle cx="6" cy="6" r="4" fill={c} /><circle cx="18" cy="6" r="4" fill={c} fillOpacity=".6" /><circle cx="6" cy="18" r="4" fill={c} fillOpacity=".6" /><circle cx="18" cy="18" r="4" fill={c} fillOpacity=".3" /></>),
  };
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden className="shrink-0">
      {shapes[kind]}
    </svg>
  );
}

const STYLE: Record<Brand["style"], string> = {
  bold: "font-sans font-extrabold tracking-tight",
  medium: "font-sans font-semibold tracking-tight",
  serif: "font-serif font-bold tracking-normal",
  caps: "font-sans font-bold uppercase tracking-[0.12em] text-[0.82em]",
  rounded: "font-display font-bold tracking-tight",
};

/** Logo lock-up (mark + wordmark). `mono` renders it greyscale for logo walls. */
export function BrandLogo({ b, mono = false, size = 26, className = "" }: { b: Brand; mono?: boolean; size?: number; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 whitespace-nowrap ${className}`} style={{ fontSize: size * 0.78 }}>
      <Mark kind={b.mark} color={mono ? "currentColor" : b.color} size={size} />
      <span className={STYLE[b.style]}>{b.name}</span>
    </span>
  );
}

export function BrandMark({ b, size = 22 }: { b: Brand; size?: number }) {
  return <Mark kind={b.mark} color={b.color} size={size} />;
}
