import type { BlogPost } from "@/lib/types";
import { MOCK_COMPANIES, MOCK_PEOPLE } from "@/lib/brands";

/**
 * Topic-relevant blog covers drawn as product-UI mock-ups (SVG, 640x360 canvas).
 * Each category gets its own scene, filled with data derived from the post so
 * every cover is different but deterministic.
 */

type P = Pick<BlogPost, "slug" | "title" | "tags" | "category" | "cover" | "excerpt">;

const FONT = "var(--font-inter), 'Segoe UI', sans-serif";
const DISPLAY = "var(--font-jakarta), var(--font-inter), sans-serif";
const INK = "#0b0f2b";
const MUTED = "#6b6f8e";
const LINE = "#e8e6f3";

const BGS = [
  ["#f3f0ff", "#e6f4ff"],
  ["#eef2ff", "#f5ecff"],
  ["#effaf6", "#eaf1ff"],
  ["#fff4ec", "#f1edff"],
  ["#f0f7ff", "#f3fff8"],
  ["#f7f1ff", "#fff1f6"],
];
const ACCENTS = ["#4a2cf5", "#0ea5e9", "#10b981", "#f97316", "#7c3aed", "#e11d48"];

function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}
function rng(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const ACRO: Record<string, string> = { cmo: "CMO", saas: "SaaS", sdr: "SDR", sdrs: "SDRs", revops: "RevOps", crm: "CRM", abm: "ABM", plg: "PLG", ai: "AI", roi: "ROI", gtm: "GTM", hr: "HR", it: "IT", tam: "TAM", icp: "ICP", b2b: "B2B", mql: "MQL", sql: "SQL", api: "API", gdpr: "GDPR", ccpa: "CCPA", uk: "UK", usa: "USA", uae: "UAE", "hubspot": "HubSpot", "linkedin": "LinkedIn" };
const title = (s: string) => s.split(" ").map((w) => ACRO[w.toLowerCase()] ?? w.replace(/^\w/, (c) => c.toUpperCase())).join(" ");
const fmt = (n: number) => n.toLocaleString("en-US");

function wrap(text: string, max: number, lines: number) {
  const words = text.split(/\s+/);
  const out: string[] = [];
  let cur = "";
  for (const w of words) {
    if ((cur + " " + w).trim().length > max) {
      out.push(cur.trim());
      cur = w;
      if (out.length === lines) break;
    } else cur += " " + w;
  }
  if (out.length < lines && cur.trim()) out.push(cur.trim());
  if (out.length === lines && words.join(" ").length > out.join(" ").length) out[lines - 1] = out[lines - 1].replace(/[,.;:]?$/, "…");
  return out.slice(0, lines);
}

/** The subject of the post, e.g. "Travel", "Germany", "Intent Data". */
function topic(p: P) {
  if (p.category === "glossary") {
    const t = p.title
      .replace(/^What (Is|Are) (an? |the )?/i, "")
      .replace(/\?.*$/, "")
      .replace(/:.*$/, "")
      .replace(/ Explained.*$/i, "")
      .replace(/ vs .*$/i, "")
      .trim();
    return t.length > 26 ? t.slice(0, 26).replace(/\s\S*$/, "") : t;
  }
  const t = p.tags[0] ?? p.category;
  return title(t.length > 22 ? t.slice(0, 22).replace(/\s\S*$/, "") : t);
}

/* ------------------------------ primitives ------------------------------ */
const Card = ({ x, y, w, h, children }: { x: number; y: number; w: number; h: number; children?: React.ReactNode }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x="0" y="6" width={w} height={h} rx="14" fill="#1b1550" opacity=".07" />
    <rect width={w} height={h} rx="14" fill="#fff" stroke={LINE} />
    {children}
  </g>
);
const T = ({ x, y, s = 13, w = 500, c = INK, d = false, a, children }: { x: number; y: number; s?: number; w?: number; c?: string; d?: boolean; a?: "end" | "middle"; children: React.ReactNode }) => (
  <text x={x} y={y} fontSize={s} fontWeight={w} fill={c} fontFamily={d ? DISPLAY : FONT} textAnchor={a}>
    {children}
  </text>
);
const Pill = ({ x, y, label, c, solid = false, w }: { x: number; y: number; label: string; c: string; solid?: boolean; w?: number }) => {
  const width = w ?? label.length * 6.6 + 18;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width={width} height="22" rx="11" fill={c} fillOpacity={solid ? 1 : 0.12} />
      <T x={width / 2} y={15} s={11} w={600} c={solid ? "#fff" : c} a="middle">{label}</T>
    </g>
  );
};
const Avatar = ({ x, y, label, c }: { x: number; y: number; label: string; c: string }) => (
  <g>
    <circle cx={x} cy={y} r="14" fill={c} fillOpacity=".15" />
    <T x={x} y={y + 4} s={10.5} w={700} c={c} a="middle">{label}</T>
  </g>
);
const Check = ({ x, y, c }: { x: number; y: number; c: string }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r="8" fill={c} />
    <path d="M-3.5 0 -1 2.5 3.5 -2.5" stroke="#fff" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </g>
);
const initials = (n: string) => n.split(" ").map((w) => w[0]).join("").slice(0, 2);

/* -------------------------------- scenes -------------------------------- */
function Sales({ p, r, a }: { p: P; r: () => number; a: string }) {
  const [name, role] = MOCK_PEOPLE[Math.floor(r() * MOCK_PEOPLE.length)];
  const co = MOCK_COMPANIES[Math.floor(r() * MOCK_COMPANIES.length)];
  const steps = [
    ["Day 1", "Email · Personal intro", 100],
    ["Day 3", "Call · Direct dial", 72],
    ["Day 5", "LinkedIn · Connect", 58],
    ["Day 8", "Email · Case study", 41],
  ] as const;
  const open = 48 + Math.floor(r() * 24);
  const reply = 9 + Math.floor(r() * 12);
  return (
    <>
      <Card x={36} y={48} w={300} h={264}>
        <T x={20} y={32} s={11} w={600} c={MUTED}>SEQUENCE</T>
        <T x={20} y={54} s={16} w={700} d>{topic(p)} outbound</T>
        {steps.map(([d, l, pct], i) => (
          <g key={d} transform={`translate(20 ${80 + i * 44})`}>
            <rect width="260" height="36" rx="10" fill={i === 0 ? a : "#f6f5fb"} fillOpacity={i === 0 ? 0.1 : 1} />
            <T x={12} y={23} s={11} w={700} c={a}>{d}</T>
            <T x={58} y={23} s={12} w={500}>{l}</T>
            <rect x="196" y="15" width="50" height="6" rx="3" fill={LINE} />
            <rect x="196" y="15" width={pct / 2} height="6" rx="3" fill={a} />
          </g>
        ))}
      </Card>
      <Card x={290} y={92} w={314} h={196}>
        <Avatar x={34} y={36} label={initials(name)} c={a} />
        <T x={58} y={33} s={13} w={700}>{name}</T>
        <T x={58} y={50} s={11} c={MUTED}>{role} · {co}</T>
        <Pill x={232} y={24} label="Verified" c="#10b981" />
        <line x1="20" x2="294" y1="68" y2="68" stroke={LINE} />
        <T x={20} y={92} s={12} w={600}>Subject: Quick idea for {co}</T>
        <T x={20} y={114} s={11.5} c={MUTED}>Hi {name.split(" ")[0]}, noticed your team is growing</T>
        <T x={20} y={131} s={11.5} c={MUTED}>fast — worth a 15-min chat this week?</T>
        <Pill x={20} y={156} label={`Open ${open}%`} c={a} />
        <Pill x={104} y={156} label={`Reply ${reply}%`} c="#10b981" />
        <Pill x={190} y={156} label="Booked" c={a} solid />
      </Card>
    </>
  );
}

function Marketing({ p, r, a }: { p: P; r: () => number; a: string }) {
  const pts = Array.from({ length: 9 }, (_, i) => 150 - i * 9 - r() * 34);
  const path = pts.map((y, i) => `${i ? "L" : "M"}${30 + i * 44} ${y}`).join(" ");
  const mql = 600 + Math.floor(r() * 1400);
  return (
    <>
      <Card x={36} y={44} w={410} h={272}>
        <T x={22} y={34} s={11} w={600} c={MUTED}>CAMPAIGN PERFORMANCE</T>
        <T x={22} y={56} s={16} w={700} d>{topic(p)} · Q4 program</T>
        <Pill x={316} y={24} label="Last 90 days" c={a} />
        <g transform="translate(0 72)">
          {[0, 1, 2, 3].map((i) => (
            <line key={i} x1="30" x2="388" y1={40 + i * 40} y2={40 + i * 40} stroke={LINE} strokeDasharray="3 4" />
          ))}
          <path d={`${path} L382 170 L30 170 Z`} fill={a} fillOpacity=".08" />
          <path d={path} stroke={a} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx={30 + 8 * 44} cy={pts[8]} r="5.5" fill="#fff" stroke={a} strokeWidth="3" />
          {["Oct", "Nov", "Dec"].map((m, i) => (
            <T key={m} x={60 + i * 140} y={190} s={10.5} c={MUTED}>{m}</T>
          ))}
        </g>
      </Card>
      {[
        ["MQLs", fmt(mql), `↑ ${12 + Math.floor(r() * 30)}%`],
        ["Click-through", `${(2 + r() * 3).toFixed(1)}%`, `↑ ${(0.3 + r()).toFixed(1)} pts`],
        ["Pipeline", `$${(0.4 + r() * 2).toFixed(1)}M`, `↑ ${8 + Math.floor(r() * 25)}%`],
      ].map(([l, v, d], i) => (
        <Card key={l} x={466} y={44 + i * 94} w={140} h={82}>
          <T x={16} y={26} s={10.5} w={600} c={MUTED}>{l.toUpperCase()}</T>
          <T x={16} y={54} s={22} w={800} d>{v}</T>
          <T x={16} y={71} s={10.5} w={600} c="#10b981">{d}</T>
        </Card>
      ))}
    </>
  );
}

function Recruitment({ p, r, a }: { p: P; r: () => number; a: string }) {
  const role = topic(p).replace(/s$/, "");
  const people = [0, 1, 2].map(() => MOCK_PEOPLE[Math.floor(r() * MOCK_PEOPLE.length)][0]);
  const cities = ["Austin", "Toronto", "London", "Berlin", "Denver", "Pune", "Dublin", "Chicago"];
  const status = [["Shortlisted", a], ["Contacted", "#0ea5e9"], ["Interview", "#10b981"]] as const;
  return (
    <>
      <Card x={60} y={36} w={520} h={288}>
        <T x={24} y={36} s={11} w={600} c={MUTED}>TALENT MAP</T>
        <T x={24} y={60} s={17} w={700} d>{role.length > 3 ? role : "Candidates"} pipeline</T>
        <T x={496} y={60} s={12} w={600} c={a} a="end">{fmt(180 + Math.floor(r() * 900))} profiles</T>
        {people.map((n, i) => (
          <g key={i} transform={`translate(24 ${82 + i * 70})`}>
            <rect width="472" height="58" rx="12" fill="#f8f7fd" />
            <Avatar x={30} y={29} label={initials(n)} c={[a, "#0ea5e9", "#10b981"][i]} />
            <T x={54} y={25} s={13} w={700}>{n}</T>
            <T x={54} y={42} s={11} c={MUTED}>{3 + Math.floor(r() * 9)} yrs · {cities[Math.floor(r() * cities.length)]} · open to move</T>
            <Pill x={270} y={18} label={["Python", "Negotiation", "SQL", "Leadership", "CRM", "Excel"][Math.floor(r() * 6)]} c={MUTED} />
            <Pill x={370} y={18} label={status[i][0]} c={status[i][1]} solid w={88} />
          </g>
        ))}
      </Card>
    </>
  );
}

function Gtm({ p, r, a }: { p: P; r: () => number; a: string }) {
  const tam = 20 + Math.floor(r() * 80);
  const rows = ["Enterprise", "Mid-market", "SMB", "Startups"].map((l) => [l, 30 + Math.floor(r() * 70)] as const);
  return (
    <>
      <Card x={36} y={50} w={270} h={260}>
        <T x={20} y={32} s={11} w={600} c={MUTED}>MARKET SIZING</T>
        <T x={20} y={54} s={16} w={700} d>{topic(p)}</T>
        <circle cx="135" cy="160" r="84" fill={a} fillOpacity=".08" />
        <circle cx="135" cy="182" r="58" fill={a} fillOpacity=".16" />
        <circle cx="135" cy="204" r="32" fill={a} />
        <T x={135} y={98} s={11} w={700} c={a} a="middle">TAM {fmt(tam * 1000)}</T>
        <T x={135} y={146} s={11} w={700} c={a} a="middle">SAM {fmt(Math.round(tam * 380))}</T>
        <T x={135} y={208} s={11} w={700} c="#fff" a="middle">SOM</T>
      </Card>
      <Card x={326} y={80} w={278} h={210}>
        <T x={20} y={32} s={11} w={600} c={MUTED}>ACCOUNTS BY SEGMENT</T>
        {rows.map(([l, v], i) => (
          <g key={l} transform={`translate(20 ${54 + i * 36})`}>
            <T x={0} y={12} s={12} w={600}>{l}</T>
            <T x={238} y={12} s={11} w={600} c={MUTED} a="end">{fmt(v * 37)}</T>
            <rect y="20" width="238" height="8" rx="4" fill={LINE} />
            <rect y="20" width={v * 2.38} height="8" rx="4" fill={a} fillOpacity={1 - i * 0.18} />
          </g>
        ))}
      </Card>
    </>
  );
}

function Compliance({ p, a }: { p: P; r: () => number; a: string }) {
  const items = ["Lawful basis documented", "Opt-out link in every email", "Suppression list synced", "Data source logged per record"];
  return (
    <>
      <Card x={70} y={40} w={360} h={280}>
        <T x={24} y={36} s={11} w={600} c={MUTED}>OUTREACH COMPLIANCE</T>
        <T x={24} y={60} s={17} w={700} d>{topic(p)}</T>
        {items.map((it, i) => (
          <g key={it} transform={`translate(24 ${84 + i * 46})`}>
            <rect width="312" height="36" rx="10" fill="#f8f7fd" />
            <Check x={20} y={18} c="#10b981" />
            <T x={38} y={23} s={12.5} w={500}>{it}</T>
          </g>
        ))}
      </Card>
      <Card x={420} y={96} w={170} h={170}>
        <g transform="translate(85 62)">
          <path d="M0 -38 30 -26v24c0 20-13 33-30 40-17-7-30-20-30-40v-24z" fill={a} />
          <path d="M-11 0 -3 8 12 -8" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <Pill x={18} y={118} label="GDPR" c={a} w={64} />
        <Pill x={88} y={118} label="CCPA" c={a} w={64} />
        <T x={85} y={158} s={10.5} w={600} c={MUTED} a="middle">Audit-ready</T>
      </Card>
    </>
  );
}

function Industry({ p, r, a }: { p: P; r: () => number; a: string }) {
  const start = Math.floor(r() * MOCK_COMPANIES.length);
  const rows = [0, 1, 2, 3].map((i) => MOCK_COMPANIES[(start + i * 5) % MOCK_COMPANIES.length]);
  const cities = ["Chicago, IL", "Austin, TX", "Leeds, UK", "Denver, CO", "Munich, DE", "Toronto, CA", "Miami, FL", "Bristol, UK"];
  return (
    <Card x={44} y={34} w={552} h={292}>
      <T x={24} y={36} s={11} w={600} c={MUTED}>COMPANY SEARCH</T>
      <T x={24} y={60} s={17} w={700} d>{topic(p)} companies</T>
      <T x={528} y={60} s={12} w={700} c={a} a="end">{fmt(2000 + Math.floor(r() * 40000))} found</T>
      <Pill x={24} y={74} label={`Industry: ${topic(p)}`} c={a} />
      <Pill x={24 + `Industry: ${topic(p)}`.length * 6.6 + 26} y={74} label="51–500 employees" c={a} />
      <g transform="translate(24 108)">
        {["Company", "Employees", "Location", "Contact"].map((h, i) => (
          <T key={h} x={[0, 200, 300, 432][i]} y={12} s={10.5} w={700} c={MUTED}>{h.toUpperCase()}</T>
        ))}
        {rows.map((c, i) => (
          <g key={c} transform={`translate(0 ${24 + i * 40})`}>
            <line x1="0" x2="504" y1="0" y2="0" stroke={LINE} />
            <rect x="0" y="9" width="22" height="22" rx="6" fill={[a, "#0ea5e9", "#10b981", "#f97316"][i]} fillOpacity=".15" />
            <T x={11} y={24} s={10} w={800} c={[a, "#0ea5e9", "#10b981", "#f97316"][i]} a="middle">{c[0]}</T>
            <T x={32} y={25} s={12.5} w={600}>{c}</T>
            <T x={200} y={25} s={12} c={MUTED}>{40 + Math.floor(r() * 420)}</T>
            <T x={300} y={25} s={12} c={MUTED}>{cities[Math.floor(r() * cities.length)]}</T>
            <Check x={440} y={20} c="#10b981" />
            <T x={454} y={24} s={11} w={600} c="#10b981">Verified</T>
          </g>
        ))}
      </g>
    </Card>
  );
}

function RevOps({ p, r, a }: { p: P; r: () => number; a: string }) {
  const [name, role] = MOCK_PEOPLE[Math.floor(r() * MOCK_PEOPLE.length)];
  const co = MOCK_COMPANIES[Math.floor(r() * MOCK_COMPANIES.length)];
  const fields = [
    ["Job title", role],
    ["Direct dial", `+1 (512) 555-0${100 + Math.floor(r() * 899)}`],
    ["Employees", `${60 + Math.floor(r() * 400)}`],
    ["Industry", ["Software", "Logistics", "Healthcare", "Manufacturing"][Math.floor(r() * 4)]],
  ];
  return (
    <>
      <Card x={44} y={40} w={420} h={280}>
        <T x={22} y={34} s={11} w={600} c={MUTED}>CRM RECORD · {topic(p).toUpperCase()}</T>
        <Avatar x={36} y={66} label={initials(name)} c={a} />
        <T x={60} y={63} s={14} w={700}>{name}</T>
        <T x={60} y={80} s={11} c={MUTED}>{co}</T>
        <T x={180} y={118} s={10} w={700} c={MUTED}>BEFORE</T>
        <T x={290} y={118} s={10} w={700} c={MUTED}>AFTER</T>
        {fields.map(([k, v], i) => (
          <g key={k} transform={`translate(22 ${130 + i * 36})`}>
            <line x1="0" x2="376" y1="0" y2="0" stroke={LINE} />
            <T x={0} y={23} s={12} w={600}>{k}</T>
            <T x={158} y={23} s={12} c="#b4b6cc">—</T>
            <T x={268} y={23} s={12} w={600} c={INK}>{v}</T>
          </g>
        ))}
      </Card>
      <Card x={440} y={110} w={164} h={140}>
        <Check x={28} y={34} c="#10b981" />
        <T x={44} y={39} s={12} w={700}>Enriched</T>
        <T x={20} y={74} s={26} w={800} d c={a}>+{4 + Math.floor(r() * 9)}</T>
        <T x={20} y={94} s={11} c={MUTED}>fields added</T>
        <Pill x={20} y={106} label="Synced to CRM" c={a} solid w={124} />
      </Card>
    </>
  );
}

function Glossary({ p, r, a }: { p: P; r: () => number; a: string }) {
  const term = topic(p);
  const lines = wrap(p.excerpt, 52, 3);
  const related = p.tags.filter((t) => t !== "glossary").slice(0, 3);
  return (
    <>
      <Card x={60} y={56} w={430} h={248}>
        <Pill x={24} y={22} label="GLOSSARY" c={a} />
        <T x={24} y={88} s={term.length > 18 ? 26 : 32} w={800} d>{term}</T>
        <T x={24} y={112} s={12} w={500} c={MUTED}>noun · B2B data &amp; go-to-market</T>
        {lines.map((l, i) => (
          <T key={i} x={24} y={146 + i * 20} s={13} c="#3b3f5c">{l}</T>
        ))}
        <line x1="24" x2="406" y1="210" y2="210" stroke={LINE} />
        <T x={24} y={232} s={11} w={600} c={MUTED}>Related:</T>
        {related.map((t, i) => (
          <T key={t} x={84 + i * 100} y={232} s={11} w={600} c={a}>#{t.slice(0, 14)}</T>
        ))}
      </Card>
      <Card x={470} y={110} w={130} h={140}>
        <T x={65} y={42} s={10.5} w={700} c={MUTED} a="middle">USED BY</T>
        <T x={65} y={84} s={30} w={800} d c={a} a="middle">{60 + Math.floor(r() * 35)}%</T>
        <T x={65} y={106} s={10.5} c={MUTED} a="middle">of B2B teams</T>
        <T x={65} y={122} s={10.5} c={MUTED} a="middle">we work with</T>
      </Card>
    </>
  );
}


const SCENES: Record<BlogPost["category"], (x: { p: P; r: () => number; a: string }) => React.ReactNode> = {
  sales: Sales,
  marketing: Marketing,
  recruitment: Recruitment,
  "go-to-market": Gtm,
  "data-compliance": Compliance,
  "industry-insights": Industry,
  revops: RevOps,
  glossary: Glossary,
};

export function Cover({ post, className = "", big = false }: { post: P; className?: string; big?: boolean }) {
  const seed = hash(post.slug);
  const r = rng(seed);
  const bg = BGS[post.cover.pattern % BGS.length];
  const a = ACCENTS[(post.cover.hue + post.cover.pattern) % ACCENTS.length];
  const Scene = SCENES[post.category];
  const id = `dots-${seed}`;
  return (
    <div className={`relative overflow-hidden ${className}`} style={{ background: `linear-gradient(135deg, ${bg[0]}, ${bg[1]})` }}>
      <svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid meet" className="absolute inset-0 h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.04]" role="img" aria-label={post.title}>
        <defs>
          <pattern id={id} width="18" height="18" patternUnits="userSpaceOnUse">
            <circle cx="1.5" cy="1.5" r="1.2" fill={a} fillOpacity=".12" />
          </pattern>
        </defs>
        <rect x="-400" y="-200" width="1440" height="760" fill={`url(#${id})`} />
        <circle cx="560" cy="40" r="140" fill={a} fillOpacity=".08" />
        <Scene p={post} r={r} a={a} />
      </svg>
      {big && (
        <span className="absolute bottom-4 left-5 rounded-full bg-white/80 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-ink backdrop-blur">
          {post.category.replace("-", " & ")}
        </span>
      )}
    </div>
  );
}
