import type { BlogPost } from "@/lib/types";

/** Deterministic generated cover art — no image files needed for 600 posts. */
export function Cover({ post, className = "", big = false }: { post: Pick<BlogPost, "cover" | "category" | "title">; className?: string; big?: boolean }) {
  const h = 235 + (post.cover.hue % 60); // keep within the brand's violet/indigo/cyan family
  const h2 = (h + 50 + (post.cover.hue % 40)) % 360;
  const id = `g${post.cover.hue}-${post.cover.pattern}`;
  const p = post.cover.pattern;
  return (
    <div className={`relative overflow-hidden ${className}`} style={{ background: `linear-gradient(135deg, hsl(${h} 75% 14%), hsl(${h} 70% 32%))` }}>
      <svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full transition-transform duration-700 group-hover:scale-110">
        <defs>
          <radialGradient id={id} cx="0.7" cy="0.3" r="0.8">
            <stop offset="0" stopColor={`hsl(${h2} 90% 65%)`} stopOpacity="0.9" />
            <stop offset="1" stopColor={`hsl(${h} 80% 40%)`} stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="400" height="240" fill={`url(#${id})`} />
        {p === 0 && Array.from({ length: 8 }).map((_, i) => <circle key={i} cx={300} cy={60} r={20 + i * 26} fill="none" stroke="white" strokeOpacity={0.14 - i * 0.012} />)}
        {p === 1 && Array.from({ length: 12 }).map((_, i) => <rect key={i} x={20 + i * 31} y={240 - (30 + ((i * 37 + post.cover.hue) % 150))} width="18" height={30 + ((i * 37 + post.cover.hue) % 150)} rx="4" fill="white" fillOpacity={0.08 + (i % 3) * 0.04} />)}
        {p === 2 && Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M0 ${40 + i * 22} Q 200 ${i * 22 - 40} 400 ${60 + i * 20}`} fill="none" stroke="white" strokeOpacity="0.12" />)}
        {p === 3 &&
          Array.from({ length: 7 }).flatMap((_, r) =>
            Array.from({ length: 12 }).map((_, c) => <circle key={`${r}-${c}`} cx={20 + c * 33} cy={20 + r * 33} r={((r * 12 + c + post.cover.hue) % 5) + 1.5} fill="white" fillOpacity="0.18" />),
          )}
        {p === 4 && Array.from({ length: 6 }).map((_, i) => <rect key={i} x={240 - i * 24} y={30 + i * 14} width={140} height={90} rx="14" fill="white" fillOpacity="0.06" stroke="white" strokeOpacity="0.15" />)}
        {p === 5 && (
          <g transform="translate(290 120)">
            {Array.from({ length: 6 }).map((_, i) => (
              <path key={i} transform={`rotate(${i * 60})`} d="M0 -12 C 40 -40 90 -20 100 20 C 70 0 40 -5 0 -12Z" fill="white" fillOpacity="0.14" />
            ))}
          </g>
        )}
      </svg>
      {big && <span className="absolute bottom-5 left-6 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur">{post.category.replace("-", " & ")}</span>}
    </div>
  );
}
